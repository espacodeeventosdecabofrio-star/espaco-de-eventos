import { useEffect } from 'react';

/**
 * Sincroniza dinamicamente a URL canônica e os metadados OpenGraph/Twitter
 * com a origem real de publicação (window.location.origin + pathname),
 * garantindo atribuição correta para buscadores e motores generativos de IA.
 */
export function SeoGeoHead(): null {
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const toAbsoluteUrl = (value: string) =>
      /^https?:\/\//i.test(value)
        ? value
        : `${window.location.origin}${value.startsWith('/') ? value : `/${value}`}`;

    // <link rel="canonical" />
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // <meta property="og:url" />
    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);

    // Atualiza og:image e twitter:image para URLs absolutas válidas (/og-image.jpg)
    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImage) {
      const current = ogImage.getAttribute('content') || '/og-image.jpg';
      ogImage.setAttribute('content', toAbsoluteUrl(current));
    }
    const twitterImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twitterImage) {
      const current = twitterImage.getAttribute('content') || '/og-image.jpg';
      twitterImage.setAttribute('content', toAbsoluteUrl(current));
    }
  }, []);

  return null;
}
