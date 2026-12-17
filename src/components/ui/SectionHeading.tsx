interface Props {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  variant?: 'section' | 'page'
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left', as = 'h2', variant = 'section' }: Props) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : ''
  const Tag = as
  const isPage = variant === 'page'
  return (
    <div className={`max-w-2xl ${isPage ? 'mb-8 md:mb-10' : 'mb-10 md:mb-14'} ${alignClass}`}>
      {eyebrow && (
        <p className={`mb-3 text-sm font-semibold tracking-[0.18em] uppercase ${isPage ? 'text-brand-violet' : 'text-brand-blue'}`}>
          {eyebrow}
        </p>
      )}
      <Tag
        className={
          isPage
            ? 'font-display text-[2.25rem] sm:text-[2.625rem] lg:text-[2.875rem] font-bold text-ink tracking-tight leading-[1.1]'
            : 'font-display text-3xl md:text-4xl font-bold text-ink tracking-tight'
        }
      >
        {title}
      </Tag>
      {subtitle && (
        <p
          className={
            isPage
              ? `mt-4 text-[15px] sm:text-base text-ink-muted leading-7 ${align === 'center' ? 'mx-auto' : ''}`
              : 'mt-4 text-base md:text-lg text-ink-muted leading-relaxed'
          }
        >
          {subtitle}
        </p>
      )}
      {isPage && <div className={`mt-6 h-1 w-16 rounded-full bg-brand-gradient ${align === 'center' ? 'mx-auto' : ''}`} />}
    </div>
  )
}

