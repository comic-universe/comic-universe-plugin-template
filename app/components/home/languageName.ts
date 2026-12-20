const names = new Intl.DisplayNames(['en'], { type: 'language' })

/** Codes sources use that Intl reads differently ("es-la" would be Spanish as spoken in Laos). */
const aliases: Record<string, string> = { 'es-la': 'es-419' }

/** "pt-br" → "Brazilian Portuguese"; codes Intl doesn't know are shown as they are. */
export function languageName(code: string) {
  const lower = code.toLowerCase()
  try {
    const [language, region] = (aliases[lower] ?? lower).split('-')
    return names.of(region ? `${language}-${region.toUpperCase()}` : language) ?? code
  } catch {
    return code
  }
}
