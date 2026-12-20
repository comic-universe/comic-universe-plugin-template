'use client'

import { useEffect, useRef } from 'react'
import { Meteor } from './Meteor'

/** Two shooting stars on a canvas. Between flights it sleeps, so the page can go idle. */
export function MeteorShower() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const fit = () => {
      canvas.width = Math.max(1, window.innerWidth)
      canvas.height = Math.max(1, window.innerHeight)
    }
    fit()

    const meteors = [0, 1].map(() => new Meteor(canvas.width, canvas.height))
    let frame: number | undefined
    let sleep: number | undefined

    const schedule = () => {
      if (document.hidden) return
      const next = Math.min(...meteors.map((meteor) => meteor.activeAt))
      const wait = next - Date.now()
      if (wait > 0) {
        sleep = window.setTimeout(() => {
          sleep = undefined
          frame = requestAnimationFrame(animate)
        }, wait)
      } else {
        frame = requestAnimationFrame(animate)
      }
    }

    const animate = () => {
      frame = undefined
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const meteor of meteors) {
        meteor.update(canvas.width, canvas.height)
        meteor.draw(ctx)
      }
      schedule()
    }

    const stop = () => {
      if (frame !== undefined) cancelAnimationFrame(frame)
      if (sleep !== undefined) window.clearTimeout(sleep)
      frame = sleep = undefined
    }

    const onVisibility = () => {
      stop()
      schedule()
    }

    schedule()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', fit)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', fit)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
}
