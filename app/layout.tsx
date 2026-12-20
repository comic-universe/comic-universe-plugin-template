import type { Metadata } from 'next'
import { Bangers, Roboto } from 'next/font/google'
import { StarrySky } from './components/sky'
import { plugin } from './lib/plugin'
import { site } from './lib/site'
import './globals.css'

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto'
})

const bangers = Bangers({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bangers'
})

export const metadata: Metadata = {
  title: `${plugin.name} · Comic Universe plugin`,
  description: site.description,
  icons: { icon: '/icon.svg' }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${roboto.variable} ${bangers.variable}`}>
      <body>
        <StarrySky />
        {children}
      </body>
    </html>
  )
}
