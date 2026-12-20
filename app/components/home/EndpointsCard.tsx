import { ArrowUpRightIcon } from 'lucide-react'
import { plugin } from '../../lib/plugin'
import { buttonStyles, cardStyle } from './styles'

/** The calls Comic Universe makes; the app refuses any other. */
const endpoints = [
  { method: 'GET', name: 'metadata', about: 'What this plugin is', needs: null },
  { method: 'POST', name: 'search', about: 'Find titles', needs: null },
  { method: 'POST', name: 'getList', about: 'Titles to show before searching', needs: null },
  { method: 'POST', name: 'getDetails', about: "A title's description and cover", needs: null },
  { method: 'POST', name: 'getChapters', about: "A title's chapters", needs: 'content' },
  { method: 'POST', name: 'getPages', about: "A chapter's pages", needs: 'content' }
]

export function EndpointsCard() {
  const capabilities: readonly string[] = plugin.capabilities
  const shown = endpoints.filter((endpoint) => !endpoint.needs || capabilities.includes(endpoint.needs))

  return (
    <section className={cardStyle}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl text-primary">For developers</h2>
          <p className="mt-2 text-muted-foreground">
            The app calls these under <code className="font-mono text-sm text-foreground">/api</code>.
          </p>
        </div>
        <a href="/swagger" className={`${buttonStyles.outline} ${buttonStyles.sm}`}>
          API reference
          <ArrowUpRightIcon />
        </a>
      </div>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {shown.map((endpoint) => (
          <li
            key={endpoint.name}
            className="flex items-center gap-3 rounded-lg border border-border bg-white/5 px-3 py-2.5"
          >
            <span className="w-11 shrink-0 font-mono text-xs text-primary">{endpoint.method}</span>
            <span className="min-w-0">
              <code className="block font-mono text-sm">{endpoint.name}</code>
              <span className="block truncate text-xs text-muted-foreground">{endpoint.about}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
