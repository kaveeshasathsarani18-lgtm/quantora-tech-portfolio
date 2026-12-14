import type { PropsWithChildren } from 'react'
import { cn } from '../../lib/utils'

interface Props extends PropsWithChildren {
  className?: string
}

export function Container({ className, children }: Props) {
  return <div className={cn('container-shell', className)}>{children}</div>
}
