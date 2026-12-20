import { ArrowUpRightIcon } from 'lucide-react'
import { format } from '../../i18n'
import type { Dictionary, Locale } from '../../i18n'
import { plugin } from '../../lib/plugin'
import { site } from '../../lib/site'
import { badgeStyle } from './styles'

export function PluginHero({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="flex flex-col items-start gap-6 pt-12 sm:flex-row sm:items-center sm:gap-8 sm:pt-20">
      {/* eslint-disable-next-line @next/next/no-img-element -- the plugin's own SVG icon */}
      <img
        src="/icon.svg"
        alt=""
        className="size-24 shrink-0 rounded-2xl border border-border bg-white/5 p-3 shadow-lg backdrop-blur-md sm:size-32"
      />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className={badgeStyle}>{t.hero.badge}</span>
          <span className={badgeStyle}>v{plugin.version}</span>
        </div>
        <h1 className="mt-3 text-6xl leading-[0.95] text-primary sm:text-7xl">{plugin.name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          {site.description[locale] ?? site.description.en}
        </p>
        <a
          href={site.source.url}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {format(t.hero.contentFrom, { source: site.source.name })}
          <ArrowUpRightIcon className="size-3.5" />
        </a>
      </div>
    </section>
  )
}
