'use client'

import { CheckIcon, CopyIcon } from 'lucide-react'
import { useState } from 'react'
import { buttonStyles } from './styles'
import { usePluginAddress } from './usePluginAddress'

/** The address to paste in the app's Plugins window, with a copy button. */
export function CopyAddress({ copyLabel, copiedLabel }: { copyLabel: string; copiedLabel: string }) {
  const { host } = usePluginAddress()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(host)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-2 rounded-lg border border-input bg-black/20 py-1.5 pr-1.5 pl-3">
      <code className="min-w-0 flex-1 truncate font-mono text-sm">{host || '…'}</code>
      <button
        type="button"
        onClick={copy}
        disabled={!host}
        className={`${buttonStyles.ghost} ${buttonStyles.sm}`}
      >
        {copied ? <CheckIcon className="text-success-foreground" /> : <CopyIcon />}
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  )
}
