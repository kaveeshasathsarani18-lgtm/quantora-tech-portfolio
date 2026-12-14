import { ArrowRight, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { Container } from '../components/ui/Container'
import { ButtonLink } from '../components/ui/Button'
import { SocialLinks } from '../components/shared/SocialLinks'
import { siteConfig } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay = 0) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } }

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-brand-purple/20 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-brand-blue/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <Container className="relative grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {siteConfig.availability}
          </motion.p>

          <motion.p {...fade(0.05)} className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-purpleLight mb-4">
            {siteConfig.brand}
          </motion.p>

          <motion.h1 {...fade(0.1)} className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            Engineering Intelligence.
            <span className="block gradient-text">Building Possibilities.</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-lg text-slate-400 leading-relaxed">
            I'm <span className="text-slate-200 font-medium">{siteConfig.name}</span>, a {siteConfig.title}. {siteConfig.description}
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="#projects">
              View Projects <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Get in Touch
            </ButtonLink>
          </motion.div>

          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center gap-6">
            <SocialLinks links={siteConfig.socials} />
            <span className="inline-flex items-center gap-2 text-sm text-slate-400">
              <MapPin size={16} className="text-brand-purpleLight" />
              {siteConfig.location}
            </span>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="relative hidden lg:block">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-1 rounded-3xl bg-brand-gradient opacity-20 blur-2xl" />
            <div className="relative surface rounded-3xl p-8 shadow-glow">
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/70" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/70" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
                </div>
                <span className="text-xs text-slate-500 font-mono">quantora.profile</span>
              </div>
              <div className="space-y-4 font-mono text-sm">
                <p><span className="text-brand-purpleLight">const</span> <span className="text-white">founder</span> <span className="text-slate-500">=</span> {'{'}</p>
                <p className="pl-4"><span className="text-slate-400">name:</span> <span className="text-emerald-300">"{siteConfig.name}"</span>,</p>
                <p className="pl-4"><span className="text-slate-400">role:</span> <span className="text-emerald-300">"Data Engineer"</span>,</p>
                <p className="pl-4"><span className="text-slate-400">focus:</span> <span className="text-emerald-300">["Data", "AI", "Software"]</span>,</p>
                <p className="pl-4"><span className="text-slate-400">mission:</span> <span className="text-emerald-300">"Build possibilities"</span></p>
                <p>{'}'}</p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { label: 'Focus', value: 'Data & AI' },
                  { label: 'Experience', value: '1+ Year' },
                  { label: 'Mindset', value: 'Builder' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-white/5 border border-white/5 p-3 text-center">
                    <p className="text-sm font-semibold text-white">{stat.value}</p>
                    <p className="text-[11px] text-slate-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
