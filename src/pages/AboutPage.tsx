
import { Seo } from '../components/seo/Seo'
import { About } from '../sections/About'

export function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description="Learn about Kaveesha Sathsarani, founder of Quantora Tech, a Data Engineer and AI Automation Developer focused on practical data and AI-driven solutions."
        path="/about"
      />
      <About />
    </>
  )
}
