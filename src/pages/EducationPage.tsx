
import { Seo } from '../components/seo/Seo'
import { Education } from '../sections/Education'

export function EducationPage() {
  return (
    <>
      <Seo
        title="Education"
        description="Kaveesha Sathsarani is currently pursuing a BSc in Data Science at SLIIT."
        path="/education"
      />
      <Education />
    </>
  )
}
