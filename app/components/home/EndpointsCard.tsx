import Link from 'next/link'
import { ArrowUpRightIcon } from 'lucide-react'
import { formatRich } from '../../i18n'
import type { Dictionary } from '../../i18n'
import { plugin } from '../../lib/plugin'
import { buttonStyles, cardStyle } from './styles'

/** The calls Comic Universe makes; the app refuses any other. */
const endpoints = [
  { method: 'GET', name: 'metadata', needs: null },
  { method: 'POST', name: 'search', needs: null },
  { method: 'POST', name: 'getList', needs: null },
  { method: 'POST', name: 'getDetails', needs: null },
  { method: 'POST', name: 'getChapters', needs: 'content' },
  { method: 'POST', name: 'getPages', needs: 'content' },
  { method: 'POST', name: 'getFiles', needs: 'files' }
] as const

export function EndpointsCard({ t }: { t: Dictionary }) {
  const features: { files?: boolean } = plugin.features
  const capabilities: readonly string[] = [...plugin.capabilities, ...(features.files ? ['files'] : [])]
  const shown = endpoints.filter((endpoint) => !endpoint.needs || capabilities.includes(endpoint.needs))

  return (
    <section className={cardStyle}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl text-primary">{t.dev.title}</h2>
          <p className="mt-2 text-muted-foreground">
            {formatRich(t.dev.lead, {
              api: <code className="font-mono text-sm text-foreground">/api</code>
            })}
          </p>
        </div>
        <Link href="/swagger" className={`${buttonStyles.outline} ${buttonStyles.sm}`}>
          {t.dev.reference}
          <ArrowUpRightIcon />
        </Link>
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
              <span className="block truncate text-xs text-muted-foreground">
                {t.dev.endpoints[endpoint.name]}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
