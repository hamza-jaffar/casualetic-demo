import { useState } from 'react'
import ArrowIcon from '../components/ArrowIcon'
import heroSports from '../assets/hero-sports.jpg'

type Filter = 'all' | 'chat' | 'images' | 'videos'

export default function Reviews() {
  const [filter, setFilter] = useState<Filter>('all')
  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' }, { key: 'chat', label: 'Chat' }, { key: 'images', label: 'Images' }, { key: 'videos', label: 'Videos' },
  ]

  return (
    <main>
      <section className="page-hero">
        <div className="container reviews-hero">
          <div><span className="eyebrow">Custom Reviews</span><h1>Feedback in<br />every format.</h1></div>
          <p>Explore the presentation formats available for future customer feedback. All entries below are clearly marked demo content.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="review-toolbar" role="tablist" aria-label="Review format">
            {filters.map((item) => (
              <button key={item.key} type="button" role="tab" aria-selected={filter === item.key} className={filter === item.key ? 'active' : ''} onClick={() => setFilter(item.key)}>{item.label}</button>
            ))}
          </div>
          <div className="reviews-grid">
            {(filter === 'all' || filter === 'chat') && (
              <article className="review-card chat-card">
                <span className="demo-tag">Demo chat</span>
                <div className="chat-line from"><span>Buyer inquiry</span><p>Can we discuss a custom team set with a matching visual direction?</p></div>
                <div className="chat-line to"><span>Manufacturer sample reply</span><p>Yes. Please share the product type, quantities, team colors, and reference artwork.</p></div>
              </article>
            )}
            {(filter === 'all' || filter === 'images') && (
              <article className="review-card image-card">
                <span className="demo-tag">Demo image review</span>
                <img src={heroSports} alt="Demo presentation of athletes in team apparel" />
                <p>Sample product presentation for an apparel project discussion.</p>
              </article>
            )}
            {(filter === 'all' || filter === 'videos') && (
              <article className="review-card video-card">
                <span className="demo-tag">Demo video placeholder</span>
                <div className="video-placeholder" role="img" aria-label="Placeholder for a future review video">
                  <div className="play-button" aria-hidden="true">▶</div>
                  <p>Video review media to be supplied</p>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>
      <section className="inquiry-banner">
        <div className="container inquiry-banner-inner"><div><span className="eyebrow">Share your project</span><h2>Start the discussion with your requirements.</h2></div><a className="button button-primary" href="/contact">Discuss Your Project <ArrowIcon /></a></div>
      </section>
    </main>
  )
}
