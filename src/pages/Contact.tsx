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

  return (
    <main>
      <section className="contact-section">
        <div className="container contact-grid">
          <aside className="contact-copy">
            <span className="eyebrow">Contact Casualetic</span>
            <h1>Let’s discuss<br />your project.</h1>
            <p>Share the initial product, quantity, and destination details. This demo form validates locally and does not send or store data.</p>
            <div className="contact-details">
              <div><span>Email</span><strong>[Email Address]</strong></div>
              <div><span>Phone / WhatsApp</span><strong>[Phone / WhatsApp]</strong></div>
              <div><span>Address</span><strong>[Business Address]</strong></div>
            </div>
          </aside>
          <div className="form-panel">
            {submitted ? (
              <div className="success-state" role="status">
                <span>Demo confirmation</span>
                <h2>Inquiry prepared.</h2>
                <p>Your information passed validation in this browser. No data was sent or stored.</p>
                <button type="button" className="button button-dark" onClick={() => setSubmitted(false)}>Prepare another inquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-heading"><h2>Project inquiry</h2><span>Required fields *</span></div>
                <div className="field-grid">
                  <label>Name *<input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span className="field-error" id="name-error">{errors.name}</span>}</label>
                  <label>Business email *<input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <span className="field-error" id="email-error">{errors.email}</span>}</label>
                  <label>Company / organization *<input name="company" autoComplete="organization" aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-error' : undefined} />{errors.company && <span className="field-error" id="company-error">{errors.company}</span>}</label>
                  <label>Product category *<select name="category" defaultValue="" aria-invalid={!!errors.category} aria-describedby={errors.category ? 'category-error' : undefined}><option value="" disabled>Select a category</option><option>Soccer Uniforms</option><option>Basketball Uniforms</option><option>Baseball Uniforms</option><option>American Football Jerseys</option><option>Custom Sportswear</option><option>Tracksuits</option><option>Other</option></select>{errors.category && <span className="field-error" id="category-error">{errors.category}</span>}</label>
                  <label>Estimated quantity<input name="quantity" type="number" min="1" /></label>
                  <label>Destination country<input name="country" autoComplete="country-name" /></label>
                  <label className="full-field">Project details *<textarea name="details" rows={5} aria-invalid={!!errors.details} aria-describedby={errors.details ? 'details-error' : undefined} />{errors.details && <span className="field-error" id="details-error">{errors.details}</span>}</label>
                </div>
                <button type="submit" className="button button-primary">Submit demo inquiry</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
