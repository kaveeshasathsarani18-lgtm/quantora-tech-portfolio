
import { ExternalLink, FolderGit2, Sparkles, ArrowRight } from 'lucide-react'
import { GitHubIcon } from '../components/shared/BrandIcons'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { projects } from '../data/projects'
import { cn } from '../lib/utils'
import { Link } from 'react-router-dom'

const statusStyles: Record<string, string> = {
  'In Development': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Concept: 'bg-slate-500/10 text-ink-muted border-line',
}

export function Projects() {
  return (
    <section className="relative isolate overflow-hidden page-section page-top">
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-brand-violet/10 blur-[120px]" />
        <div className="absolute right-0 top-44 h-80 w-80 rounded-full bg-purple-600/[0.07] blur-[130px]" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-violet/[0.04] blur-[120px]" />
      </div>

      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          subtitle="Selected work and projects I'm building with a focus on real-world impact."
          as="h1"
          variant="page"
        />

        {/* Project cards */}
        <div className="grid max-w-5xl grid-cols-1 items-stretch gap-6 md:grid-cols-2">

          {projects.map((project) => (
            <article
              key={project.name}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card/75 p-6 shadow-soft backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-violet/40 hover:shadow-xl hover:shadow-brand-violet/10 focus-within:border-brand-violet/40"
            >
              {/* Subtle hover lighting */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-violet/[0.07] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex flex-1 flex-col">

                {/* Card header */}
                <div className="mb-7 flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet transition-all duration-500 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-brand-violet/15 group-hover:shadow-lg group-hover:shadow-brand-violet/10">
                    <FolderGit2 size={23} strokeWidth={1.8} />
                  </div>

                  <span
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-wide',
                      statusStyles[project.status] || statusStyles.Concept
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {project.status}
                  </span>
                </div>

                {/* Project information */}
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-ink-faint">
                    {project.category}
                  </p>

                  <h3 className="text-xl font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-brand-violet sm:text-2xl">
                    {project.name}
                  </h3>

                  <p className="mt-2 text-sm font-medium leading-6 text-brand-violet/90">
                    {project.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-[14px]">
                    {project.description}
                  </p>
                </div>

                {/* Technology tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t: string) => (
                    <span
                      key={t}
                      className="inline-flex rounded-lg border border-line bg-page-muted/70 px-3 py-1.5 text-xs font-medium text-ink-muted transition-all duration-300 hover:border-brand-violet/40 hover:bg-brand-violet/10 hover:text-brand-violet"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Project links */}
                <div className="mt-auto border-t border-line/70 pt-5 mt-7">
                  <div className="flex min-h-6 flex-wrap items-center gap-5 text-sm">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-medium text-ink-muted transition-colors duration-300 hover:text-brand-violet"
                      >
                        <GitHubIcon width={16} height={16} />
                        Code
                      </a>
                    )}

                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-medium text-ink-muted transition-colors duration-300 hover:text-brand-violet"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}

                    {!project.links.github && !project.links.demo && (
                      <span className="text-xs text-ink-faint">
                        Public links coming soon
                        <div className="mt-auto border-t border-line/70 pt-5">
  <div className="flex min-h-6 flex-wrap items-center justify-between gap-4 text-sm">
    <span className="text-xs text-ink-faint">
      Public links coming soon
    </span>

    <Link
      to="/projects/documind-ai"
      className="inline-flex items-center gap-2 font-semibold text-brand-violet transition-all duration-300 hover:gap-3"
    >
      View Project Details
      <ArrowRight size={16} />
    </Link>
  </div>
</div>



                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* More projects card */}
          <div className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-brand-violet/30 bg-card/40 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-brand-violet/50 hover:bg-card/60">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-brand-violet/[0.08] transition-transform duration-700 group-hover:scale-110" />
            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-brand-violet/[0.10] transition-transform duration-700 group-hover:scale-110" />

            <div className="relative">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Sparkles size={23} strokeWidth={1.7} />
              </div>

              <p className="mb-2 text-sm font-semibold text-brand-violet">
                More in progress
              </p>

              <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Building the next solution
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-ink-muted">
                I'm actively working on new data and AI projects. As projects are completed, they will be added here with clear details and honest outcomes.
              </p>
            </div>

            <div className="relative mt-8 flex items-center gap-2 border-t border-line/70 pt-5 text-xs font-medium text-ink-faint">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-violet" />
              <span>More projects coming soon</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
