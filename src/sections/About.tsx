import { Brain, Database, Code2 } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { siteConfig } from '../data/site'

const focusAreas = [
  {
    icon: Database,
    title: 'Data Engineering',
    description: 'Designing reliable data workflows, pipelines, and structured data systems.',
  },
  {
    icon: Brain,
    title: 'AI Automation',
    description: 'Building AI-powered tools that automate repetitive and document-heavy processes.',
  },
  {
    icon: Code2,
    title: 'Software Development',
    description: 'Developing practical applications that turn ideas into usable products.',
  },
]

export function About() {
  return (
    <section id="about" className="section-pad bg-base-950/40">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="About Me"
          subtitle="A practical builder focused on data, AI, and meaningful software."
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3 space-y-5 text-slate-300 leading-relaxed">
            <p>
              I'm <span className="text-white font-medium">{siteConfig.name}</span>, a Data Science undergraduate and the founder of <span className="text-white font-medium">Quantora Tech</span>. I work as a Data Engineer with around one year of professional experience at Sherpa Spatial, where my role involves working with spatial and geospatial data.
            </p>
            <p>
              Alongside my professional role, I have been building knowledge and hands-on experience in SQL, data mining, data warehousing, data pipelines, data analysis, and software development. I enjoy turning complex data problems into practical, reliable solutions.
            </p>
            <p>
              Through Quantora Tech, my goal is to create intelligent solutions across data engineering, AI automation, and software development — helping ideas become real, useful products.
            </p>

            <div className="pt-4 grid sm:grid-cols-2 gap-4 text-sm">
              <div className="surface rounded-xl p-4">
                <p className="text-slate-500 mb-1">Name</p>
                <p className="text-white font-medium">{siteConfig.name}</p>
              </div>
              <div className="surface rounded-xl p-4">
                <p className="text-slate-500 mb-1">Role</p>
                <p className="text-white font-medium">{siteConfig.title}</p>
              </div>
              <div className="surface rounded-xl p-4">
                <p className="text-slate-500 mb-1">Education</p>
                <p className="text-white font-medium">Data Science Undergraduate</p>
              </div>
              <div className="surface rounded-xl p-4">
                <p className="text-slate-500 mb-1">Availability</p>
                <p className="text-white font-medium">Remote / Freelance</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {focusAreas.map((area) => {
              const Icon = area.icon
              return (
                <div key={area.title} className="surface rounded-2xl p-5 hover:border-brand-purple/30 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-purple/15 text-brand-purpleLight">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{area.title}</h3>
                      <p className="mt-1 text-sm text-slate-400 leading-relaxed">{area.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
