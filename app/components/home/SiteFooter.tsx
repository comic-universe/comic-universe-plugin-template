import { format } from '../../i18n'
import type { Dictionary, Locale } from '../../i18n'
import { site } from '../../lib/site'
import { links } from './links'
import { containerStyle } from './styles'

export function SiteFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const to = links(locale)
  const items = [
    { label: t.footer.website, href: to.website },
    { label: t.footer.plugins, href: to.plugins },
    { label: t.footer.contentPolicy, href: to.contentPolicy },
    ...(site.repository ? [{ label: t.footer.source, href: site.repository }] : [])
  ]

  return (
    <footer className="mt-24 border-t border-border/60 bg-background/40">
      <div className={`${containerStyle} flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center`}>
        <p className="text-muted-foreground">{format(t.footer.tagline, { source: site.source.name })}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:ml-auto">
          {items.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
