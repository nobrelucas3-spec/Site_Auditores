// Endereços próprios para compartilhar matérias.
//
// O site usa rotas com "#" (/#/news/<id>). Quem gera a prévia de um link
// (WhatsApp, Facebook, LinkedIn etc.) não lê o que vem depois do "#" nem
// executa o JavaScript do site, então via sempre o cabeçalho da página
// inicial. Para cada matéria o build gera uma página /noticia/<id> (ou
// /artigo/<id>) com o título, o resumo e a foto no cabeçalho
// (ver scripts/og-pages.ts). Ao abrir no navegador, essa página carrega o
// site normalmente e mostra a matéria.

export const SITE_ORIGIN = 'https://auditorestcepe.org.br';

const SHARE_PREFIXES = [
  { share: '/noticia/', route: '/news/' },
  { share: '/artigo/', route: '/comunicacao/artigos/' },
];

/** Endereço que deve ser compartilhado para uma matéria (sem "#"). */
export const shareUrlFor = (routePath: string): string | null => {
  for (const p of SHARE_PREFIXES) {
    if (routePath.startsWith(p.route)) {
      const id = routePath.slice(p.route.length).split('/')[0];
      if (id) return `${SITE_ORIGIN}${p.share}${id}`;
    }
  }
  return null;
};

/** Caminho real (antes do "#") que a barra de endereços deve mostrar para a rota. */
const pathnameFor = (routePath: string): string => {
  const url = shareUrlFor(routePath);
  return url ? url.slice(SITE_ORIGIN.length) : '/';
};

/**
 * Ao abrir /noticia/<id> ou /artigo/<id> sem "#", aponta o roteador para a
 * matéria. Roda antes de o React montar o site.
 */
export const enterFromShareUrl = (): void => {
  if (typeof window === 'undefined') return;
  const { pathname, search, hash } = window.location;
  if (hash && hash !== '#' && hash !== '#/') return;
  for (const p of SHARE_PREFIXES) {
    if (pathname.startsWith(p.share)) {
      const id = pathname.slice(p.share.length).replace(/\/+$/, '').split('/')[0];
      if (id) {
        window.history.replaceState(window.history.state, '', `${pathname}${search}#${p.route}${id}`);
      }
      return;
    }
  }
};

/**
 * Mantém a barra de endereços com /noticia/<id> enquanto a matéria está aberta
 * (assim, copiar o endereço ou usar o "compartilhar" do celular leva a prévia
 * certa) e volta para "/" nas outras páginas. Só troca o caminho; a parte depois
 * do "#" e o histórico ficam como estão.
 */
export const syncAddressBar = (routePath: string): void => {
  if (typeof window === 'undefined') return;
  const wanted = pathnameFor(routePath);
  const { pathname, search, hash } = window.location;
  if (pathname === wanted) return;
  window.history.replaceState(window.history.state, '', `${wanted}${search}${hash}`);
};
