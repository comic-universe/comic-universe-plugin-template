import { ArrowLeftIcon, InfoIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SetupForm, SiteFooter, SiteHeader } from '../../components/home'
import { links } from '../../components/home/links'
import { cardStyle, containerStyle } from '../../components/home/styles'
import { format, getDictionary, isPageLocale } from '../../i18n'
import { plugin } from '../../lib/plugin'
import { settings } from '../../lib/settings'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isPageLocale(lang)) return {}
  return {
    title: format(getDictionary(lang).setup.title, { name: plugin.name }),
    robots: { index: false }
  }
}

/** The setup page the app opens (metadata `setup.url`). Only exists when settings.ts has fields. */
export default async function Setup({ params }: Props) {
  const { lang } = await params
  if (!isPageLocale(lang) || settings.fields.length === 0) notFound()
  const t = getDictionary(lang)
  const fields = settings.fields.map((field) => ({
    key: field.key,
    kind: field.kind,
    required: field.required,
    label: field.label[lang] ?? field.label.en,
    help: field.help ? (field.help[lang] ?? field.help.en) : undefined
  }))

  return (
    <>
      <SiteHeader locale={lang} t={t} />
      <main className={containerStyle}>
        <div className="max-w-2xl space-y-6 pt-12 sm:pt-20">
          <Link
            href={`/${lang}`}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="size-4" />
            {t.setup.back}
          </Link>
          <h1 className="text-5xl leading-[0.95] text-primary sm:text-6xl">
            {format(t.setup.title, { name: plugin.name })}
          </h1>
          <p className="text-muted-foreground">{t.setup.lead}</p>
          <section className={cardStyle}>
            <SetupForm
              fields={fields}
              t={t.setup}
              nothingOpened={t.add.nothingOpened}
              installLabel={t.add.install}
              downloadUrl={links(lang).download}
            />
          </section>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {[t.setup.replaces, t.setup.otherDevices].map((note) => (
              <li key={note} className="flex gap-2">
                <InfoIcon className="mt-0.5 size-4 shrink-0" />
                {note}
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter locale={lang} t={t} />
    </>
  )
}
