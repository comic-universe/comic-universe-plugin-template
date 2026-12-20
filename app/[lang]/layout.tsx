import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { StarrySky } from '../components/sky'
import { bangers, roboto } from '../fonts'
import { format, getDictionary, isPageLocale, pageLocales } from '../i18n'
import { plugin } from '../lib/plugin'
import { site } from '../lib/site'
import '../globals.css'

export const dynamicParams = false

export function generateStaticParams() {
  return pageLocales.map((lang) => ({ lang }))
}

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isPageLocale(lang)) return {}
  return {
    title: format(getDictionary(lang).meta.title, { name: plugin.name }),
    description: site.description[lang] ?? site.description.en,
    icons: { icon: '/icon.svg' }
  }
}

export default async function LocaleLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params
  if (!isPageLocale(lang)) notFound()

  return (
    <html lang={lang} className={`${roboto.variable} ${bangers.variable}`}>
      <body>
        <StarrySky />
        {children}
      </body>
    </html>
  )
}
