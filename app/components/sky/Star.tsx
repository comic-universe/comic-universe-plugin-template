import type { StarSpec } from './createStars'
import type { CSSProperties } from 'react'

/**
 * One star in its own small SVG, so its twinkle only changes its own opacity (composited)
 * instead of repainting a full-screen drawing.
 */
export function Star({ star }: { star: StarSpec }) {
  return (
    <svg
      viewBox="-16 -16 38 38"
      width={star.size}
      height={star.size}
      className="absolute animate-star-glow motion-reduce:animate-none"
      style={
        {
          left: `${star.x}%`,
          top: `${star.y}%`,
          opacity: star.opacity,
          filter: star.shape.glow,
          animationDelay: `${star.delay}s`,
          '--star-opacity': star.opacity
        } as CSSProperties
      }
    >
      <path d={star.shape.path} fill={star.shape.fill} />
    </svg>
  )
}
