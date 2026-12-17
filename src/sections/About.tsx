
import {
  Brain,
  Database,
  Code2,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Globe2,
  Sparkles,
  Lightbulb,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Container } from '../components/ui/Container'
import { siteConfig } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

const personalDetails = [
  { icon: UserRound, label: 'Name', value: siteConfig.name },
  { icon: BriefcaseBusiness, label: 'Current Role', value: 'Data Engineer' },
  { icon: GraduationCap, label: 'Education', value: 'BSc in Data Science – SLIIT' },
  { icon: Globe2, label: 'Availability', value: 'Remote / Freelance' },
]

const focusAreas = [
  {
    icon: Database,
    title: 'Data Engineering',
    description: 'Developing data workflows, pipelines and structured data systems.',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Exploring machine learning, AI automation and intelligent applications.',
  },
  {
    icon: Code2,
    title: 'Software Development',
    description: 'Building practical applications and useful digital products.',
  },
]

export function About() {
  const reduce = useReducedMotion()

  const reveal = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.55, delay, ease: 'easeOut' as const },
        }

  return (
    <section className="relative isolate overflow-hidden page-section page-top">
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-6 h-[360px] w-[360px] rounded-full bg-brand-violet/10 blur-[130px]" />
        <div className="absolute -right-40 top-52 h-[420px] w-[420px] rounded-full bg-purple-600/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-brand-violet/[0.06] blur-[120px]" />
      </div>

      <Container>
        <div className="mx-auto max-w-6xl">

          {/* Page heading */}
          <motion.div {...reveal()} className="relative mb-8">
            <div className="page-kicker">
              <Sparkles size={14} />
              A Little About Me
            </div>

            <h1 className="page-title">
              Turning Ideas Into{' '}
              <span className="bg-brand-gradient bg-clip-text text-transparent">
                Possibilities.
              </span>
            </h1>

            <p className="page-subtitle mt-3 max-w-2xl text-sm leading-6 sm:text-[15px]">
              I'm passionate about data, artificial intelligence and building
              meaningful digital solutions through technology.
            </p>

            <div className="page-divider mt-6" />

            
          </motion.div>

          {/* Wide About Me box */}
          <motion.div
            {...reveal(0.1)}
            className="group relative mb-6 overflow-hidden rounded-2xl border border-brand-violet/20 bg-card/75 p-5 shadow-soft backdrop-blur-xl transition-all duration-300 hover:border-brand-violet/40 hover:shadow-xl hover:shadow-brand-violet/[0.07] sm:p-7"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-violet/10 blur-[100px]" />

            <div className="relative">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet">
                  <Lightbulb size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink">About Me</h2>
                  <p className="text-xs text-ink-faint">
                    Learning · Building · Growing
                  </p>
                </div>
              </div>

              <div className="relative w-full space-y-4 text-sm leading-7 text-ink-muted sm:text-[14px]">
  <p>
    I'm{' '}
    <span className="font-semibold text-ink">
      {siteConfig.name}
    </span>
    , a Data Science undergraduate at{' '}
    <span className="font-semibold text-brand-violet">SLIIT</span>{' '}
    and the founder of{' '}
    <span className="font-semibold text-brand-violet">
      Quantora Tech
    </span>
    . I also work as a Data Engineer at Sherpa Spatial, where I have gained
    around one year of professional experience working with spatial and
    geospatial data.
  </p>

  <p>
    Outside my professional role, I explore and develop my skills in
    programming, SQL, data engineering, machine learning, AI automation
    and software development through practical projects and experimentation.
    My goal is to turn ideas into useful digital solutions, continue
    learning new technologies and build products that solve real-world
    problems.
  </p>
</div>
              </div>
            
          </motion.div>

         
{/* Personal Overview and Areas I Explore */}
<div className="mt-10 space-y-10">

  {/* Personal Overview */}
  <motion.section {...reveal(0.15)}>
    <div className="mb-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-violet">
        A Quick Introduction
      </p>
      <h2 className="mt-2 text-xl font-bold text-ink">
        Personal Overview
      </h2>
    </div>

    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {personalDetails.map((detail) => {
        const Icon = detail.icon

        return (
          <div
            key={detail.label}
            className="group flex items-center gap-3 border-b border-line py-4 transition-all duration-300 hover:border-brand-violet/50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet transition-all duration-300 group-hover:bg-brand-violet group-hover:text-white">
              <Icon size={18} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-ink-faint">{detail.label}</p>
              <p className="mt-1 break-words text-sm font-semibold text-ink">
                {detail.value}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  </motion.section>

  {/* Areas I Explore */}
  <motion.section {...reveal(0.25)}>
    <div className="mb-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-violet">
        What I Focus On
      </p>
      <h2 className="mt-2 text-xl font-bold text-ink">
        Areas I Explore
      </h2>
      <p className="mt-2 text-sm leading-6 text-ink-muted">
        Technologies and disciplines I continue exploring through learning and practical projects.
      </p>
    </div>

    <div className="grid gap-4 md:grid-cols-3">
      {focusAreas.map((area, index) => {
        const Icon = area.icon

        return (
          <div
            key={area.title}
            className="group rounded-xl border border-line bg-card/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/40 hover:bg-brand-violet/[0.05]"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet transition-all duration-300 group-hover:bg-brand-violet group-hover:text-white">
                <Icon size={20} />
              </div>

              <span className="text-xs font-medium text-brand-violet/70">
                0{index + 1}
              </span>
            </div>

            <h3 className="text-base font-semibold text-ink">
              {area.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-ink-muted">
              {area.description}
            </p>
          </div>
        )
      })}
    </div>
  </motion.section>

</div>
    </div>
      </Container>
    </section>
  )
}
