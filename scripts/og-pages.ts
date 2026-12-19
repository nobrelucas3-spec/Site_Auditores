// Plugin do Vite: depois do build, gera uma página por matéria em
// dist/noticia/<id>.html e dist/artigo/<id>.html.
//
// Cada página é o index.html do site com o cabeçalho trocado (título, resumo,
// foto e endereço da matéria), para que o WhatsApp e outras redes mostrem a
// prévia certa. No navegador ela abre o site normal, que mostra a matéria
// (ver services/shareUrls.ts). A Vercel serve esses arquivos antes de cair no
// rewrite para o index.html.
//
// Foto da prévia: se existir public/og/<id>.jpg (1200x630, leve), usa essa;
// senão, usa a foto da matéria; se a matéria não tem foto, usa a imagem
// padrão do site (public/og/site.jpg).

import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

const SITE_ORIGIN = 'https://auditorestcepe.org.br';
const SITE_NAME = 'Associação dos Auditores de Controle Externo do TCE-PE';
const DEFAULT_IMAGE = '/og/site.jpg';

type Item = { id: string; title: string; summary?: string; imageUrl?: string; date?: string };

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const plain = (s: string) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const clip = (s: string, max: number) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–-]+$/, '')}…`;
};

const absolute = (url: string) => (/^https?:\/\//.test(url) ? url : `${SITE_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`);

const loadItems = async (root: string): Promise<Item[]> => {
  const esbuild = await import('esbuild');
  const result = await esbuild.build({
    stdin: {
      contents:
        "export { MOCK_NEWS, MOCK_ARTICLES } from './constants';\nexport { OLD_NEWS } from './old_news';",
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].text;
  const mod = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
  return [...(mod.MOCK_NEWS || []), ...(mod.MOCK_ARTICLES || []), ...(mod.OLD_NEWS || [])];
};

const headFor = (item: Item, pageUrl: string, root: string) => {
  const title = plain(item.title);
  const description = clip(plain(item.summary || ''), 200) || 'Notícia da Associação dos Auditores de Controle Externo do TCE-PE.';

  let image = DEFAULT_IMAGE;
  let sized = true; // imagens em public/og já têm 1200x630
  if (fs.existsSync(path.join(root, 'public', 'og', `${item.id}.jpg`))) {
    image = `/og/${item.id}.jpg`;
  } else if (item.imageUrl && item.imageUrl !== '/logo.png') {
    image = item.imageUrl;
    sized = false;
  }
  const imageUrl = escapeAttr(encodeURI(decodeURI(absolute(image))));

  const t = escapeAttr(title);
  const d = escapeAttr(description);
  const u = escapeAttr(pageUrl);
  return [
    `<title>${t} - Associação dos Auditores TCE-PE</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${u}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${u}" />`,
    `<meta property="og:image" content="${imageUrl}" />`,
    ...(sized
      ? [`<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`]
      : []),
    `<meta property="og:image:alt" content="${t}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${imageUrl}" />`,
  ].join('\n    ');
};

// Tira do index.html o título e as metas de compartilhamento da página inicial.
const stripShareHead = (html: string) =>
  html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<!--\s*Prévia ao compartilhar[\s\S]*?-->\s*/gi, '');

export const ogPages = (): Plugin => {
  let root = process.cwd();
  let outDir = 'dist';
  return {
    name: 'og-pages',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const base = stripShareHead(fs.readFileSync(indexPath, 'utf8'));
      const items = await loadItems(root);
      const seen = new Set<string>();
      let count = 0;
      for (const item of items) {
        if (!item?.id || seen.has(item.id) || !/^[A-Za-z0-9._-]+$/.test(item.id)) continue;
        seen.add(item.id);
        for (const prefix of ['noticia', 'artigo']) {
          const pageUrl = `${SITE_ORIGIN}/${prefix}/${item.id}`;
          const head = headFor(item, pageUrl, root);
          const html = base.replace(/(<meta\s+charset[^>]*>)/i, (m) => `${m}\n    ${head}`);
          const dir = path.join(outDir, prefix);
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, `${item.id}.html`), html);
          count++;
        }
      }
      console.log(`[og-pages] ${count} páginas de compartilhamento geradas para ${seen.size} matérias`);
    },
  };
};
