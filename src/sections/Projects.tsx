import { ExternalLink, FolderGit2 } from 'lucide-react'
import { GitHubIcon } from '../components/shared/BrandIcons'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { projects } from '../data/projects'
import { cn } from '../lib/utils'

const statusStyles: Record<string, string> = {
  'In Development': 'bg-amber-400/10 text-amber-300 border-amber-400/20',
  Completed: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  Concept: 'bg-slate-400/10 text-slate-300 border-slate-400/20',
}

export function Projects() {
  return (
    <section id="projects" className="section-pad">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          subtitle="Selected work and projects I’m building with a focus on real-world impact."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.name}
              className="group surface rounded-2xl p-6 md:p-7 hover:border-brand-purple/35 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient/15 border border-brand-purple/20 text-brand-purpleLight">
                  <FolderGit2 size={22} />
                </div>
                <span className={cn('inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium', statusStyles[project.status] || statusStyles.Concept)}>
                  {project.status}
                </span>
              </div>

              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-500 mb-2">{project.category}</p>
              <h3 className="text-xl font-semibold text-white group-hover:text-brand-purpleLight transition-colors">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-brand-blueLight">{project.tagline}</p>
              <p className="mt-4 text-slate-400 leading-relaxed text-sm">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="inline-flex rounded-md bg-white/5 border border-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm">
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition">
                    <GitHubIcon width={16} height={16} /> Code
                  </a>
                )}
                {project.links.demo && (
                  <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
                {!project.links.github && !project.links.demo && (
                  <span className="text-slate-500 text-sm">Public links coming soon</span>
                )}
              </div>
            </article>
          ))}

          <div className="surface rounded-2xl p-6 md:p-7 border-dashed flex flex-col justify-center min-h-[260px]">
            <p className="text-brand-purpleLight font-semibold mb-2">More in progress</p>
            <h3 className="text-xl font-semibold text-white">Building the next solution</h3>
            <p className="mt-3 text-slate-400 leading-relaxed text-sm max-w-md">
              I'm actively working on new data and AI projects. As projects are completed, they will be added here with clear details and honest outcomes.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
