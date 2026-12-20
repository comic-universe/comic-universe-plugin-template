import { site } from '../../lib/site'
import { links } from './links'
import { containerStyle } from './styles'

export function SiteFooter() {
  const items = [
    { label: 'Comic Universe', href: links.website },
    { label: 'Plugins', href: links.plugins },
    { label: 'Content policy', href: links.contentPolicy },
    { label: 'Source code', href: site.repository }
  ]

  return (
    <footer className="mt-24 border-t border-border/60 bg-background/40">
      <div className={`${containerStyle} flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center`}>
        <p className="text-muted-foreground">
          A plugin for Comic Universe. Not affiliated with {site.source.name}.
        </p>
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
