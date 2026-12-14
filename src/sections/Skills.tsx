import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="section-pad">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
          subtitle="Technologies and areas I work with to build data and AI-driven solutions."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="surface rounded-2xl p-6 hover:border-brand-purple/25 transition-colors">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-purple" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
