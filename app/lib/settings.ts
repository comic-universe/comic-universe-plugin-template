import type { SettingField } from './setup'

/**
 * What people give this plugin before using it, such as an API key or a login. Leave `fields`
 * empty if it needs nothing: then there's no setup page and the app asks for nothing.
 *
 * With fields, the home page sends people to the setup page (`/<lang>/setup`), `/api/metadata`
 * tells the app about it, and the API routes read the values with `currentSettings()`. Labels
 * and help come in every language of the home page (the build says which one is missing).
 *
 * Example:
 *   fields: [{
 *     key: 'apiKey', kind: 'secret', required: true,
 *     label: { en: 'API key', pt: 'Chave de API' },
 *     help: { en: 'From your account page on example.com.', pt: 'Na página da sua conta em example.com.' }
 *   }]
 */
export const settings: { fields: SettingField[] } = {
  fields: []
}
