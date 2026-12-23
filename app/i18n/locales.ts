import { plugin } from '../lib/plugin'
import { settings } from '../lib/settings'
import { site } from '../lib/site'
import { de } from './dictionaries/de'
import { en } from './dictionaries/en'
import { es } from './dictionaries/es'
import { fr } from './dictionaries/fr'
import { it } from './dictionaries/it'
import { ja } from './dictionaries/ja'
import { pt } from './dictionaries/pt'
import { ru } from './dictionaries/ru'
import type { Dictionary } from './dictionaries/en'

/** Languages the home page can be shown in. Add a dictionary here for a language not yet listed. */
export const dictionaries = { en, pt, es, fr, de, it, ru, ja } satisfies Record<string, Dictionary>

export type Locale = keyof typeof dictionaries

export const defaultLocale: Locale = 'en'

/** Each language's name in itself, for the language menu. */
export const localeNames: Record<Locale, string> = {
  en: 'English',
  pt: 'Português',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  ru: 'Русский',
  ja: '日本語'
}

const isLocale = (value: string): value is Locale => Object.hasOwn(dictionaries, value)

/** "pt-br" → "pt": the page has one version per language, whatever the region. */
const baseLanguage = (code: string) => code.toLowerCase().split('-')[0]

/**
 * The home page comes in English and in every language the plugin's content is in. A language
 * with no dictionary, or no description in site.ts, stops the build instead of quietly
 * showing English.
 */
export const pageLocales: Locale[] = (() => {
  const wanted = Array.from(new Set([defaultLocale, ...plugin.languageCodes.map(baseLanguage)]))
  const noDictionary = wanted.filter((code) => !isLocale(code))
  if (noDictionary.length > 0) {
    throw new Error(
      `The home page has no text in ${noDictionary.join(', ')}: add a dictionary in app/i18n/dictionaries and list it in app/i18n/locales.ts.`
    )
  }
  const locales = wanted as Locale[]
  const noDescription = locales.filter((locale) => !site.description[locale])
  if (noDescription.length > 0) {
    throw new Error(`app/lib/site.ts needs a description in ${noDescription.join(', ')}.`)
  }
  const noLabels = locales.filter((locale) =>
    settings.fields.some((field) => !field.label[locale] || (field.help && !field.help[locale]))
  )
  if (noLabels.length > 0) {
    throw new Error(`app/lib/settings.ts needs labels and help in ${noLabels.join(', ')}.`)
  }
  return locales
})()

export const isPageLocale = (value: string): value is Locale =>
  isLocale(value) && pageLocales.includes(value)

/** The best page language for an Accept-Language header. */
export function preferredLocale(acceptLanguage: string | null): Locale {
  for (const part of (acceptLanguage ?? '').split(',')) {
    const code = baseLanguage(part.split(';')[0].trim())
    if (isPageLocale(code)) return code
  }
  return defaultLocale
}

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale]
