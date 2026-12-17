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
        const isMail = link.href.startsWith('mailto:')
        return (
          <a
            key={link.label}
            href={link.href}
            target={isMail ? undefined : '_blank'}
            rel={isMail ? undefined : 'noopener noreferrer'}
            aria-label={link.label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-card text-ink-muted transition hover:border-brand-blue/40 hover:text-brand-blue hover:bg-page-muted"
          >
            <Icon size={size} />
          </a>
        )
      })}
    </div>
  )
}

