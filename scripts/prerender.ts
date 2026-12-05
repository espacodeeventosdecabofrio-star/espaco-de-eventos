import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import App from '../src/App';
import { buildEntityGraph } from '../src/data/structuredData';
import {
  AEO_FAQ_ITEMS,
  TIMELINE_MILESTONES,
  VENUE_SECTORS,
} from '../src/data/venueContent';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function resolveSiteUrl(): string | undefined {
  const raw = (
    process.env.VITE_SITE_URL ||
    process.env.SITE_URL ||
    process.env.APP_URL ||
    ''
  ).trim();
  if (!raw || raw === 'MY_APP_URL') {
    return undefined;
  }
  return raw.replace(/\/+$/, '');
}

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`[prerender assertion failed] ${message}`);
  }
}

function main(): void {
  const distIndexPath = path.join(DIST_DIR, 'index.html');
  assert(
    fs.existsSync(distIndexPath),
    `dist/index.html not found at ${distIndexPath}. Run vite build first.`
  );

  const siteUrl = resolveSiteUrl();
  const appHtml = ReactDOMServer.renderToString(React.createElement(App));
  const entityGraph = buildEntityGraph(siteUrl);
  const formattedGraph = JSON.stringify(entityGraph, null, 2);

  let html = fs.readFileSync(distIndexPath, 'utf-8');

  // 1. Inject pre-rendered React HTML into #root
  assert(
    html.includes('<!--app-html-->'),
    'Missing <!--app-html--> placeholder in dist/index.html'
  );
  html = html.replace('<!--app-html-->', appHtml);

  // 2. Replace inline JSON-LD with synced Schema.org @graph
  const jsonLdPattern = /<!--app-jsonld-start-->[\s\S]*?<!--app-jsonld-end-->/;
  assert(
    jsonLdPattern.test(html),
    'Missing <!--app-jsonld-start-->...<!--app-jsonld-end--> markers in dist/index.html'
  );
  const jsonLdBlock = `<!--app-jsonld-start-->\n    <script type="application/ld+json">\n${formattedGraph}\n    </script>\n    <!--app-jsonld-end-->`;
  html = html.replace(jsonLdPattern, jsonLdBlock);

  // 3. If siteUrl is configured, inject canonical, og:url, and absolute og:image/twitter:image
  if (siteUrl) {
    const canonicalAndOgUrl = `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n`;
    html = html.replace(
      '    <!-- OpenGraph Social Share Card -->',
      `${canonicalAndOgUrl}    <!-- OpenGraph Social Share Card -->`
    );
    html = html.replace(
      /(<meta\s+property="og:image"\s+content=")\/og-image\.jpg(")/,
      `$1${siteUrl}/og-image.jpg$2`
    );
    html = html.replace(
      /(<meta\s+name="twitter:image"\s+content=")\/og-image\.jpg(")/,
      `$1${siteUrl}/og-image.jpg$2`
    );

    const distSitemapPath = path.join(DIST_DIR, 'sitemap.xml');
    if (fs.existsSync(distSitemapPath)) {
      const sitemap = fs
        .readFileSync(distSitemapPath, 'utf-8')
        .replace(/<loc>(\/[^<]*)<\/loc>/g, `<loc>${siteUrl}$1</loc>`);
      fs.writeFileSync(distSitemapPath, sitemap, 'utf-8');
    }

    const distRobotsPath = path.join(DIST_DIR, 'robots.txt');
    if (fs.existsSync(distRobotsPath)) {
      const robots = fs
        .readFileSync(distRobotsPath, 'utf-8')
        .replace(/^Sitemap:\s*\/sitemap\.xml/m, `Sitemap: ${siteUrl}/sitemap.xml`);
      fs.writeFileSync(distRobotsPath, robots, 'utf-8');
    }
  }

  fs.writeFileSync(distIndexPath, html, 'utf-8');

  // 4. Write synced entity-graph.json to dist/ (and public/ when no custom override)
  const distGraphPath = path.join(DIST_DIR, 'entity-graph.json');
  fs.writeFileSync(distGraphPath, `${formattedGraph}\n`, 'utf-8');
  if (!siteUrl) {
    fs.writeFileSync(
      path.join(PUBLIC_DIR, 'entity-graph.json'),
      `${formattedGraph}\n`,
      'utf-8'
    );
  }

  // 5. Run built-in SEO / AIO / SSG assertions on final dist/index.html
  const parsedGraph = JSON.parse(fs.readFileSync(distGraphPath, 'utf-8')) as {
    '@graph': Array<{ '@type': string | string[] }>;
  };
  const faqNodes = parsedGraph['@graph'].filter((n) => n['@type'] === 'FAQPage');
  assert(faqNodes.length === 1, `Expected 1 FAQPage node, got ${faqNodes.length}`);
  assert(
    !html.includes('itemType="https://schema.org/FAQPage"') &&
      !html.includes('itemtype="https://schema.org/FAQPage"'),
    'Duplicate HTML Microdata FAQPage found in dist/index.html'
  );
  assert(
    /<h1[^>]*>[\s\S]*Espaço de Eventos de Cabo Frio[\s\S]*<\/h1>/.test(html),
    'Missing <h1> containing "Espaço de Eventos de Cabo Frio"'
  );
  for (const milestone of TIMELINE_MILESTONES) {
    assert(
      html.includes(milestone.title),
      `Missing timeline milestone in SSR HTML: ${milestone.title}`
    );
  }
  for (const sector of VENUE_SECTORS) {
    assert(
      html.includes(`Setor ${sector.code}`),
      `Missing venue sector in SSR HTML: Setor ${sector.code}`
    );
  }
  for (const faq of AEO_FAQ_ITEMS) {
    assert(
      html.includes(faq.question),
      `Missing FAQ question in SSR HTML: ${faq.question}`
    );
  }
  assert(html.includes('<table'), 'Missing semantic comparison <table> in SSR HTML');

  console.log(
    `[prerender] OK — ${appHtml.length} chars SSR HTML, ${parsedGraph['@graph'].length} JSON-LD nodes, ` +
      `${TIMELINE_MILESTONES.length} milestones, ${VENUE_SECTORS.length} sectors, ${AEO_FAQ_ITEMS.length} FAQs` +
      (siteUrl ? ` (siteUrl=${siteUrl})` : ' (relative URLs)')
  );
}

main();
