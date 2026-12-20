'use client'

import { PlusIcon } from 'lucide-react'
import { useState } from 'react'
import { links } from './links'
import { buttonStyles } from './styles'
import { usePluginAddress } from './usePluginAddress'

/**
 * Opens the app's "Add this plugin?" sheet. The link carries only this site's address: the app
 * asks the plugin itself what it is and shows that before anything is saved.
 */
export function OpenInAppButton() {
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
        Add to Comic Universe
      </button>
      {tried && (
        <p className="text-sm text-muted-foreground">
          Nothing opened?{' '}
          <a href={links.download} className="text-primary underline-offset-4 hover:underline">
            Install Comic Universe
          </a>{' '}
          first, or paste the address below in the app.
        </p>
      )}
    </div>
  )
}
