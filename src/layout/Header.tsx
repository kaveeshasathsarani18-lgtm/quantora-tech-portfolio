import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { siteConfig } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn } from '../lib/utils'

export function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(siteConfig.nav.map((n) => n.href.replace('#', '')))

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-base-900/80 backdrop-blur-md">
      <Container className="flex h-16 md:h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient text-sm font-bold text-white">
            Q
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            {siteConfig.brand}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {siteConfig.nav.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = active === id
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium transition-colors rounded-md',
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white',
                )}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <button
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-200"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      {open && (
        <div id="mobile-nav" className="md:hidden border-t border-white/5 bg-base-900/95 backdrop-blur-md">
          <Container className="py-4 flex flex-col">
            {siteConfig.nav.map((item) => {
              const id = item.href.replace('#', '')
              const isActive = active === id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'py-3 text-sm font-medium border-b border-white/5 last:border-0',
                    isActive ? 'text-white' : 'text-slate-400',
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </Container>
        </div>
      )}
    </header>
  )
}
