import type { Localized } from './siteInfo'

/**
 * Settings people give a plugin on its setup page (`/<lang>/setup`), such as an API key.
 *
 * The page puts them in the install link (`comic-universe://plugin/install?url=…&config=…`),
 * encoded with `encodeSettings`. The app keeps that value on the device, never syncs it, and
 * sends it back unchanged in the `X-Comic-Universe-Config` header of every call to this
 * plugin, and to nothing else. `currentSettings()` reads it in the API routes.
 *
 * Shared by every plugin: declare the fields in `settings.ts`, not here.
 */
export interface SettingField {
  /** Stable key: renaming it loses what people saved. */
  key: string
  /** `secret`: hidden while typed (API keys, passwords, tokens). */
  kind: 'text' | 'secret'
  /** The plugin answers 401 until every required field is set. */
  required: boolean
  label: Localized
  help?: Localized
}

export type SettingValues = Record<string, string>

export const SETTINGS_HEADER = 'x-comic-universe-config'
/** The app refuses settings longer than this. */
export const MAX_SETTINGS_CHARS = 4096
const MAX_VALUE_CHARS = 1000

const toBase64Url = (text: string) => {
  let binary = ''
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

const fromBase64Url = (value: string) => {
  const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/'))
  return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)))
}

/** The `config` value of the install link: base64url JSON, which the app sends as is. */
export function encodeSettings(values: SettingValues): string {
  return toBase64Url(JSON.stringify(values))
}

/** What the app sent, keeping only the declared fields. Anything unreadable is no settings. */
export function decodeSettings(
  raw: string | null | undefined,
  fields: SettingField[]
): SettingValues {
  if (!raw) return {}
  try {
    const parsed: unknown = JSON.parse(fromBase64Url(raw.trim()))
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const values: SettingValues = {}
    for (const field of fields) {
      const value = (parsed as Record<string, unknown>)[field.key]
      if (typeof value === 'string' && value.trim())
        values[field.key] = value.trim().slice(0, MAX_VALUE_CHARS)
    }
    return values
  } catch {
    return {}
  }
}

export const missingRequired = (values: SettingValues, fields: SettingField[]) =>
  fields.filter((field) => field.required && !values[field.key])
