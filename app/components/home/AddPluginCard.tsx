import { CheckIcon, SettingsIcon } from 'lucide-react'
import Link from 'next/link'
import type { Dictionary, Locale } from '../../i18n'
import { settings } from '../../lib/settings'
import { site } from '../../lib/site'
import { CopyAddress } from './CopyAddress'
import { links } from './links'
import { OpenInAppButton } from './OpenInAppButton'
import { buttonStyles, cardStyle } from './styles'

export function AddPluginCard({ locale, t }: { locale: Locale; t: Dictionary }) {
  if (site.builtIn) {
    return (
      <section className={cardStyle}>
        <h2 className="text-3xl text-primary">{t.builtIn.title}</h2>
        <p className="mt-3 text-muted-foreground">{t.builtIn.body}</p>
        <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-success-foreground">
          <CheckIcon className="size-4" />
          {t.builtIn.badge}
        </p>
      </section>
    )
  }

  if (settings.fields.length > 0) {
    return (
      <section className={cardStyle}>
        <h2 className="text-3xl text-primary">{t.add.title}</h2>
        <p className="mt-3 text-muted-foreground">{t.setup.startLead}</p>
        <Link
          href={`/${locale}/setup`}
          className={`${buttonStyles.primary} ${buttonStyles.xl} mt-5 w-full sm:w-auto`}
        >
          <SettingsIcon />
          {t.setup.start}
        </Link>
      </section>
    )
  }

  return (
    <section className={cardStyle}>
      <h2 className="text-3xl text-primary">{t.add.title}</h2>
      <p className="mt-3 text-muted-foreground">{t.add.lead}</p>
      <div className="mt-5">
        <OpenInAppButton
          label={t.add.button}
          nothingOpened={t.add.nothingOpened}
          installLabel={t.add.install}
          downloadUrl={links(locale).download}
        />
      </div>
      <h3 className="mt-8 text-sm font-medium">{t.add.byHand}</h3>
      <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
        {t.add.steps.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <div className="mt-4">
        <CopyAddress copyLabel={t.add.copy} copiedLabel={t.add.copied} />
      </div>
    </section>
  )
}
