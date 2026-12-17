
import { Database, Brain, Code2, ArrowRight, BookOpen } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useReducedMotion } from '../hooks/useReducedMotion'

const statistics = [
  { value: 4, suffix: '+', label: 'Years Learning & Building' },
  { value: 10, suffix: '+', label: 'Academic & Personal Projects' },
  { value: 3, suffix: '', label: 'Professional Focus Areas' },
]

const technologies = [
  'Python',
  'SQL',
  'PostgreSQL',
  'React',
  'TypeScript',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'PyTorch',
  'Git',
]

const highlights = [
  {
    icon: Database,
    title: 'Data Engineering',
    text: 'Building practical data pipelines, processing workflows and structured data systems.',
    number: '01',
  },
  {
    icon: Brain,
    title: 'AI Automation',
    text: 'Developing intelligent applications and automation solutions that simplify complex tasks.',
    number: '02',
  },
  {
    icon: Code2,
    title: 'Software Development',
    text: 'Turning ideas into useful digital products through modern application development.',
    number: '03',
  },
]

function CountUp({
  value,
  suffix,
}: {
  value: number
  suffix: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.7 })
  const reduce = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    if (reduce) {
      setCount(value)
      return
    }

    let current = 0
    const duration = 1200
    const stepTime = 30
    const increment = value / (duration / stepTime)

    const timer = window.setInterval(() => {
      current = Math.min(current + increment, value)
      setCount(Math.floor(current))

      if (current >= value) {
        window.clearInterval(timer)
      }
    }, stepTime)

    return () => window.clearInterval(timer)
  }, [isInView, reduce, value])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

export function HomeHighlights() {
  const reduce = useReducedMotion()
  const tickerItems = [...technologies, ...technologies]

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">

      {/* Background lighting */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-brand-violet/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-brand-violet/10 blur-[120px]" />

      <Container>

        {/* Statistics */}
        <div className="relative mb-20 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statistics.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group rounded-2xl border border-brand-violet/20 bg-card/70 p-7 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/50 hover:shadow-[0_15px_40px_rgba(137,86,184,0.10)]"
            >
              <p className="font-display text-4xl font-extrabold text-brand-violet sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>

              <p className="mt-3 text-sm font-medium text-ink-muted">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Technology ticker */}
        <div className="relative mb-24 overflow-hidden rounded-2xl border border-brand-violet/20 bg-card/60 py-6 backdrop-blur-sm">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.22em] text-ink-faint">
            Technologies & Tools
          </p>

          <div className="relative overflow-hidden">
            <motion.div
              className="flex w-max items-center gap-4"
              animate={reduce ? undefined : { x: ['0%', '-50%'] }}
              transition={
                reduce
                  ? undefined
                  : {
                      duration: 35,
                      ease: 'linear' as const,
                      repeat: Infinity,
                    }
              }
            >
              {tickerItems.map((technology, index) => (
                <div
                  key={`${technology}-${index}`}
                  className="flex items-center gap-3 whitespace-nowrap rounded-xl border border-brand-violet/15 bg-page-muted/70 px-5 py-3 text-sm font-medium text-ink-muted transition-all duration-200 hover:border-brand-violet/50 hover:text-brand-violet"
                >
                  <span className="h-2 w-2 rounded-full bg-brand-violet" />
                  {technology}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Focus areas */}
        <div className="mb-24">
          <SectionHeading
            eyebrow="What I Do"
            title="Building practical digital solutions"
            subtitle="Combining data engineering, AI automation and software development to solve real-world problems."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon

              return (
                <motion.div
                  key={highlight.title}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={reduce ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group relative overflow-hidden rounded-2xl border border-brand-violet/15 bg-card/70 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-brand-violet/40 hover:shadow-[0_15px_40px_rgba(137,86,184,0.10)]"
                >
                  <span className="absolute right-6 top-5 font-display text-4xl font-bold text-brand-violet/10">
                    {highlight.number}
                  </span>

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet transition-all duration-300 group-hover:bg-brand-violet group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <h3 className="font-display text-xl font-semibold text-ink">
                    {highlight.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-ink-muted">
                    {highlight.text}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Blog preview */}
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-violet/20 bg-card/70 p-7 backdrop-blur-sm sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-violet/15 blur-[100px]" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

            <div className="max-w-2xl">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet">
                <BookOpen size={23} />
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-violet">
                Ideas & Insights
              </p>

              <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                Sharing knowledge.
                <span className="block gradient-text">
                  Exploring possibilities.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-ink-muted sm:text-base">
                Explore articles, technical insights, project experiences
                and lessons learned across data engineering, AI automation
                and software development.
              </p>
            </div>

            <Link
              to="/blog"
              className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-brand-gradient px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-violet/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Explore the Blog
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>

      </Container>
    </section>
  )
}
