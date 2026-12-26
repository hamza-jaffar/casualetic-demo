import ArrowIcon from '../components/ArrowIcon'
import SectionHeading from '../components/SectionHeading'
import soccer from '../assets/soccer.jpg'
import basketball from '../assets/basketball.jpg'
import baseball from '../assets/baseball.jpg'
import football from '../assets/football.jpg'
import tracksuit from '../assets/tracksuit.jpg'

const products = [
  { id: 'soccer', title: 'Soccer Uniforms', text: 'Discuss custom soccer teamwear for clubs, academies, leagues, and apparel businesses.', image: soccer },
  { id: 'basketball', title: 'Basketball Uniforms', text: 'Explore jersey and team kit concepts centered on your chosen colors and visual identity.', image: basketball },
  { id: 'baseball', title: 'Baseball Uniforms', text: 'Share requirements for coordinated baseball uniforms and team apparel programs.', image: baseball },
  { id: 'football', title: 'American Football Jerseys', text: 'Discuss team jersey directions for clubs, organizations, and private-label apparel projects.', image: football },
]

export default function Products() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Sportswear / Products</span>
          <h1>Uniform categories<br />for every team program.</h1>
          <p>Browse the primary sportswear categories and prepare a focused project inquiry.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {products.map((product, index) => (
            <article className="product-row" id={product.id} key={product.id}>
              <div className="product-image"><img src={product.image} alt={`${product.title} sample concept`} /><span>0{index + 1}</span></div>
              <div className="product-copy">
                <SectionHeading eyebrow="Sportswear" title={product.title} text={product.text} />
                <div className="inquiry-topics">
                  <span>Team colors</span><span>Logos</span><span>Names & numbers</span><span>Size requirements</span>
                </div>
                <a className="button button-dark" href="/contact">Discuss this product <ArrowIcon /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section secondary-product" id="tracksuits">
        <div className="container secondary-product-grid">
          <div className="secondary-product-image"><img src={tracksuit} alt="Tracksuit sample concept" /></div>
          <div><span className="eyebrow light">Secondary category</span><h2>Tracksuits</h2><p>Discuss coordinated tracksuit concepts for team training, travel, and apparel collections.</p><a className="button button-primary" href="/contact">Discuss Tracksuits <ArrowIcon /></a></div>
        </div>
      </section>
    </main>
  )
}
