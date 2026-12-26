import { useState } from 'react'
import type { FormEvent } from 'react'

type FormErrors = Partial<Record<'name' | 'email' | 'company' | 'category' | 'details', string>>

export default function Contact() {
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const nextErrors: FormErrors = {}
    if (!String(form.get('name') ?? '').trim()) nextErrors.name = 'Enter your name.'
    const email = String(form.get('email') ?? '').trim()
    if (!email) nextErrors.email = 'Enter a business email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.'
    if (!String(form.get('company') ?? '').trim()) nextErrors.company = 'Enter a company or organization.'
    if (!String(form.get('category') ?? '').trim()) nextErrors.category = 'Select a product category.'
    if (!String(form.get('details') ?? '').trim()) nextErrors.details = 'Briefly describe the project.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  const inputStyle = 'h-12 w-full border border-[#d4d4d0] bg-white px-[13px] py-3 text-casual-black outline-none focus-visible:border-casual-orange focus-visible:outline-2 focus-visible:outline-casual-orange'
  const labelStyle = 'flex flex-col gap-2 text-[13px] font-semibold text-[#333]'
  const errorStyle = 'text-xs font-semibold text-[#b42318]'

  return (
    <main>
      <section className="bg-paper py-16">
        <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1280px] grid-cols-[38%_62%] items-start md:w-[calc(100%-4rem)] max-lg:grid-cols-[34%_66%] max-md:grid-cols-1">
          <aside className="py-8 pr-16 max-lg:pr-10 max-md:pt-0 max-md:pr-0 max-md:pb-12">
            <span className="inline-block text-[11px] font-semibold tracking-[.14em] text-casual-orange uppercase">Contact Casualetic</span>
            <h1 className="mt-[18px] mb-[22px] font-display text-[clamp(58px,6vw,82px)] leading-[1.02] font-normal">Let’s discuss<br />your project.</h1>
            <p className="leading-[1.65] text-[#666]">Share the initial product, quantity, and destination details. This demo form validates locally and does not send or store data.</p>
            <div className="mt-12 border-t border-[#d3d3ce] max-md:mt-8">
              {[
                ['Email', '[Email Address]'],
                ['Phone / WhatsApp', '[Phone / WhatsApp]'],
                ['Address', '[Business Address]'],
              ].map(([label, value]) => <div className="grid grid-cols-[150px_1fr] border-b border-[#d3d3ce] py-[18px] max-sm:grid-cols-[110px_1fr]" key={label}><span className="text-xs text-muted">{label}</span><strong className="text-sm">{value}</strong></div>)}
            </div>
          </aside>
          <div className="min-h-[620px] border border-line bg-white p-[42px] max-md:p-7 max-sm:px-5">
            {submitted ? (
              <div className="flex min-h-[530px] flex-col items-start justify-center" role="status">
                <span className="text-xs font-bold text-casual-orange uppercase">Demo confirmation</span>
                <h2 className="mt-3.5 mb-3.5 font-display text-[64px] font-normal max-sm:text-5xl">Inquiry prepared.</h2>
                <p className="mb-7 max-w-[520px] leading-[1.65] text-[#666]">Your information passed validation in this browser. No data was sent or stored.</p>
                <button type="button" className="inline-flex min-h-[52px] items-center justify-center border border-casual-black bg-casual-black px-[22px] text-sm font-semibold text-white hover:bg-casual-orange" onClick={() => setSubmitted(false)}>Prepare another inquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-6 flex items-baseline justify-between border-b border-line pb-5">
                  <h2 className="mb-0 font-display text-[38px] font-normal">Project inquiry</h2>
                  <span className="text-xs text-muted">Required fields *</span>
                </div>
                <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
                  <label className={labelStyle}>Name *<input className={inputStyle} name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span className={errorStyle} id="name-error">{errors.name}</span>}</label>
                  <label className={labelStyle}>Business email *<input className={inputStyle} name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <span className={errorStyle} id="email-error">{errors.email}</span>}</label>
                  <label className={labelStyle}>Company / organization *<input className={inputStyle} name="company" autoComplete="organization" aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-error' : undefined} />{errors.company && <span className={errorStyle} id="company-error">{errors.company}</span>}</label>
                  <label className={labelStyle}>Product category *<select className={inputStyle} name="category" defaultValue="" aria-invalid={!!errors.category} aria-describedby={errors.category ? 'category-error' : undefined}><option value="" disabled>Select a category</option><option>Soccer Uniforms</option><option>Basketball Uniforms</option><option>Baseball Uniforms</option><option>American Football Jerseys</option><option>Custom Sportswear</option><option>Tracksuits</option><option>Other</option></select>{errors.category && <span className={errorStyle} id="category-error">{errors.category}</span>}</label>
                  <label className={labelStyle}>Estimated quantity<input className={inputStyle} name="quantity" type="number" min="1" /></label>
                  <label className={labelStyle}>Destination country<input className={inputStyle} name="country" autoComplete="country-name" /></label>
                  <label className={`${labelStyle} col-span-2 max-md:col-span-1`}>Project details *<textarea className={`${inputStyle} h-auto resize-y`} name="details" rows={5} aria-invalid={!!errors.details} aria-describedby={errors.details ? 'details-error' : undefined} />{errors.details && <span className={errorStyle} id="details-error">{errors.details}</span>}</label>
                </div>
                <button type="submit" className="mt-6 inline-flex min-h-[52px] items-center justify-center gap-4 bg-casual-orange px-[22px] text-sm font-semibold text-white hover:bg-casual-dark-orange">Submit demo inquiry</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
