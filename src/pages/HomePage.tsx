import { Seo } from '../components/seo/Seo'
import { Hero } from '../sections/Hero'
import { HomeHighlights } from '../sections/HomeHighlights'
import { siteConfig } from '../data/site'

export function HomePage() {
  return (
    <>
      <Seo
        title={`${siteConfig.brand} | ${siteConfig.name} - Data Engineer & AI Automation Developer`}
        description="Quantora Tech is the portfolio of Kaveesha Sathsarani, a Data Engineer and AI Automation Developer building practical data, AI automation, and software solutions."
        path="/"
      />
      <Hero />
      <HomeHighlights />
    </>
  )
}
