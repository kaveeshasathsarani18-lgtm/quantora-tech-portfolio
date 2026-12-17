
import { BookOpen, CalendarDays, Tag, ArrowRight } from 'lucide-react'
import { Container } from '../components/ui/Container'

const articles = [
  {
    slug: 'getting-started-with-ai-automation',
    title: 'Getting Started with AI Automation',
    description:
      'Explore how AI-powered automation can simplify repetitive tasks and help build practical digital solutions.',
    category: 'AI & Automation',
    date: 'Coming Soon',
  },
  {
    slug: 'understanding-data-engineering',
    title: 'Understanding Data Engineering',
    description:
      'An introduction to data pipelines, data processing and the foundations of building reliable data systems.',
    category: 'Data Engineering',
    date: 'Coming Soon',
  },
  {
    slug: 'building-documind-ai',
    title: 'Building DocuMind AI',
    description:
      'Discover the development journey of an AI-powered invoice processing application.',
    category: 'Projects',
    date: 'Coming Soon',
  },
]

export function BlogPage() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-violet/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-brand-violet/10 blur-[130px]" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-5xl">

          {/* Page heading */}
          <div className="mb-12 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet">
              <BookOpen size={26} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-violet">
              Quantora Tech Blog
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Ideas, Insights
              <span className="block bg-brand-gradient bg-clip-text text-transparent">
                & Experiences.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-ink-muted">
              Explore technical articles, development journeys, project
              experiences and lessons learned across data engineering,
              AI automation and software development.
            </p>
          </div>

          {/* Articles section */}
          <div className="rounded-[2rem] border border-line bg-card/70 p-5 shadow-xl backdrop-blur-xl sm:p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-ink">
                Latest Articles
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Thoughts, tutorials and experiences from my development journey.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {articles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col rounded-2xl border border-line bg-page/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/40"
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-brand-violet/10 px-3 py-1.5 text-xs font-medium text-brand-violet">
                      <Tag size={13} />
                      {article.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs text-ink-faint">
                      <CalendarDays size={13} />
                      {article.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-ink transition-colors group-hover:text-brand-violet">
                    {article.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-ink-muted">
                    {article.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-violet">
                    Coming Soon
                    <ArrowRight size={16} />
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </section>
  )
}
