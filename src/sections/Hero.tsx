
import { useEffect, useState } from 'react'
import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { ButtonLink } from '../components/ui/Button'
import { siteConfig } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Hero() {
  const reduce = useReducedMotion()
  const [typedName, setTypedName] = useState(
    reduce ? siteConfig.name : ''
  )

  // Typing animation
  useEffect(() => {
    if (reduce) {
      setTypedName(siteConfig.name)
      return
    }

    setTypedName('')

    let currentIndex = 0
    let typingInterval: number | undefined

    const startTimeout = window.setTimeout(() => {
      typingInterval = window.setInterval(() => {
        currentIndex += 1
        setTypedName(siteConfig.name.slice(0, currentIndex))

        if (currentIndex >= siteConfig.name.length) {
          if (typingInterval !== undefined) {
            window.clearInterval(typingInterval)
          }
        }
      }, 65)
    }, 500)

    return () => {
      window.clearTimeout(startTimeout)

      if (typingInterval !== undefined) {
        window.clearInterval(typingInterval)
      }
    }
  }, [reduce])

  const fade = (delay = 0) =>
    reduce
      ? {
          initial: false,
          animate: { opacity: 1, y: 0 },
        }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: 'easeOut' as const,
          },
        }

  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-4 pb-12 pt-28 sm:px-6 lg:px-8">

      {/* Outer page background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#38234c]/25 blur-[150px]" />
        <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#252044]/25 blur-[160px]" />
        <div className="absolute bottom-0 left-1/3 h-[350px] w-[450px] rounded-full bg-brand-violet/[0.06] blur-[140px]" />
      </div>

      {/* Single centred hero container */}
      <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[1.8rem] border border-white/[0.10] bg-[#17141e]/95 shadow-[0_25px_80px_rgba(0,0,0,0.4)]">

        {/* Subtle lighting inside the panel */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand-violet/[0.09] blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#493064]/15 blur-[120px]" />

        <div className="relative grid items-center gap-7 p-5 sm:p-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-9 lg:p-8 xl:p-9">

          {/* Profile photo placeholder */}
          <motion.div
            {...fade(0.1)}
            className="relative mx-auto w-full max-w-[290px]"
          >
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[1.4rem] border border-white/10 bg-gradient-to-br from-[#292036] via-[#1b1723] to-[#100f15]">

              <div className="relative z-10 text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-brand-violet/40 bg-brand-violet/15 text-2xl font-bold text-white">
                  KS
                </div>

                <p className="font-display text-lg font-bold text-white">
                  {siteConfig.name}
                </p>

                <p className="mt-2 text-sm text-white/50">
                  Profile photograph
                </p>
              </div>

              <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-brand-violet/15 blur-3xl" />
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-3 -right-2 flex items-center gap-2 rounded-xl border border-white/10 bg-[#211b2b] px-3 py-2.5 shadow-xl sm:-right-4">
              <Sparkles size={15} className="text-brand-violet" />
              <span className="text-xs font-medium text-white/80">
                Building Digital Solutions
              </span>
            </div>
          </motion.div>

          {/* Introduction */}
          <div className="relative py-3 lg:py-4">

            {/* Typing introduction */}
            <motion.p
              {...fade(0)}
              className="mb-4 flex min-h-6 items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-violet sm:text-sm"
              aria-label={`Hello, I'm ${siteConfig.name}`}
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-brand-violet" />

              <span>
                Hello, I'm {typedName}
              </span>

              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="ml-0.5 inline-block h-4 w-[2px] bg-brand-violet"
                />
              )}
            </motion.p>

            <motion.h1
              {...fade(0.1)}
              className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl xl:text-[3rem]"
            >
              Engineering Intelligence.
              <span className="mt-2 block gradient-text">
                Building Possibilities.
              </span>
            </motion.h1>

            <motion.p
              {...fade(0.2)}
              className="mt-4 text-sm font-semibold text-brand-violet sm:text-base"
            >
              Data Engineer | AI Automation Developer
            </motion.p>

            <motion.p
              {...fade(0.3)}
              className="mt-4 max-w-lg text-sm leading-7 text-ink-muted sm:text-base"
            >
              I build practical data solutions, intelligent automation
              systems and software applications that turn complex
              problems into useful digital products.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              {...fade(0.5)}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <ButtonLink href="/projects">
                Explore Projects
                <ArrowRight size={16} />
              </ButtonLink>

              <ButtonLink href="/contact" variant="secondary">
                Contact Me
              </ButtonLink>
            </motion.div>

            {/* Location */}
            <motion.div
              {...fade(0.6)}
              className="mt-5 flex items-center gap-2 text-sm text-ink-faint"
            >
              <MapPin size={16} className="text-brand-violet" />
              {siteConfig.location}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
