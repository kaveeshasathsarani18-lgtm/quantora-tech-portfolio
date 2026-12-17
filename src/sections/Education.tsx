
import {
  GraduationCap,
  CalendarDays,
  BookOpen,
  Sparkles,
  Code2,
  Database,
  Brain,
} from 'lucide-react'
import { Container } from '../components/ui/Container'

const studyAreas = [
  {
    icon: Database,
    title: 'Data Management',
    description: 'Working with data, databases and data processing concepts.',
  },
  {
    icon: Brain,
    title: 'Data Science',
    description: 'Developing knowledge of analytics and data-driven methods.',
  },
  {
    icon: Code2,
    title: 'Programming',
    description: 'Building programming and software development skills.',
  },
]

export function Education() {
  return (
    <section className="relative isolate overflow-hidden page-section page-top">

      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-8 h-80 w-80 rounded-full bg-brand-violet/10 blur-[130px]" />
        <div className="absolute -right-40 top-48 h-96 w-96 rounded-full bg-purple-600/[0.07] blur-[140px]" />
      </div>

      <Container>
        <div className="mx-auto max-w-6xl">

          {/* Heading */}
          <div className="mb-8 md:mb-10">
            <div className="page-kicker">
              <GraduationCap size={15} />
              Education
            </div>

            <h1 className="page-title">
              Academic{' '}
              <span className="bg-brand-gradient bg-clip-text text-transparent">
                Background.
              </span>
            </h1>

            <p className="page-subtitle">
              Building a strong foundation in data science, analytics,
              programming and software development.
            </p>

            <div className="page-divider" />
          </div>

          {/* Main education content */}
          <div className="grid gap-8 lg:grid-cols-5 lg:items-start">

            {/* Degree card */}
            <div className="lg:col-span-3">
              <article className="group relative overflow-hidden rounded-2xl border border-brand-violet/20 bg-card/80 p-5 sm:p-6 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/35 hover:shadow-lg hover:shadow-brand-violet/10">

                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-violet/10 blur-[100px]" />

                <div className="relative">

                  <div className="mb-7 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-brand-violet">
                      <GraduationCap size={19} />
                      Current Education
                    </div>

                    <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-500">
                      In Progress
                    </span>
                  </div>

                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet transition-transform duration-300 group-hover:scale-110">
                    <GraduationCap size={32} />
                  </div>

                  <p className="mb-2 text-sm font-medium text-brand-violet">
                    Bachelor's Degree
                  </p>

                  <h2 className="text-2xl font-bold leading-tight tracking-tight text-ink">
                    BSc in Data Science
                  </h2>

                  <p className="mt-3 text-base sm:text-lg font-semibold text-ink-muted">
                    Sri Lanka Institute of Information Technology (SLIIT)
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-faint">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={16} className="text-brand-violet" />
                      Currently Studying
                    </span>
                  </div>

                  <div className="my-7 h-px bg-gradient-to-r from-brand-violet/40 via-brand-violet/10 to-transparent" />

                  <p className="text-[15px] leading-7 text-ink-muted">
                    Currently pursuing a degree in Data Science, developing
                    knowledge and practical skills in data analysis,
                    programming, statistical concepts and data-driven
                    problem-solving.
                  </p>

                  <div className="mt-7 rounded-2xl border border-line bg-page-muted/70 p-4">
                    <div className="flex items-start gap-3">
                      <Sparkles
                        size={18}
                        className="mt-0.5 shrink-0 text-brand-violet"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          Learning and Growing
                        </p>
                        <p className="mt-1 text-[15px] leading-7 text-ink-muted">
                          Applying academic knowledge through practical
                          projects and continuous technical development.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </article>
            </div>

            {/* Study areas */}
            <div className="space-y-4 lg:col-span-2">
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-violet">
                  Academic Focus
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">
                  What I&apos;m Learning
                </h2>
                <p className="mt-2 text-[15px] leading-7 text-ink-muted">
                  Areas connected to my academic and technical development.
                </p>
              </div>

              {studyAreas.map((area, index) => {
                const Icon = area.icon

                return (
                  <div
                    key={area.title}
                    className="group rounded-xl border border-line bg-card/75 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/35 hover:shadow-md hover:shadow-brand-violet/10"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet transition-all duration-300 group-hover:bg-brand-violet group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <h3 className="font-semibold text-ink">
                            {area.title}
                          </h3>
                          <span className="text-xs text-brand-violet/70">
                            0{index + 1}
                          </span>
                        </div>

                        <p className="text-[15px] leading-7 text-ink-muted">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}

              <div className="rounded-xl border border-brand-violet/20 bg-brand-violet/[0.07] p-4">
                <div className="flex items-center gap-2 text-brand-violet">
                  <BookOpen size={18} />
                  <p className="text-sm font-semibold">
                    Beyond the Classroom
                  </p>
                </div>

                <p className="mt-2 text-[15px] leading-7 text-ink-muted">
                  Exploring real-world applications through personal
                  projects, experimentation and continuous learning.
                </p>
              </div>
            </div>

          </div>
        </div>
      </Container>
    </section>
  )
}
