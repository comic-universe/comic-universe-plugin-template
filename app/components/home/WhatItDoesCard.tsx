import { BookOpenIcon, InfoIcon, LanguagesIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { plugin } from '../../lib/plugin'
import { languageName } from './languageName'
import { badgeStyle, cardStyle } from './styles'

function Row({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary [&_svg]:size-5">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="font-medium">{title}</h3>
        <div className="mt-1 text-sm text-muted-foreground">{children}</div>
      </div>
    </li>
  )
}

export function WhatItDoesCard() {
  const capabilities: readonly string[] = plugin.capabilities

  return (
    <section className={cardStyle}>
      <h2 className="text-3xl text-primary">What it does</h2>
      <ul className="mt-5 space-y-5">
        {capabilities.includes('metadata') && (
          <Row icon={<InfoIcon />} title="Titles and covers">
            Search, descriptions and covers for {plugin.contentTypes.join(' and ')}.
          </Row>
        )}
        {capabilities.includes('content') && (
          <Row icon={<BookOpenIcon />} title="Chapters to read">
            Chapter lists and pages, opened in the app’s reader.
          </Row>
        )}
        <Row icon={<LanguagesIcon />} title="Languages">
          <span className="mt-1 flex flex-wrap gap-1.5">
            {plugin.languageCodes.map((code) => (
              <span key={code} className={badgeStyle}>
                {languageName(code)}
              </span>
            ))}
          </span>
        </Row>
      </ul>
    </section>
  )
}
