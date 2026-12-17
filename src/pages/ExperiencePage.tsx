import { Seo } from '../components/seo/Seo'
import { Experience } from '../sections/Experience'

export function ExperiencePage() {
  return (
    <>
      <Seo
        title="Experience"
        description="Professional experience of Kaveesha Sathsarani, including Data Engineer work at Sherpa Spatial."
        path="/experience"
      />
      <Experience />
    </>
  )
}