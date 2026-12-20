import { CheckIcon } from 'lucide-react'
import { site } from '../../lib/site'
import { CopyAddress } from './CopyAddress'
import { OpenInAppButton } from './OpenInAppButton'
import { cardStyle } from './styles'

const steps = [
  'In Comic Universe, open the menu and choose Plugins.',
  'Paste the address and press Add.',
  'The app shows what this plugin is. Check it, then add it.'
]

export function AddPluginCard() {
  if (site.builtIn) {
    return (
      <section className={cardStyle}>
        <h2 className="text-3xl text-primary">Already in the app</h2>
        <p className="mt-3 text-muted-foreground">
          This plugin comes with Comic Universe, so there’s nothing to add. It’s on as soon as you
          sign in, on every device.
        </p>
        <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-success-foreground">
          <CheckIcon className="size-4" />
          Built in
        </p>
      </section>
    )
  }

  return (
    <section className={cardStyle}>
      <h2 className="text-3xl text-primary">Add it to the app</h2>
      <p className="mt-3 text-muted-foreground">
        With Comic Universe installed, this button opens it and asks you to confirm.
      </p>
      <div className="mt-5">
        <OpenInAppButton />
      </div>
      <h3 className="mt-8 text-sm font-medium">Or add it by hand</h3>
      <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <div className="mt-4">
        <CopyAddress />
      </div>
    </section>
  )
}
