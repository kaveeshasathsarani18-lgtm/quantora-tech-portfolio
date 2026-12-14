import { Mail } from 'lucide-react'
import type { SocialLink } from '../../types'
import { cn } from '../../lib/utils'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  mail: Mail,
}

interface Props {
  links: SocialLink[]
  className?: string
  size?: number
}

export function SocialLinks({ links, className, size = 20 }: Props) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {links.map((link) => {
        const Icon = icons[link.icon]
        return (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={link.label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-brand-purple/50 hover:text-white hover:bg-white/10"
          >
            <Icon size={size} />
          </a>
        )
      })}
    </div>
  )
}
