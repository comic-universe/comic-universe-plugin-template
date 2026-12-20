'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** This site's address, as people paste it in the app (empty while rendering on the server). */
export function usePluginAddress() {
  const origin = useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => ''
  )
  return { origin, host: origin.replace(/^https?:\/\//, '') }
}
