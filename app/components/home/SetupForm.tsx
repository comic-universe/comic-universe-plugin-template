'use client'

import { EyeIcon, EyeOffIcon, PlusIcon } from 'lucide-react'
import { useState } from 'react'
import { formatRich } from '../../i18n'
import { encodeSettings, MAX_SETTINGS_CHARS, type SettingValues } from '../../lib/setup'
import { buttonStyles } from './styles'
import { usePluginAddress } from './usePluginAddress'

export interface SetupFormField {
  key: string
  kind: 'text' | 'secret'
  required: boolean
  label: string
  help?: string
}

interface SetupFormProps {
  fields: SetupFormField[]
  t: {
    button: string
    required: string
    show: string
    hide: string
    missing: string
    tooLong: string
  }
  nothingOpened: string
  installLabel: string
  downloadUrl: string
}

const inputStyle =
  'h-10 w-full min-w-0 rounded-lg border border-input bg-black/20 px-3 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'

/**
 * The plugin's settings, put in the install link only. Nothing is sent to this site or stored in
 * the browser: the app keeps them on the device and sends them to this plugin only.
 */
export function SetupForm({ fields, t, nothingOpened, installLabel, downloadUrl }: SetupFormProps) {
  const { origin } = usePluginAddress()
  const [values, setValues] = useState<SettingValues>({})
  const [shown, setShown] = useState<Record<string, boolean>>({})
  const [problem, setProblem] = useState<string | null>(null)
  const [tried, setTried] = useState(false)

  const open = (event: React.FormEvent) => {
    event.preventDefault()
    const filled: SettingValues = {}
    for (const field of fields) {
      const value = (values[field.key] ?? '').trim()
      if (value) filled[field.key] = value
    }
    if (fields.some((field) => field.required && !filled[field.key])) return setProblem(t.missing)
    const config = encodeSettings(filled)
    if (config.length > MAX_SETTINGS_CHARS) return setProblem(t.tooLong)
    setProblem(null)
    window.location.href = `comic-universe://plugin/install?url=${encodeURIComponent(`${origin}/api`)}&config=${config}`
    window.setTimeout(() => setTried(true), 1500)
  }

  return (
    <form onSubmit={open} className="space-y-5" autoComplete="off">
      {fields.map((field) => {
        const id = `setting-${field.key}`
        const secret = field.kind === 'secret'
        return (
          <div key={field.key} className="space-y-1.5">
            <label htmlFor={id} className="flex flex-wrap items-baseline gap-2 text-sm font-medium">
              {field.label}
              {field.required && (
                <span className="text-xs font-normal text-muted-foreground">{t.required}</span>
              )}
            </label>
            <div className="flex items-center gap-2">
              <input
                id={id}
                type={secret && !shown[field.key] ? 'password' : 'text'}
                value={values[field.key] ?? ''}
                onChange={(event) =>
                  setValues((current) => ({ ...current, [field.key]: event.target.value }))
                }
                required={field.required}
                maxLength={1000}
                spellCheck={false}
                autoCapitalize="off"
                className={inputStyle}
              />
              {secret && (
                <button
                  type="button"
                  onClick={() =>
                    setShown((current) => ({ ...current, [field.key]: !current[field.key] }))
                  }
                  aria-label={shown[field.key] ? t.hide : t.show}
                  title={shown[field.key] ? t.hide : t.show}
                  className={`${buttonStyles.outline} size-10`}
                >
                  {shown[field.key] ? (
                    <EyeOffIcon className="size-4" />
                  ) : (
                    <EyeIcon className="size-4" />
                  )}
                </button>
              )}
            </div>
            {field.help && <p className="text-xs text-muted-foreground">{field.help}</p>}
          </div>
        )
      })}
      {problem && (
        <p role="alert" className="text-sm text-red-300">
          {problem}
        </p>
      )}
      <button
        type="submit"
        disabled={!origin}
        className={`${buttonStyles.primary} ${buttonStyles.xl} w-full sm:w-auto`}
      >
        <PlusIcon />
        {t.button}
      </button>
      {tried && (
        <p className="text-sm text-muted-foreground">
          {formatRich(nothingOpened, {
            install: (
              <a href={downloadUrl} className="text-primary underline-offset-4 hover:underline">
                {installLabel}
              </a>
            )
          })}
        </p>
      )}
    </form>
  )
}
