/** The website's button and badge looks, without its component library. */
const button =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0'

export const buttonStyles = {
  primary: `${button} bg-primary text-primary-foreground hover:bg-primary/90`,
  outline: `${button} border border-input bg-white/5 backdrop-blur-sm hover:bg-white/10`,
  ghost: `${button} hover:bg-accent`,
  sm: 'h-8 px-3 text-sm [&_svg]:size-4',
  xl: 'h-12 px-6 text-base [&_svg]:size-5'
}

export const badgeStyle =
  'inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-border bg-white/5 px-2.5 py-0.5 text-xs font-normal whitespace-nowrap [&>svg]:size-3'

export const cardStyle = 'rounded-xl border border-border bg-card p-6 shadow-sm backdrop-blur-md'

export const containerStyle = 'mx-auto w-full max-w-6xl px-5 sm:px-8'
