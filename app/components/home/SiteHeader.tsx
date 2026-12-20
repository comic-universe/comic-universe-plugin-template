import { DownloadIcon } from 'lucide-react'
import { links } from './links'
import { buttonStyles, containerStyle } from './styles'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/40 backdrop-blur-xl">
      <div className={`${containerStyle} flex h-18 items-center gap-3 sm:h-20`}>
        <a href={links.website} aria-label="Comic Universe" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG, nothing to optimise */}
          <img
            src="/comic-universe-logo.svg"
            alt="Comic Universe"
            className="h-12 w-auto drop-shadow-[0_4px_12px_rgb(0_0_0/0.35)] sm:h-15"
          />
        </a>
        <span className="hidden rounded-full border border-border bg-white/5 px-2.5 py-0.5 text-xs text-muted-foreground sm:inline">
          Plugin
        </span>
        <a href={links.download} className={`${buttonStyles.primary} ${buttonStyles.sm} ml-auto`}>
          <DownloadIcon />
          Get the app
        </a>
      </div>
    </header>
  )
}
