import {
  AddPluginCard,
  EndpointsCard,
  PluginHero,
  SiteFooter,
  SiteHeader,
  WhatItDoesCard
} from '../components/home'
import { containerStyle } from '../components/home/styles'
import { getDictionary, isPageLocale } from '../i18n'
import { notFound } from 'next/navigation'

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isPageLocale(lang)) notFound()
  const t = getDictionary(lang)

  return (
    <>
      <SiteHeader locale={lang} t={t} />
      <main className={`${containerStyle} space-y-6`}>
        <PluginHero locale={lang} t={t} />
        <div className="grid gap-6 pt-6 lg:grid-cols-2">
          <AddPluginCard locale={lang} t={t} />
          <WhatItDoesCard locale={lang} t={t} />
        </div>
        <EndpointsCard t={t} />
      </main>
      <SiteFooter locale={lang} t={t} />
    </>
  )
}
