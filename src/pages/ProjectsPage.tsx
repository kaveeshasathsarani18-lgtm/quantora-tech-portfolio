import { Seo } from '../components/seo/Seo'
import { Projects } from '../sections/Projects'

export function ProjectsPage() {
  return (
    <>
      <Seo
        title="Projects"
        description="Projects by Kaveesha Sathsarani, including DocuMind AI, an AI-powered invoice processing application in development."
        path="/projects"
      />
      <Projects />
    </>
  )
}