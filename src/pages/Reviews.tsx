import { useState } from 'react'
import ArrowIcon from '../components/ArrowIcon'
import heroSports from '../assets/hero-sports.jpg'

type Filter = 'all' | 'chat' | 'images' | 'videos'

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'chat', label: 'Chat' }, { key: 'images', label: 'Images' }, { key: 'videos', label: 'Videos' },
]
const container = 'mx-auto w-[calc(100%-2rem)] max-w-[1280px] md:w-[calc(100%-4rem)]'
const bannerButton = 'inline-flex min-h-[52px] items-center justify-center gap-4 bg-casual-orange px-[22px] text-sm font-semibold text-white no-underline hover:bg-casual-dark-orange'

export default function Reviews() {
  const [filter, setFilter] = useState<Filter>('all')

  return (
    <main>
      <section className="flex min-h-[390px] items-center bg-casual-deep text-white max-md:min-h-[330px]">
        <div className={`${container} grid grid-cols-[65%_35%] items-end max-md:grid-cols-1 max-md:items-start`}>
          <div>
            <span className="inline-block text-[11px] font-semibold tracking-[.14em] text-casual-orange uppercase">Custom Reviews</span>
            <h1 className="mt-[18px] mb-[18px] font-display text-[clamp(56px,6.5vw,82px)] leading-[1.05] font-normal tracking-[-.025em] max-md:text-[68px] max-sm:text-[clamp(42px,12vw,54px)]">Feedback in<br />every format.</h1>
          </div>
          <p className="pb-3 text-lg leading-[1.6] text-[#bbb] max-md:mt-[18px]">Explore the presentation formats available for future customer feedback. All entries below are clearly marked demo content.</p>
        </div>
      </section>
      <section className="py-[104px] max-lg:py-20 max-md:py-16">
        <div className={container}>
          <div className="mb-8 flex border-b border-line" role="tablist" aria-label="Review format">
            {filters.map((item) => (
              <button key={item.key} type="button" role="tab" aria-selected={filter === item.key} className={`min-w-[110px] border-0 border-b-[3px] bg-transparent px-3 py-4 text-sm font-semibold ${filter === item.key ? 'border-b-casual-orange text-casual-black' : 'border-b-transparent text-muted'} max-sm:min-w-[92px]`} onClick={() => setFilter(item.key)}>{item.label}</button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            {(filter === 'all' || filter === 'chat') && (
              <article className="relative min-h-[420px] border border-line bg-paper px-7 pt-[92px] pb-7">
                <span className="absolute top-4 left-4 bg-casual-orange px-2 py-[7px] text-[10px] font-bold tracking-[.08em] text-white uppercase">Demo chat</span>
                <div className="my-[18px] mr-auto max-w-[82%]">
                  <span className="mb-[7px] block text-[11px] text-muted">Buyer inquiry</span>
                  <p className="border border-line bg-white p-4 leading-[1.5]">Can we discuss a custom team set with a matching visual direction?</p>
                </div>
                <div className="my-[18px] ml-auto max-w-[82%]">
                  <span className="mb-[7px] block text-[11px] text-muted">Manufacturer sample reply</span>
                  <p className="bg-casual-orange p-4 leading-[1.5] text-white">Yes. Please share the product type, quantities, team colors, and reference artwork.</p>
                </div>
              </article>
            )}
            {(filter === 'all' || filter === 'images') && (
              <article className="relative min-h-[420px] border border-line">
                <span className="absolute top-4 left-4 z-10 bg-casual-orange px-2 py-[7px] text-[10px] font-bold tracking-[.08em] text-white uppercase">Demo image review</span>
                <img className="h-[350px] w-full object-cover" src={heroSports} alt="Demo presentation of athletes in team apparel" />
                <p className="p-[18px] text-[#666]">Sample product presentation for an apparel project discussion.</p>
              </article>
            )}
            {(filter === 'all' || filter === 'videos') && (
              <article className="relative min-h-[420px] border border-line">
                <span className="absolute top-4 left-4 z-10 bg-casual-orange px-2 py-[7px] text-[10px] font-bold tracking-[.08em] text-white uppercase">Demo video placeholder</span>
                <div className="grid h-[420px] place-content-center justify-items-center bg-[#292929] text-white" role="img" aria-label="Placeholder for a future review video">
                  <div className="grid h-[68px] w-[68px] place-items-center rounded-full bg-casual-orange text-xl" aria-hidden="true">▶</div>
                  <p className="mt-4 text-[#bbb]">Video review media to be supplied</p>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-paper">
        <div className={`${container} flex min-h-[210px] items-center justify-between max-md:min-h-[250px] max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-6`}>
          <div><span className="inline-block text-[11px] font-semibold tracking-[.14em] text-casual-orange uppercase">Share your project</span><h2 className="mt-3 mb-0 font-display text-[clamp(42px,4.5vw,58px)] leading-[1.04] font-normal">Start the discussion with your requirements.</h2></div>
          <a className={bannerButton} href="/contact">Discuss Your Project <ArrowIcon /></a>
        </div>
      </section>
    </main>
  )
}
