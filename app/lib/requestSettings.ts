import { headers } from 'next/headers'
import { settings } from './settings'
import { decodeSettings, missingRequired, SETTINGS_HEADER, type SettingValues } from './setup'

/** This request's settings (see setup.ts). Call it anywhere an API route runs, source.ts included. */
export async function currentSettings(): Promise<SettingValues> {
  return decodeSettings((await headers()).get(SETTINGS_HEADER), settings.fields)
}

/** Whether a required setting is missing from this request. */
export async function needsSetup(): Promise<boolean> {
  return missingRequired(await currentSettings(), settings.fields).length > 0
}
