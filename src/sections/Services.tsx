import { Workflow, BarChart3, Database, Bot, AppWindow } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ButtonLink } from '../components/ui/Button'
import { services } from '../data/services'

const icons = {
  pipeline: Workflow,
  analysis: BarChart3,
  warehouse: Database,
  automation: Bot,
  software: AppWindow,
}

export function Services() {
  return (
    <section id="services" className="section-pad bg-base-950/40">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Services"
          subtitle="Practical data, AI, and software services to help turn ideas into working solutions."
          align="center"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = icons[service.icon]
            return (
              <article key={service.title} className="surface rounded-2xl p-6 hover:border-brand-purple/30 transition-colors">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-purple/15 text-brand-purpleLight mb-5">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{service.description}</p>
              </article>
            )
          })}
        </div>

        <div className="mt-12 text-center surface rounded-2xl p-8 md:p-10">
          <h3 className="text-2xl font-display font-bold text-white">Have a project in mind?</h3>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Let's discuss how Quantora Tech can help with your data, AI, or software needs.
          </p>
          <ButtonLink href="#contact" className="mt-6">Let's Talk</ButtonLink>
        </div>
      </Container>
    </section>
  )
}
