import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { experiences } from '../data/experience'

export function Experience() {
  return (
    <section className="relative isolate overflow-hidden page-section page-top">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-brand-violet/10 blur-[120px]" />
        <div className="absolute right-0 top-56 h-80 w-80 rounded-full bg-purple-600/[0.06] blur-[130px]" />
      </div>
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="My professional journey and hands-on industry experience."
          as="h1"
          variant="page"
        />

        <div className="max-w-4xl space-y-5">
          {experiences.map((exp) => (
            <article
              key={exp.company}
              className="group relative overflow-hidden rounded-xl border border-line bg-card/75 p-5 sm:p-6 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/35 hover:shadow-lg hover:shadow-brand-violet/10"
            >
              <div className="absolute top-0 left-0 h-full w-1 bg-brand-gradient" />
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4 pl-2">
                <div>
                  <div className="inline-flex items-center gap-2 text-brand-violet text-sm font-medium mb-2">
                    <Briefcase size={16} />
                    {exp.type}
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{exp.role}</h3>
                  <p className="text-[15px] text-ink-muted mt-1">{exp.company}</p>
                </div>
                <div className="text-sm text-ink-faint space-y-1.5">
                  <p className="inline-flex items-center gap-2">
                    <Calendar size={14} className="text-brand-violet" /> {exp.period}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={14} className="text-brand-violet" /> {exp.location}
                  </p>
                </div>
              </div>
              <p className="text-[15px] text-ink-muted leading-7 mb-5 pl-2">{exp.summary}</p>
              <ul className="space-y-3 pl-2">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-[15px] text-ink-muted">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-violet shrink-0" />
                    <span className="leading-7">{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

