import Link from 'next/link'
import { getDictionary } from '../i18n'
import { buttonStyles } from '../components/home/styles'

/** Unknown pages. Not-found pages get no params, so this one is in English. */
export default function NotFound() {
  const t = getDictionary('en')

  return (
    <main className="grid min-h-dvh place-items-center px-5 text-center">
      <div>
        <h1 className="text-6xl text-primary">{t.notFound.title}</h1>
        <Link href="/" className={`${buttonStyles.primary} ${buttonStyles.xl} mt-8`}>
          {t.notFound.back}
        </Link>
      </div>
    </main>
  )
}
