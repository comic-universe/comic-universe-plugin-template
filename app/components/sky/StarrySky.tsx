'use client'

import { useEffect, useState } from 'react'
import { createStars } from './createStars'
import { MeteorShower } from './MeteorShower'
import { Star } from './Star'
import type { StarSpec } from './createStars'

/**
 * The app's wallpaper: twinkling stars and the odd shooting star over the purple sky.
 * Fixed behind the page. With reduced motion the stars stay still and no meteors fly.
 */
export function StarrySky() {
  // Random, so made after hydration; until then the body's gradient shows on its own.
  const [stars, setStars] = useState<StarSpec[]>([])
  const [motion, setMotion] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setMotion(!reduce.matches)
    setStars(createStars())
    sync()
    reduce.addEventListener('change', sync)
    return () => reduce.removeEventListener('change', sync)
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-sky select-none"
    >
      {stars.map((star) => (
        <Star key={star.id} star={star} />
      ))}
      {motion && <MeteorShower />}
    </div>
  )
}
