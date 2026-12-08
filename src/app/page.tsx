import { Header, MobileStickyCTA } from '@/components/client-controls'
import { InteractiveDemo } from '@/components/interactive-demo'
import {
  BonusShowcase, FAQ, FinalCTA, Footer, Hero, Opportunity, Pricing, StrategiesBentoGrid, ThreePillars,
} from '@/components/landing'
import { SiteEffects } from '@/components/site-effects'
import { isLaunchReady, site } from '@/lib/site'

export default function Home() {
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: site.name,
    description: site.description,
    category: 'Guia digital em PDF',
    brand: { '@type': 'Brand', name: site.name },
    ...(isLaunchReady && {
      image: `${site.origin}/opengraph-image`,
      offers: {
        '@type': 'Offer',
        price: site.price.toFixed(2),
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
        url: site.checkout,
      },
    }),
  }

  return (
    <>
      <a className="skip-link" href="#inicio">Ir para o conteúdo</a>
      <Header />
      <main>
        <Hero />
        <Opportunity />
        <ThreePillars />
        <InteractiveDemo />
        <StrategiesBentoGrid />
        <Pricing />
        <BonusShowcase />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
      <SiteEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, '\\u003c') }} />
    </>
  )
}
