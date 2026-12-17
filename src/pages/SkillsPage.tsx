import { Seo } from '../components/seo/Seo'
import { Skills } from '../sections/Skills'

export function SkillsPage() {
  return (
    <>
      <Seo
        title="Skills"
        description="Technical skills of Kaveesha Sathsarani across data engineering, AI automation, databases, and software development."
        path="/skills"
      />
      <Skills />
    </>
  )
}