import type { SiteInfo } from './siteInfo'

/**
 * What the home page says about the plugin. Change these for your plugin; the name, version,
 * languages and capabilities come from plugin.ts, the same description the app reads.
 *
 * The home page comes in English and in each language in plugin.languageCodes, so `description`
 * needs those languages too (the build says which one is missing).
 */
export const site: SiteInfo = {
  description: {
    en: 'A starting point for Comic Universe plugins, with sample comics to try it out.'
  },
  source: { name: 'Example Source', url: 'https://example.com' },
  repository: 'https://github.com/comic-universe/comic-universe-plugin-template'
}
