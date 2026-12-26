interface Props {
  eyebrow: string
  title: string
  text?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, text, align = 'left' }: Props) {
  return (
    <div className={`max-w-[760px] ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <span className="inline-block text-[11px] leading-[1.3] font-semibold tracking-[.14em] text-casual-orange uppercase">{eyebrow}</span>
      <h2 className="mt-4 mb-3.5 font-display text-[clamp(38px,4vw,56px)] leading-[1.08] font-normal tracking-[-.035em]">{title}</h2>
      {text && <p className={`max-w-[620px] text-[17px] leading-[1.65] text-[#666] ${align === 'center' ? 'mx-auto' : ''}`}>{text}</p>}
    </div>
  )
}
