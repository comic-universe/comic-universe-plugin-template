import Link from 'next/link'
import { ChevronDownIcon, GlobeIcon } from 'lucide-react'
import { localeNames, pageLocales } from '../../i18n'
import type { Locale } from '../../i18n'
import { buttonStyles } from './styles'

/** The page's other languages; hidden when the plugin has only one. */
export function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  if (pageLocales.length < 2) return null

  return (
    <details className="group relative">
      <summary
        aria-label={label}
        className={`${buttonStyles.ghost} ${buttonStyles.sm} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
      >
        <GlobeIcon />
        <span className="uppercase">{locale}</span>
        <ChevronDownIcon className="transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute right-0 z-50 mt-2 min-w-40 rounded-lg border border-border bg-[#1b1640] p-1 shadow-xl">
        {pageLocales.map((option) => (
          <li key={option}>
            <Link
              href={`/${option}`}
              lang={option}
              hrefLang={option}
              aria-current={option === locale ? 'page' : undefined}
              className="block rounded-md px-3 py-1.5 text-sm hover:bg-accent aria-[current=page]:text-primary"
            >
              {localeNames[option]}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  )
}
