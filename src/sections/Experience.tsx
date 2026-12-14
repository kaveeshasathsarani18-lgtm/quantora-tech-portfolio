import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { experiences, education } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-base-950/40">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="My professional journey and hands-on industry experience."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            {experiences.map((exp) => (
              <article key={exp.company} className="surface rounded-2xl p-6 md:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-1 bg-brand-gradient" />
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-brand-purpleLight text-sm font-medium mb-2">
                      <Briefcase size={16} />
                      {exp.type}
                    </div>
                    <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                    <p className="text-slate-300 mt-1">{exp.company}</p>
                  </div>
                  <div className="text-sm text-slate-400 space-y-1">
                    <p className="inline-flex items-center gap-2">
                      <Calendar size={14} /> {exp.period}
                    </p>
                    <p className="inline-flex items-center gap-2">
                      <MapPin size={14} /> {exp.location}
                    </p>
                  </div>
                </div>
                <p className="text-slate-400 leading-relaxed mb-5">{exp.summary}</p>
                <ul className="space-y-3">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-blue shrink-0" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="lg:col-span-2">
            <article className="surface rounded-2xl p-6 md:p-8 h-full">
              <div className="inline-flex items-center gap-2 text-brand-purpleLight text-sm font-medium mb-3">
                <GraduationCap size={16} />
                Education
              </div>
              <h3 className="text-xl font-semibold text-white">{education.program}</h3>
              <p className="text-slate-300 mt-1">{education.institution}</p>
              <p className="text-sm text-slate-400 mt-2 inline-flex items-center gap-2">
                <Calendar size={14} /> {education.period}
              </p>
              <p className="text-slate-400 leading-relaxed mt-5">{education.note}</p>
              <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/5">
                <p className="text-xs text-slate-500 leading-relaxed">
                  Professional experience and broader technical knowledge are shown separately to keep this portfolio accurate and transparent.
                </p>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  )
}
