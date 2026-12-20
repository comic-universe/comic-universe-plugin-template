import type { Locale } from '../../i18n'

/** Codes sources use that Intl reads differently ("es-la" would be Spanish as spoken in Laos). */
const aliases: Record<string, string> = { 'es-la': 'es-419' }

/** "pt-br" → "Brazilian Portuguese", in the page's language; unknown codes are shown as they are. */
export function languageName(code: string, locale: Locale) {
  const lower = code.toLowerCase()
  try {
    const [language, region] = (aliases[lower] ?? lower).split('-')
    const names = new Intl.DisplayNames([locale], { type: 'language' })
    return names.of(region ? `${language}-${region.toUpperCase()}` : language) ?? code
  } catch {
    return code
  }
}
