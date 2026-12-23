import packageJson from '../../package.json'

/**
 * Who this plugin is. Comic Universe reads it from /api/metadata when the plugin is installed.
 * Change these for your plugin; the version comes from package.json (bump it with `npm version`).
 */
export const plugin = {
  name: 'Example Source',
  /** Unique, lowercase, no spaces: the app stores the plugin as `plugin:<tag>`. */
  tag: 'example',
  version: packageJson.version,
  contentTypes: ['comic', 'manga'],
  /**
   * metadata: titles, covers and descriptions (search, getDetails).
   * content: chapters and pages to read (getChapters, getPages).
   */
  capabilities: ['metadata', 'content'] as Array<'metadata' | 'content'>,
  features: {
    /** The app asks getPages for a chapter's pages when it opens, instead of storing them. */
    onDemandPageList: true
    /**
     * files: true — chapters are whole files (a link or a torrent): the app calls getFiles
     * instead of getPages. Needs Comic Universe 3.1.
     */
  } as { onDemandPageList: boolean; files?: boolean },
  languageCodes: ['en'],
  sources: [{ id: 'example', name: 'Example Source', languageCodes: ['en'], isDefault: true }]
}
