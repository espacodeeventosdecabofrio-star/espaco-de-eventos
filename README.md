# Espaço de Eventos de Cabo Frio (RJ)

Portal editorial e guia prático do **Espaço de Eventos de Cabo Frio**, principal arena aberta de festivais, feiras de negócios e cultura da Região dos Lagos (Rodovia Márcio Corrêa, nº 980 – Guarani, Cabo Frio – RJ).

## Pré-requisitos

- Node.js 20+

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build de produção (SSG + AIO/SEO)

O comando de build gera o bundle Vite e executa `scripts/prerender.ts` para pré-renderizar o HTML completo em `dist/index.html` e sincronizar o grafo Schema.org (`dist/entity-graph.json`).

Para emitir URLs absolutas em `<link rel="canonical">`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt` e JSON-LD, defina `VITE_SITE_URL` antes do build:

```bash
VITE_SITE_URL="https://seu-dominio.com.br" npm run build
npm run preview
```

## Verificação de tipos

```bash
npm run lint
```
