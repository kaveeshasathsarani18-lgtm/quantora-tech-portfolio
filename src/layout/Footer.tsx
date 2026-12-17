import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { SocialLinks } from '../components/shared/SocialLinks'
import { siteConfig } from '../data/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line bg-page-muted">
      <Container className="py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <Link to="/" className="font-display text-lg font-bold text-ink">{siteConfig.brand}</Link>
          <p className="mt-1 text-sm text-ink-muted">{siteConfig.tagline}</p>
          <p className="mt-4 text-xs text-ink-faint">
            © {year} {siteConfig.brand}. Built by {siteConfig.name}.
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-4">
          <SocialLinks links={siteConfig.socials} />
          <a href={`mailto:${siteConfig.email}`} className="text-sm text-ink-muted hover:text-brand-blue transition">
            {siteConfig.email}
          </a>
        </div>
      </Container>
    </footer>
  )
}

