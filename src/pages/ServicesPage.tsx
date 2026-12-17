import { Seo } from '../components/seo/Seo'
import { Services } from '../sections/Services'

export function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        description="Services offered by Quantora Tech: data engineering, data analysis, AI automation, web development, and mobile app development."
        path="/services"
      />
      <Services />
    </>
  )
}