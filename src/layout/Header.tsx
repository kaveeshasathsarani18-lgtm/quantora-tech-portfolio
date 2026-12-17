
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { siteConfig } from '../data/site'
import { cn } from '../lib/utils'
import { useTheme } from '../hooks/useTheme'

export function Header() {
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()

  const iconBtn =
    'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/70 transition-all duration-200 hover:bg-brand-violet/15 hover:text-brand-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-violet'

  const navClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-all duration-200',
      isActive
        ? 'bg-brand-violet/15 text-brand-violet'
        : 'text-white/65 hover:bg-white/5 hover:text-white',
    )

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-3 sm:top-5 sm:px-5">
      <div className="mx-auto max-w-7xl overflow-visible rounded-2xl border border-white/[0.09] bg-[#17141f]/90 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-2xl">

        <div className="flex min-h-[62px] items-center justify-between gap-3 px-3 sm:px-5">

          {/* Brand */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5"
            onClick={() => setOpen(false)}
            aria-label="Quantora Tech home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-sm font-bold text-white shadow-lg shadow-brand-violet/20">
              Q
            </span>

            <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
              {siteConfig.brand}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            className="hidden flex-1 items-center justify-center gap-0.5 xl:flex"
            aria-label="Primary navigation"
          >
            {siteConfig.nav.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                className={navClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Theme toggle and mobile menu */}
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={toggle}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              className={iconBtn}
            >
              {theme === 'dark' ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            <button
              type="button"
              className={cn(iconBtn, 'xl:hidden')}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile and tablet navigation */}
        {open && (
          <div
            id="mobile-nav"
            className="border-t border-white/[0.08] px-4 py-3 xl:hidden"
          >
            <nav
              className="flex flex-col gap-1"
              aria-label="Mobile navigation"
            >
              {siteConfig.nav.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-brand-violet/15 text-brand-violet'
                        : 'text-white/65 hover:bg-white/5 hover:text-white',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
