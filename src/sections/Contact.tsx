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
    <section id="contact" className="section-pad">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Interested in working together or have a question? I’d love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <p className="text-slate-400 leading-relaxed mb-6">
              Whether you need help with data engineering, AI automation, or a software solution, feel free to reach out. I'm open to freelance opportunities and professional collaborations.
            </p>
            {contactCards.map((card) => {
              const Icon = card.icon
              return (
                <a
                  key={card.label}
                  href={card.href}
                  target={card.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={card.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="surface rounded-xl p-4 flex items-center gap-4 hover:border-brand-purple/30 transition-colors group"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-purple/15 text-brand-purpleLight">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">{card.label}</p>
                    <p className="text-slate-200 group-hover:text-white transition-colors">{card.value}</p>
                  </div>
                </a>
              )
            })}
            <div className="flex items-center gap-3 text-sm text-slate-400 pt-2">
              <MapPin size={16} className="text-brand-purpleLight" />
              <span>{siteConfig.location} • {siteConfig.availability}</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form
              className="surface rounded-2xl p-6 md:p-8 space-y-5"
              action={`mailto:${siteConfig.email}`}
              method="post"
              encType="text/plain"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-lg border border-white/10 bg-base-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-purple/60 focus:outline-none focus:ring-1 focus:ring-brand-purple/60"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-white/10 bg-base-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-purple/60 focus:outline-none focus:ring-1 focus:ring-brand-purple/60"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="w-full rounded-lg border border-white/10 bg-base-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-purple/60 focus:outline-none focus:ring-1 focus:ring-brand-purple/60"
                  placeholder="How can I help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-lg border border-white/10 bg-base-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-purple/60 focus:outline-none focus:ring-1 focus:ring-brand-purple/60 resize-y"
                  placeholder="Tell me about your project or question..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-95 transition"
              >
                Send Message <Send size={16} />
              </button>
              <p className="text-xs text-slate-500">
                This form opens your email client. For a direct message, email{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-brand-purpleLight hover:underline">{siteConfig.email}</a>.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}
