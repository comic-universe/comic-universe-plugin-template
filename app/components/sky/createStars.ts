import { starShapes } from './starShapes'
import type { StarShape } from './starShapes'

export interface StarSpec {
  id: number
  /** Percent of the screen. */
  x: number
  y: number
  /** Pixels. */
  size: number
  shape: StarShape
  opacity: number
  delay: number
}

/** Random stars, as the app draws them: 80, mostly dim, each twinkling on its own clock. */
export function createStars(count = 80): StarSpec[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: (Math.random() * 0.5 + 0.5) * 30,
    shape: starShapes[Math.floor(Math.random() * starShapes.length)] ?? starShapes[0],
    opacity: Math.random() * 0.2 + 0.5,
    delay: Math.random() * 5 + 2
  }))
}
