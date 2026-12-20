/** What the home page says about the plugin, besides what /api/metadata already reports. */
export interface SiteInfo {
  /** One or two sentences: what readers get from this plugin. */
  description: string
  /** The site the plugin reads from, credited (and disclaimed) on the page. */
  source: { name: string; url: string }
  /** Where the plugin's code lives. */
  repository: string
  /** Built into the app: there's nothing to add, so the page says so instead. */
  builtIn?: boolean
}
