import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'

const styles: Record<Variant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-glow hover:opacity-95 hover:-translate-y-0.5',
  secondary:
    'bg-transparent text-white border border-white/15 hover:border-brand-purple/60 hover:bg-white/5',
  ghost: 'bg-transparent text-slate-300 hover:text-white hover:bg-white/5',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-base-900'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; href: string }

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return <button className={cn(base, styles[variant], className)} {...props} />
}

export function ButtonLink({ variant = 'primary', className, ...props }: LinkProps) {
  return <a className={cn(base, styles[variant], className)} {...props} />
}
