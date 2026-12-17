import { Seo } from '../components/seo/Seo'
import { Contact } from '../sections/Contact'

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Get in touch with Kaveesha Sathsarani at Quantora Tech for data engineering, AI automation, or software development collaborations."
        path="/contact"
      />
      <Contact />
    </>
  )
}