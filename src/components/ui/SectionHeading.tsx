interface Props {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }: Props) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : ''
  return (
    <div className={`max-w-2xl mb-12 md:mb-16 ${alignClass}`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] uppercase text-brand-purpleLight">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base md:text-lg text-slate-400 leading-relaxed">{subtitle}</p>}
    </div>
  )
}
