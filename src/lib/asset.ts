// Photos live in public/, so their URL must include the build's base path.
// On GitHub Pages the site sits under /vididhi-vihar/, not the domain root.
export function asset(path: string) {
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\/+/, '')}`
}
