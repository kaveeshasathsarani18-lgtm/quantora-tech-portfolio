import { Mail, MapPin, Send } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { siteConfig } from '../data/site'
import { GitHubIcon, LinkedInIcon } from '../components/shared/BrandIcons'

const contactCards = [
  {
    icon: Mail,
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: LinkedInIcon,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: 'https://www.linkedin.com/in/kaveesha-sathsarani-witharana-1720742bb',
  },
  {
    icon: GitHubIcon,
    label: 'GitHub',
    value: 'View GitHub profile',
    href: 'https://github.com/kaveeshasathsarani18-lgtm',
  },
]

export function Contact() {
  return (
    <section className="relative isolate overflow-hidden page-section page-top">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-brand-violet/10 blur-[120px]" />
        <div className="absolute right-0 top-44 h-80 w-80 rounded-full bg-purple-600/[0.06] blur-[130px]" />
      </div>
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Interested in working together or have a question? I&apos;d love to hear from you."
          as="h1"
          variant="page"
        />

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8 max-w-6xl">
          <div className="lg:col-span-2 space-y-4">
            <p className="text-[15px] text-ink-muted leading-7 mb-5">
              Whether you need help with data engineering, AI automation, or a software solution, feel free to reach out. I&apos;m open to freelance opportunities and professional collaborations.
            </p>
            {contactCards.map((card) => {
              const Icon = card.icon
              const isMail = card.href.startsWith('mailto:')
              return (
                <a
                  key={card.label}
                  href={card.href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  className="group rounded-xl border border-line bg-card/75 p-4 flex items-center gap-4 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-violet/35 hover:shadow-md hover:shadow-brand-violet/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-violet/10 border border-brand-violet/20 text-brand-violet transition-all duration-300 group-hover:bg-brand-violet group-hover:text-white">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-ink-faint">{card.label}</p>
                    <p className="text-[15px] text-ink-muted group-hover:text-ink transition-colors break-words">{card.value}</p>
                  </div>
                </a>
              )
            })}
            <div className="flex items-center gap-3 text-[15px] text-ink-muted pt-2">
              <MapPin size={16} className="text-brand-violet shrink-0" />
              <span>{siteConfig.location} ? {siteConfig.availability}</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form
              className="rounded-xl border border-line bg-card/75 p-5 sm:p-6 space-y-5 shadow-soft backdrop-blur-sm"
              action={`mailto:${siteConfig.email}`}
              method="post"
              encType="text/plain"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-ink mb-2">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-xl border border-line bg-page/70 px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint/70 transition-colors focus:border-brand-violet/60 focus:outline-none focus:ring-2 focus:ring-brand-violet/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ink mb-2">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-line bg-page/70 px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint/70 transition-colors focus:border-brand-violet/60 focus:outline-none focus:ring-2 focus:ring-brand-violet/20"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-ink mb-2">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="w-full rounded-xl border border-line bg-page/70 px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint/70 transition-colors focus:border-brand-violet/60 focus:outline-none focus:ring-2 focus:ring-brand-violet/20"
                  placeholder="How can I help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-ink mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-xl border border-line bg-page/70 px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint/70 transition-colors focus:border-brand-violet/60 focus:outline-none focus:ring-2 focus:ring-brand-violet/20 resize-y"
                  placeholder="Tell me about your project or question..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:opacity-95 hover:-translate-y-0.5"
              >
                Send Message <Send size={16} />
              </button>
              <p className="text-xs text-ink-faint">
                This form opens your email client. For a direct message, email{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-brand-violet hover:underline">{siteConfig.email}</a>.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}