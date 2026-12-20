import {
  AddPluginCard,
  EndpointsCard,
  PluginHero,
  SiteFooter,
  SiteHeader,
  WhatItDoesCard
} from './components/home'
import { containerStyle } from './components/home/styles'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className={`${containerStyle} space-y-6`}>
        <PluginHero />
        <div className="grid gap-6 pt-6 lg:grid-cols-2">
          <AddPluginCard />
          <WhatItDoesCard />
        </div>
        <EndpointsCard />
      </main>
      <SiteFooter />
    </>
  )
}
