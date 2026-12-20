'use client'

import { PlusIcon } from 'lucide-react'
import { useState } from 'react'
import { formatRich } from '../../i18n'
import { buttonStyles } from './styles'
import { usePluginAddress } from './usePluginAddress'

interface OpenInAppButtonProps {
  label: string
  /** "Nothing opened? {install} first…", with {install} linking to the download page. */
  nothingOpened: string
  installLabel: string
  downloadUrl: string
}

/**
 * Opens the app's "Add this plugin?" sheet. The link carries only this site's address: the app
 * asks the plugin itself what it is and shows that before anything is saved.
 */
export function OpenInAppButton({ label, nothingOpened, installLabel, downloadUrl }: OpenInAppButtonProps) {
  const { origin } = usePluginAddress()
  const [tried, setTried] = useState(false)

  const open = () => {
    window.location.href = `comic-universe://plugin/install?url=${encodeURIComponent(`${origin}/api`)}`
    window.setTimeout(() => setTried(true), 1500)
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={open}
        disabled={!origin}
        className={`${buttonStyles.primary} ${buttonStyles.xl} w-full sm:w-auto`}
      >
        <PlusIcon />
        {label}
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
    </div>
  )
}
