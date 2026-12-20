import { Bangers, Roboto } from 'next/font/google'

export const roboto = Roboto({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto'
})

export const bangers = Bangers({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-bangers'
})
