import logo from '../assets/logo.jpeg'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand footer-brand" href="/" aria-label="Casualetic home">
            <img src={logo} alt="" />
            <span>CASUALETIC</span>
          </a>
          <p className="footer-copy">Custom apparel for teams, clubs, and B2B apparel businesses.</p>
        </div>
        <div>
          <h2>Sportswear</h2>
          <a href="/products#soccer">Soccer Uniforms</a>
          <a href="/products#basketball">Basketball Uniforms</a>
          <a href="/products#baseball">Baseball Uniforms</a>
          <a href="/products#football">American Football</a>
        </div>
        <div>
          <h2>Company</h2>
          <a href="/customization">Customization</a>
          <a href="/reviews">Custom Reviews</a>
          <a href="/contact">Contact Us</a>
          <a href="/privacy">Privacy Policy</a>
        </div>
        <div>
          <h2>Inquiries</h2>
          <p>[Email Address]</p>
          <p>[Phone / WhatsApp]</p>
          <p>[Business Address]</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Casualetic</span>
        <span>[Company legal details]</span>
      </div>
    </footer>
  )
}
