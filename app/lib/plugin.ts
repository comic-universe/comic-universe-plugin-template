import packageJson from '../../package.json'

interface PluginMetadata {
  name: string
  tag: string
  version: string
  contentTypes: string[]
  capabilities: Array<'metadata' | 'content'>
  features: { onDemandPageList: boolean; files?: boolean }
  languageCodes: string[]
  sources: Array<{ id: string; name: string; languageCodes: string[]; isDefault: boolean }>
  /** Where the plugin lives now, `/api` included, once it has moved. */
  address?: string
  /** Every address it had before. */
  previousAddresses?: string[]
}

/**
 * Who this plugin is. Comic Universe reads it from /api/metadata when the plugin is installed.
 * Change these for your plugin; the version comes from package.json (bump it with `npm version`).
 */
export const plugin: PluginMetadata = {
  name: 'Example Source',
  /** What the plugin is, wherever it lives: unique, lowercase, no spaces. Never change it. */
  tag: 'example',
  version: packageJson.version,
  contentTypes: ['comic', 'manga'],
  /**
   * metadata: titles, covers and descriptions (search, getDetails).
   * content: chapters and pages to read (getChapters, getPages).
   */
  capabilities: ['metadata', 'content'],
  features: {
    /** The app asks getPages for a chapter's pages when it opens, instead of storing them. */
    onDemandPageList: true
    /**
     * files: true — chapters are whole files (a link or a torrent): the app calls getFiles
     * instead of getPages. Needs Comic Universe 3.1.
     */
  },
  languageCodes: ['en'],
  sources: [{ id: 'example', name: 'Example Source', languageCodes: ['en'], isDefault: true }]
  /**
   * Only if the plugin moves to another address (see "Moving to another address" in the README):
   * address: 'https://new.example.com/api',
   * previousAddresses: ['https://old.example.com/api']
   */
}
