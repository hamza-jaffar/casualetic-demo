import ArrowIcon from '../components/ArrowIcon'
import SectionHeading from '../components/SectionHeading'

export default function Customization() {
  return (
    <main>
      <section className="page-hero customization-hero">
        <div className="container customization-hero-grid">
          <div><span className="eyebrow">Custom manufacturing</span><h1>Customization starts<br />with the right brief.</h1></div>
          <p>Prepare your team or brand requirements, reference materials, and project questions before beginning the inquiry.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Project framework" title="What to discuss" text="These topics help clarify the direction of a custom apparel project." />
          <div className="custom-grid">
            {[
              ['01', 'Product direction', 'Select the garment category and intended use for the team or brand.'],
              ['02', 'Visual identity', 'Share team colors, logos, artwork references, and naming requirements.'],
              ['03', 'Sizing and quantities', 'Outline size ranges and the estimated quantity you want to discuss.'],
              ['04', 'Destination', 'Provide the destination country and any relevant project timing.'],
            ].map(([num, title, text]) => (
              <article key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <SectionHeading eyebrow="Illustrative workflow" title="A focused buyer journey." />
          <ol className="process-list">
            <li><span>01</span><h3>Share the idea</h3><p>Provide the product type and core team or brand requirements.</p></li>
            <li><span>02</span><h3>Discuss references</h3><p>Review visual direction, quantities, sizing, and specifications.</p></li>
            <li><span>03</span><h3>Align the details</h3><p>Confirm the project details that apply to the next stage.</p></li>
            <li><span>04</span><h3>Continue the project</h3><p>Move forward according to the agreement between buyer and manufacturer.</p></li>
          </ol>
        </div>
      </section>
      <section className="inquiry-banner">
        <div className="container inquiry-banner-inner"><div><span className="eyebrow">Prepare your brief</span><h2>Ready to discuss a custom project?</h2></div><a className="button button-primary" href="/contact">Start an Inquiry <ArrowIcon /></a></div>
      </section>
    </main>
  )
}
