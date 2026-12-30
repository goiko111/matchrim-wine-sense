// 210: many restaurants no longer have a paper list but a QR on the table. A photo of that QR, or its link, opens the list without reading it from a photo.
export type ListLink210 = { kind: 'winerim'; slug: string; url: string } | { kind: 'web'; url: string; host: string };

// Winerim's own pages under the same address: the shop of all restaurants and the library are not the list of one.
const OWN = new Set(['matchrim', 'the-library', 'admin', 'api', 'assets', 'login', 'register', 'images']);
// Codes that are printed on a list and do not lead to it.
const OTHER = /(?:^|\.)(?:instagram\.com|facebook\.com|fb\.com|fb\.me|tiktok\.com|youtube\.com|youtu\.be|twitter\.com|x\.com|wa\.me|whatsapp\.com|t\.me|tripadvisor\.[a-z.]+|g\.page|goo\.gl|maps\.app\.goo\.gl|google\.[a-z.]+|apple\.com|spotify\.com|open\.spotify\.com)$/i;

/** The address in what was pasted or read: with or without «https://», and with words around it («Nuestra carta: https://…»). */
export const listLink210 = (value: unknown): ListLink210 | null => {
  if (typeof value !== 'string' || value.length > 2000) return null;
  const said = value.trim(), found = /https?:\/\/[^\s<>"'«»]+/i.exec(said)?.[0] ?? (/^[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:[/?#]\S*)?$/i.test(said) ? `https://${said}` : null);
  if (!found) return null;
  let url: URL; try { url = new URL(found.replace(/[).,;]+$/, '')); } catch { return null; }
  const host = url.hostname.toLowerCase();
  if (url.username || url.password || (url.port && url.port !== '443' && url.port !== '80') || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(host) || /(?:^|\.)(?:localhost|local|internal|test)$/.test(host)) return null;
  url.protocol = 'https:'; url.port = '';
  if (/^(?:web|carta|menu|app)\.winerim\.com$/.test(host)) {
    const slug = url.pathname.split('/').filter(Boolean)[0] ?? '';
    return /^[a-z0-9][a-z0-9._-]{0,99}$/i.test(slug) && !OWN.has(slug.toLowerCase()) ? { kind: 'winerim', slug, url: url.href } : null;
  }
  return { kind: 'web', url: url.href, host: host.replace(/^www\./, '') };
};
/** Of the codes of a photo, the one that may be the list. */
export const listCode210 = (codes: readonly unknown[]): ListLink210 | null => {
  const links = codes.flatMap(code => { const link = listLink210(code); return link && !(link.kind === 'web' && OTHER.test(link.host)) ? [link] : []; });
  return links.find(link => link.kind === 'winerim') ?? links[0] ?? null;
};
