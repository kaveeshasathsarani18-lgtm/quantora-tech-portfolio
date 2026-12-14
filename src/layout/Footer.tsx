import { Container } from '../components/ui/Container'
import { SocialLinks } from '../components/shared/SocialLinks'
import { siteConfig } from '../data/site'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-base-950/60">
      <Container className="py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-bold text-white">{siteConfig.brand}</p>
          <p className="mt-1 text-sm text-slate-400">{siteConfig.tagline}</p>
          <p className="mt-4 text-xs text-slate-500">
            © {new Date().getFullYear()} {siteConfig.brand}. Built by {siteConfig.name}.
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-4">
          <SocialLinks links={siteConfig.socials} />
          <a href={`mailto:${siteConfig.email}`} className="text-sm text-slate-400 hover:text-white transition">
            {siteConfig.email}
          </a>
        </div>
      </Container>
    </footer>
  )
}
