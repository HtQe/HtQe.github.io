// Prefix root-relative public files with the site's base path (GitHub Pages serves project sites from /repo-name/).
export const asset = (p) => (p.startsWith('/') ? import.meta.env.BASE_URL + p.slice(1) : p);
