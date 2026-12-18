// Paths inside the site, so it works at the domain root (Cloudflare) and under a sub-path
// such as https://user.github.io/arspulse/ (GitHub Pages preview, built with BASE_PATH=/arspulse/).
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (path: string) => base + path.replace(/^\//, '');
