import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section className="relative isolate overflow-hidden page-section page-top">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-8 h-72 w-72 rounded-full bg-brand-violet/10 blur-[120px]" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-purple-600/[0.06] blur-[130px]" />
      </div>
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
          subtitle="Technologies and areas I work with to build data and AI-driven solutions."
          as="h1"
          variant="page"
        />

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="group rounded-xl border border-line bg-card/75 p-5 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/35 hover:shadow-lg hover:shadow-brand-violet/10"
            >
              <h3 className="text-lg font-semibold text-ink mb-4 flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-brand-violet" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md border border-line bg-page-muted/80 px-3 py-1.5 text-[13px] font-medium text-ink-muted transition-colors duration-200 group-hover:border-brand-violet/15"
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

