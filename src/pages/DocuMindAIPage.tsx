
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Database,
  FileText,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { Container } from '../components/ui/Container'

<Link
  to="/projects"
  className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-brand-violet"
>
  <ArrowLeft size={17} />
  Back to Projects
</Link>


const features = [
  {
    icon: FileText,
    title: 'PDF Invoice Processing',
    description:
      'Accept invoice documents in PDF format for automated document processing.',
  },
  {
    icon: BrainCircuit,
    title: 'AI-Powered Data Extraction',
    description:
      'Use a locally running AI model to identify and extract important invoice information.',
  },
  {
    icon: Workflow,
    title: 'Automated Processing',
    description:
      'Reduce repetitive manual work by processing invoice information through a backend workflow.',
  },
]

const technologies = [
  'Python',
  'FastAPI',
  'React',
  'TypeScript',
  'Ollama',
  'Qwen2.5',
]

export function DocuMindAIPage() {
  return (
    <>
      <Seo
        title="DocuMind AI"
        description="Explore DocuMind AI, an AI-powered invoice processing application by Kaveesha Sathsarani."
        path="/projects/documind-ai"
      />

      <section className="relative isolate overflow-hidden page-section page-top">
        {/* Background lighting */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-brand-violet/10 blur-[130px]" />
          <div className="absolute right-0 top-60 h-80 w-80 rounded-full bg-purple-600/[0.07] blur-[130px]" />
        </div>

        <Container>
          {/* Back navigation */}
          <Link
            to="/projects"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-brand-violet"
          >
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          {/* Hero */}
          <div className="max-w-4xl">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400">
                In Development
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">
                AI Automation / Document Processing
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              DocuMind AI
            </h1>

            <p className="mt-4 text-lg font-medium text-brand-violet sm:text-xl">
              AI-powered invoice processing application
            </p>

            <p className="mt-6 max-w-3xl text-base leading-8 text-ink-muted">
              DocuMind AI is an application in development that aims to
              automate invoice data extraction. It combines document
              processing with locally running AI models to reduce manual
              effort when handling invoice information.
            </p>
          </div>

          {/* Project overview */}
          <div className="mt-16 grid gap-8 border-t border-line/70 pt-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-violet">
                Overview
              </p>
              <h2 className="mt-3 text-2xl font-bold text-ink">
                About the project
              </h2>
              <p className="mt-5 text-sm leading-8 text-ink-muted">
                Processing invoices manually can involve repetitive data
                entry and document handling. DocuMind AI explores how AI
                automation can simplify this process by extracting useful
                information from invoice documents.
              </p>
              <p className="mt-4 text-sm leading-8 text-ink-muted">
                The application uses a Python backend for document
                processing and a React-based frontend for the user
                interface. Local AI processing is handled using Ollama.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-card/60 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-ink">
                Project information
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs text-ink-faint">Project type</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    AI Automation
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-faint">Current status</p>
                  <p className="mt-1 text-sm font-medium text-amber-400">
                    In Development
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-faint">Main focus</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    Invoice Data Extraction
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-faint">AI approach</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    Local AI Processing
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="mt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-violet">
              Capabilities
            </p>
            <h2 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
              Key features
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-muted">
              The main capabilities being developed for the application.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon

                return (
                  <article
                    key={feature.title}
                    className="group rounded-2xl border border-line bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/40 hover:shadow-lg hover:shadow-brand-violet/10"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-violet/20 bg-brand-violet/10 text-brand-violet transition-transform duration-300 group-hover:scale-110">
                      <Icon size={21} />
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-ink">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-ink-muted">
                      {feature.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>

          {/* Workflow */}
          <div className="mt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-violet">
              Process
            </p>
            <h2 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
              How it works
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  number: '01',
                  title: 'Upload',
                  description: 'Provide an invoice document in PDF format.',
                },
                {
                  number: '02',
                  title: 'Extract',
                  description:
                    'The backend processes the document and uses a local AI model to extract invoice information.',
                },
                {
                  number: '03',
                  title: 'Review',
                  description:
                    'The extracted invoice information can be reviewed through the application interface.',
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-line bg-card/50 p-6"
                >
                  <span className="text-sm font-bold text-brand-violet">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-ink-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology stack */}
          <div className="mt-20 border-t border-line/70 pt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-violet">
              Development
            </p>
            <h2 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
              Technology stack
            </h2>

            <div className="mt-7 flex flex-wrap gap-3">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-line bg-card/70 px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-brand-violet/40 hover:text-brand-violet"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {/* Future development */}
          <div className="mt-16 rounded-2xl border border-brand-violet/25 bg-brand-violet/[0.05] p-7 sm:p-9">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-violet/10 text-brand-violet">
                <Database size={21} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-violet">
                  Future development
                </p>
                <h2 className="mt-2 text-xl font-bold text-ink">
                  What's next?
                </h2>
                <p className="mt-3 text-sm leading-7 text-ink-muted">
                  Future improvements include integrating PostgreSQL for
                  structured invoice data storage and expanding the
                  application's document processing capabilities.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-line/70 pt-8">
            <p className="text-sm text-ink-muted">
              Interested in this project?
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-violet/30 px-5 py-3 text-sm font-semibold text-brand-violet transition-all hover:bg-brand-violet/10"
            >
              Explore Projects
              <ArrowRight size={16} />
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
