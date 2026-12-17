import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'

const styles: Record<Variant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-soft hover:opacity-95 hover:-translate-y-0.5',
  secondary:
    'bg-card text-ink border border-line hover:border-brand-blue/40 hover:bg-page-muted',
  ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-page-muted',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; href: string; external?: boolean }

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return <button className={cn(base, styles[variant], className)} {...props} />
}

export function ButtonLink({ variant = 'primary', className, href, external, ...props }: LinkProps) {
  const cls = cn(base, styles[variant], className)
  if (external || href.startsWith('http') || href.startsWith('mailto:')) {
    const isMail = href.startsWith('mailto:')
    return <a className={cls} href={href} target={isMail ? undefined : '_blank'} rel={isMail ? undefined : 'noopener noreferrer'} {...props} />
  }
  return <Link className={cls} to={href} {...(props as object)} />
}
