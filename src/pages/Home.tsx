import ArrowIcon from '../components/ArrowIcon'
import SectionHeading from '../components/SectionHeading'
import heroSports from '../assets/hero-sports.jpg'
import soccer from '../assets/soccer.jpg'
import basketball from '../assets/basketball.jpg'
import baseball from '../assets/baseball.jpg'
import football from '../assets/football.jpg'
import manufacturing from '../assets/manufacturing.jpg'
import reviewSports from '../assets/review-sports.jpg'
import tracksuit from '../assets/tracksuit.jpg'

const categories = [
  { id: 'soccer', number: '01', title: 'Soccer Uniforms', text: 'Teamwear concepts built around club colors, crests, and player numbering.', image: soccer },
  { id: 'basketball', number: '02', title: 'Basketball Uniforms', text: 'Custom jersey and team kit directions for clubs, leagues, and apparel brands.', image: basketball },
  { id: 'baseball', number: '03', title: 'Baseball Uniforms', text: 'Baseball uniform concepts for teams seeking a coordinated identity.', image: baseball },
  { id: 'football', number: '04', title: 'American Football', text: 'Custom jersey directions shaped around team branding and player requirements.', image: football },
]

export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-grid container">
          <div className="hero-copy">
            <span className="eyebrow light">Casualetic · Custom teamwear</span>
              <h1>Made for your<br /><em>team’s identity.</em></h1>
              <p>Custom sports uniforms for clubs, teams, and apparel businesses. Share your brief and start a focused conversation about your next kit.</p>
            <div className="button-row">
              <a className="button button-primary" href="/contact">Request a Quote <ArrowIcon /></a>
              <a className="button button-ghost" href="/products">Explore Sportswear</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Athletes wearing sports apparel">
            <img src={heroSports} alt="Illustrative photo of an athlete wearing a soccer uniform" />
            <div className="hero-caption"><span>Illustrative image</span><strong>Teamwear, your way.</strong></div>
          </div>
        </div>
      </section>

      <section className="section category-section">
        <div className="container">
          <SectionHeading eyebrow="The collection" title="Made for the matchday." text="Explore custom uniform categories for teams, clubs, and apparel businesses." />
          <div className="category-grid">
            {categories.map((item) => (
              <article className="category-card" key={item.id}>
                <a href={`/products#${item.id}`}>
                  <div className="category-image">
                    <img src={item.image} alt="" />
                    <span>{item.number}</span>
                  </div>
                  <div className="category-content">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="text-link">Discuss this category <ArrowIcon /></span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section manufacturing-section">
        <div className="container manufacturing-grid">
          <div className="manufacturing-image">
            <img src={manufacturing} alt="Illustrative close-up of apparel being sewn" />
            <span className="image-note">Illustrative image</span>
          </div>
          <div className="manufacturing-copy">
            <SectionHeading eyebrow="A considered process" title="Start with the details that make it yours." text="Every project begins with a conversation about the team, the brief, and the product requirements." />
            <ul className="feature-list">
              <li><span>01</span><div><strong>Brand direction</strong><p>Discuss team colors, identity, logos, and design references.</p></div></li>
              <li><span>02</span><div><strong>Product requirements</strong><p>Share garment type, quantities, sizing, and destination.</p></div></li>
              <li><span>03</span><div><strong>Project alignment</strong><p>Align product details and order requirements before moving forward.</p></div></li>
            </ul>
            <a className="button button-dark" href="/customization">Explore Customization <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <SectionHeading eyebrow="Your project" title="From first brief to clear next steps." />
          <ol className="process-list">
            <li><span>01</span><h3>Share the brief</h3><p>Tell us the product, team, quantity range, and destination.</p></li>
            <li><span>02</span><h3>Discuss details</h3><p>Review design references, sizing, and project requirements.</p></li>
            <li><span>03</span><h3>Confirm the project</h3><p>Agree on the relevant order details for the next stage.</p></li>
            <li><span>04</span><h3>Move forward</h3><p>Continue with the manufacturing discussion and next steps.</p></li>
          </ol>
        </div>
      </section>

      <section className="section review-preview">
        <div className="container review-preview-grid">
          <SectionHeading eyebrow="Custom Reviews" title="A place for real project feedback." text="Chat, image, and video formats are ready for genuine feedback when it is available. The samples shown are demonstrative only." />
          <div className="preview-cards">
            <article className="chat-preview"><span className="demo-tag">Demo chat</span><p>“The design direction was clear and easy to discuss.”</p><div>Project inquiry <span>Sample</span></div></article>
            <article className="image-preview"><span className="demo-tag">Demo image</span><img src={reviewSports} alt="Sample sports teamwear concept" /></article>
          </div>
          <a className="button button-dark" href="/reviews">View Custom Reviews <ArrowIcon /></a>
        </div>
      </section>

      <section className="section tracksuit-section">
        <div className="container tracksuit-grid">
          <div>
            <span className="eyebrow light">Secondary category</span>
            <h2>Tracksuits for coordinated teamwear.</h2>
            <p>Discuss matching training and team tracksuit concepts alongside your broader apparel requirements.</p>
            <a className="button button-primary" href="/products#tracksuits">Explore Tracksuits <ArrowIcon /></a>
          </div>
          <img src={tracksuit} alt="Illustrative coordinated tracksuit set" />
        </div>
      </section>

      <section className="inquiry-banner">
        <div className="container inquiry-banner-inner">
          <div><span className="eyebrow">Start a project</span><h2>Have a custom apparel brief?</h2></div>
          <a className="button button-primary" href="/contact">Discuss Your Project <ArrowIcon /></a>
        </div>
      </section>
    </main>
  )
}
