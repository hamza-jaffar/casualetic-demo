const paragraphs = [
  ['Effective date', '[Effective Date]'],
  ['1. Business identity', '[Business / Legal Identity], operating at [Business Address], is responsible for confirming the actual privacy practices described in this policy.'],
  ['2. Information submitted', 'The demo inquiry form collects a name, business email, company or organization, product category, optional quantity, optional destination country, and project details. In the current demo, form submissions are validated only in the browser and are not sent or stored.'],
  ['3. How inquiry information may be used', 'When a real form service is connected, inquiry information may be used to respond to project questions and discuss custom apparel requirements. The actual purpose and lawful basis must be confirmed by the business.'],
  ['4. Cookies and analytics', '[Describe cookies and analytics, if used.] No specific analytics or non-essential cookie practices should be represented until confirmed.'],
  ['5. Sharing and service providers', '[Describe hosting providers, form providers, email providers, and other service providers.] This policy must identify actual recipients and the role of each provider.'],
  ['6. Retention', '[State the applicable inquiry and contact retention periods.] Data retention rules have not been supplied and must be defined before publication.'],
  ['7. Security', '[Describe the measures used by the production website.] No specific security claims should be included until verified.'],
  ['8. User requests', 'Submit privacy questions or requests to [Privacy Email Address]. The business must provide an accessible process for applicable access, correction, deletion, or other rights requests.'],
  ['9. Policy updates', '[Describe how this policy may be updated.] Visitors should be directed to the effective date above for the current revision.'],
]

const container = 'mx-auto w-[calc(100%-2rem)] max-w-[1280px] md:w-[calc(100%-4rem)]'

export default function Privacy() {
  return (
    <main>
      <section className="flex min-h-[390px] items-center bg-casual-deep text-white max-md:min-h-[330px]">
        <div className={container}>
          <span className="inline-block text-[11px] font-semibold tracking-[.14em] text-casual-orange uppercase">Legal information</span>
          <h1 className="mt-[18px] mb-[18px] font-display text-[clamp(56px,6.5vw,82px)] leading-[1.05] font-normal tracking-[-.025em] max-md:text-[68px] max-sm:text-[clamp(42px,12vw,54px)]">Privacy Policy</h1>
          <p className="max-w-[620px] text-lg leading-[1.6] text-[#bbb]">Demo policy — requires business and legal confirmation before publication.</p>
        </div>
      </section>
      <section className="py-[104px] max-lg:py-20 max-md:py-16">
        <article className={`${container} max-w-[860px]`}>
          <div className="mb-12 border-l-4 border-casual-orange bg-paper px-7 py-6">
            <strong className="mb-2 block">Publication notice</strong>
            <p className="mb-0 leading-[1.75] text-[#555]">The details on this page are placeholders. [Business / Legal Entity], data practices, retention periods, and legal responsibilities must be confirmed before use.</p>
          </div>
          {paragraphs.map(([heading, text]) => <section key={heading}><h2 className="mt-[42px] mb-3 font-display text-[34px] font-normal">{heading}</h2><p className="leading-[1.75] text-[#555]">{text}</p></section>)}
        </article>
      </section>
    </main>
  )
}
