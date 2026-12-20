import { BookOpenIcon, InfoIcon, LanguagesIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { format } from '../../i18n'
import type { Dictionary, Locale } from '../../i18n'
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

export function WhatItDoesCard({ locale, t }: { locale: Locale; t: Dictionary }) {
  const capabilities: readonly string[] = plugin.capabilities
  const typeNames: Record<string, string> = t.does.contentTypes
  const types = new Intl.ListFormat(locale, { type: 'conjunction' }).format(
    plugin.contentTypes.map((type) => typeNames[type] ?? type)
  )

  return (
    <section className={cardStyle}>
      <h2 className="text-3xl text-primary">{t.does.title}</h2>
      <ul className="mt-5 space-y-5">
        {capabilities.includes('metadata') && (
          <Row icon={<InfoIcon />} title={t.does.metadataTitle}>
            {format(t.does.metadataBody, { types })}
          </Row>
        )}
        {capabilities.includes('content') && (
          <Row icon={<BookOpenIcon />} title={t.does.contentTitle}>
            {t.does.contentBody}
          </Row>
        )}
        <Row icon={<LanguagesIcon />} title={t.does.languages}>
          <span className="mt-1 flex flex-wrap gap-1.5">
            {plugin.languageCodes.map((code) => (
              <span key={code} className={badgeStyle}>
                {languageName(code, locale)}
              </span>
            ))}
          </span>
        </Row>
      </ul>
    </section>
  )
}
