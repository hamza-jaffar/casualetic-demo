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

const container = 'mx-auto w-[calc(100%-2rem)] max-w-[1280px] md:w-[calc(100%-4rem)]'
const button = 'inline-flex min-h-[52px] items-center justify-center gap-4 border border-casual-black bg-casual-black px-[22px] text-sm font-semibold text-white no-underline transition hover:border-casual-orange hover:bg-casual-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-casual-orange'

export default function Products() {
  return (
    <main>
      <section className="flex min-h-[390px] items-center bg-casual-deep text-white">
        <div className={container}>
          <span className="inline-block text-[11px] font-semibold tracking-[.14em] text-casual-orange uppercase">Sportswear / Products</span>
          <h1 className="mt-[18px] mb-[18px] font-display text-[clamp(56px,6.5vw,82px)] leading-[1.05] font-normal tracking-[-.025em]">Uniform categories<br />for every team program.</h1>
          <p className="max-w-[620px] text-lg leading-[1.6] text-[#bbb]">Browse the primary sportswear categories and prepare a focused project inquiry.</p>
        </div>
      </section>
      <section className="py-[104px] max-lg:py-20 max-md:py-16">
        <div className={container}>
          {products.map((product, index) => (
            <article className="grid min-h-[480px] grid-cols-[56%_44%] border border-b-0 border-line last:border-b max-md:grid-cols-1" id={product.id} key={product.id}>
              <div className="relative overflow-hidden max-md:h-[360px]">
                <img className="h-full w-full object-cover" src={product.image} alt={`${product.title} sample concept`} />
                <span className="absolute top-4 left-4 grid h-12 w-12 place-items-center bg-white text-sm font-semibold">0{index + 1}</span>
              </div>
              <div className="flex flex-col items-start justify-center p-14 max-lg:p-10 max-md:p-7">
                <SectionHeading eyebrow="Sportswear" title={product.title} text={product.text} />
                <div className="my-[22px] flex flex-wrap gap-2">
                  {['Team colors', 'Logos', 'Names & numbers', 'Size requirements'].map((topic) => <span className="border border-line px-2.5 py-2 text-xs text-[#666]" key={topic}>{topic}</span>)}
                </div>
                <a className={button} href="/contact">Discuss this product <ArrowIcon /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-casual-deep py-[104px] text-white max-lg:py-20 max-md:py-16" id="tracksuits">
        <div className={`${container} grid min-h-[520px] grid-cols-[52%_48%] items-center max-md:grid-cols-1`}>
          <div className="h-[520px] max-md:h-[420px] max-sm:h-80"><img className="h-full w-full object-cover" src={tracksuit} alt="Tracksuit sample concept" /></div>
          <div className="py-12 pl-16 max-md:pt-12 max-md:pl-0">
            <span className="inline-block text-[11px] font-semibold tracking-[.14em] text-[#ff9a62] uppercase">Secondary category</span>
            <h2 className="mt-4 mb-4 font-display text-[68px] font-normal max-sm:text-[54px]">Tracksuits</h2>
            <p className="mb-7 max-w-[460px] leading-[1.7] text-[#bbb]">Discuss coordinated tracksuit concepts for team training, travel, and apparel collections.</p>
            <a className="inline-flex min-h-[52px] items-center justify-center gap-4 bg-casual-orange px-[22px] text-sm font-semibold text-white no-underline hover:bg-casual-dark-orange" href="/contact">Discuss Tracksuits <ArrowIcon /></a>
          </div>
        </div>
      </section>
    </main>
  )
}
