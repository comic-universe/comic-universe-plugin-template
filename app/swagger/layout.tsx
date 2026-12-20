import type { Metadata } from 'next'
import { bangers, roboto } from '../fonts'
import { plugin } from '../lib/plugin'
import '../globals.css'

export const metadata: Metadata = {
  title: `${plugin.name} · API`,
  icons: { icon: '/icon.svg' }
}

/** The API reference has its own root layout: the home pages' is per language. */
export default function SwaggerLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${roboto.variable} ${bangers.variable}`}>
      <body className="api-docs">{children}</body>
    </html>
  )
}
