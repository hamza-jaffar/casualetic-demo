interface Props {
  eyebrow: string
  title: string
  text?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, text, align = 'left' }: Props) {
  return (
    <div className={`section-heading ${align === 'center' ? 'center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
