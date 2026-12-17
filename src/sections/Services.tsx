import { Workflow, BarChart3, Database, Bot, AppWindow, Globe, Code2 } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ButtonLink } from '../components/ui/Button'
import { services } from '../data/services'

const icons = {
  pipeline: Workflow,
  analysis: BarChart3,
  warehouse: Database,
  automation: Bot,
  software: Code2,
  web: Globe,
  mobile: AppWindow,
}

export function Services() {
  return (
    <section className="relative isolate overflow-hidden page-section page-top">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-brand-violet/10 blur-[120px]" />
        <div className="absolute right-0 top-44 h-80 w-80 rounded-full bg-purple-600/[0.06] blur-[130px]" />
      </div>
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Services"
          subtitle="Practical data, AI, and software services offered to help turn ideas into working solutions."
          align="center"
          as="h1"
          variant="page"
        />

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {services.map((service) => {
            const Icon = icons[service.icon]
            return (
              <article
                key={service.title}
                className="group rounded-xl border border-line bg-card/75 p-5 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/35 hover:shadow-lg hover:shadow-brand-violet/10"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-violet/10 border border-brand-violet/20 text-brand-violet mb-5 transition-all duration-300 group-hover:bg-brand-violet group-hover:text-white">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-ink">{service.title}</h3>
                <p className="mt-3 text-[15px] text-ink-muted leading-7">{service.description}</p>
              </article>
            )
          })}
        </div>

        <div className="mt-10 mx-auto max-w-3xl text-center rounded-xl border border-brand-violet/20 bg-card/70 p-6 sm:p-8 shadow-soft backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-violet mb-3">Let's work together</p>
          <h3 className="text-2xl sm:text-[1.75rem] font-display font-bold tracking-tight text-ink">Have a project in mind?</h3>
          <p className="mt-3 text-[15px] leading-7 text-ink-muted max-w-xl mx-auto">
            Let's discuss how Quantora Tech can help with your data, AI, or software needs.
          </p>
          <ButtonLink href="/contact" className="mt-6">Let's Talk</ButtonLink>
        </div>
      </Container>
    </section>
  )
}