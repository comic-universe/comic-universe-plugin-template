import type { Locale } from '../i18n'

/** Text in English and, for the page to build, in every language the plugin serves. */
export type Localized = { en: string } & Partial<Record<Locale, string>>

/** What the home page says about the plugin, besides what /api/metadata already reports. */
export interface SiteInfo {
  /** One or two sentences: what readers get from this plugin. */
  description: Localized
  /** The site the plugin reads from, credited (and disclaimed) on the page. */
  source: { name: string; url: string }
  /** Where the plugin's code lives, if it's public: the footer links to it. */
  repository?: string
  /** Built into the app: there's nothing to add, so the page says so instead. */
  builtIn?: boolean
}
