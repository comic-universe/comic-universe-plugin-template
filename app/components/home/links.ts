import type { Locale } from '../../i18n'

const website = 'https://www.comicuniverse.app'

/** Languages the Comic Universe website has; for the rest it picks one from the browser. */
const websiteLocales: Locale[] = ['en', 'pt']

/** Comic Universe's own pages, as linked from every plugin's home, in the page's language. */
export function links(locale: Locale) {
  const base = websiteLocales.includes(locale) ? `${website}/${locale}` : website
  return {
    website: base,
    download: `${base}/download`,
    plugins: `${base}/plugins`,
    contentPolicy: `${base}/content-policy`
  }
}
