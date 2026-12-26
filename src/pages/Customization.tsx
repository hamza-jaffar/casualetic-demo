import ArrowIcon from '../components/ArrowIcon'
import SectionHeading from '../components/SectionHeading'

const container = 'mx-auto w-[calc(100%-2rem)] max-w-[1280px] md:w-[calc(100%-4rem)]'
const steps = [
  { number: '01', title: 'Product direction', text: 'Select the garment category and intended use for the team or brand.', graphic: <><path d="M8 9 14 5l6 3 6-3 6 4-4 5v15H12V14L8 9Z" /><path d="m14 5 2 5h8l2-5" /></> },
  { number: '02', title: 'Visual identity', text: 'Share team colors, logos, artwork references, and naming requirements.', graphic: <><circle cx="20" cy="20" r="13" /><path d="M7 20h26M20 7c4 4 6 8 6 13s-2 9-6 13c-4-4-6-8-6-13s2-9 6-13Z" /><path d="M11 12h18M11 28h18" /></> },
  { number: '03', title: 'Sizing and quantities', text: 'Outline size ranges and the estimated quantity you want to discuss.', graphic: <><path d="M8 11h24v18H8z" /><path d="M13 11v6m5-6v4m5-4v6m5-6v4" /></> },
  { number: '04', title: 'Destination', text: 'Provide the destination country and any relevant project timing.', graphic: <><circle cx="20" cy="20" r="13" /><path d="M7 20h26M20 7c4 4 6 8 6 13s-2 9-6 13c-4-4-6-8-6-13s2-9 6-13Z" /></> },
]

const journey = [
  ['01', 'Share the idea', 'Provide the product type and core team or brand requirements.'],
  ['02', 'Discuss references', 'Review visual direction, quantities, sizing, and specifications.'],
  ['03', 'Align the details', 'Confirm the project details that apply to the next stage.'],
  ['04', 'Continue the project', 'Move forward according to the agreement between buyer and manufacturer.'],
]

export default function Customization() {
  return (
    <main>
      <section className="flex min-h-[390px] items-center bg-casual-deep text-white max-md:min-h-[330px]">
        <div className={`${container} grid grid-cols-[65%_35%] items-end max-md:grid-cols-1 max-md:items-start`}>
          <div className="min-w-0">
            <span className="inline-block text-[11px] font-semibold tracking-[.14em] text-casual-orange uppercase">Custom manufacturing</span>
            <h1 className="mt-[18px] mb-[18px] font-display text-[clamp(56px,6.5vw,82px)] leading-[1.05] font-normal tracking-[-.025em] max-md:text-[68px] max-sm:text-[clamp(42px,12vw,54px)] max-sm:break-words">Customization starts<br />with the right brief.</h1>
          </div>
          <p className="pb-2 text-lg leading-[1.6] text-[#bbb] max-md:mt-[18px]">Prepare your team or brand requirements, reference materials, and project questions before beginning the inquiry.</p>
        </div>
      </section>
      <section className="py-[104px] max-lg:py-20 max-md:py-16">
        <div className={container}>
          <SectionHeading eyebrow="Project framework" title="What to discuss" text="These topics help clarify the direction of a custom apparel project." />
          <div className="mt-12 grid grid-cols-4 border-t border-line max-md:grid-cols-2 max-sm:grid-cols-1">
            {steps.map(({ number, title, text, graphic }, index) => (
              <article className={`min-h-[300px] border-r border-line py-7 pr-7 max-md:pr-4 ${index > 0 ? 'pl-7 max-md:pl-4' : ''} ${index === 1 ? 'max-md:border-r-0' : ''} ${index === 2 ? 'max-md:pl-0' : ''} last:border-r-0 max-sm:min-h-[220px] max-sm:border-r-0 max-sm:pl-0`} key={number}>
                <span className="text-xs font-bold text-casual-orange">{number}</span>
                <svg className="mt-10 mb-5 block h-12 w-12 text-casual-orange [&_*]:fill-none [&_*]:stroke-current [&_*]:[stroke-width:1.5] [&_*]:[stroke-linecap:round] [&_*]:[stroke-linejoin:round]" viewBox="0 0 40 40" aria-hidden="true">{graphic}</svg>
                <h3 className="mb-3 font-display text-[25px] font-normal">{title}</h3>
                <p className="leading-[1.6] text-[#666]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-[104px] max-lg:py-20 max-md:py-16">
        <div className={container}>
          <SectionHeading eyebrow="Illustrative workflow" title="A focused buyer journey." />
          <ol className="mt-12 grid grid-cols-4 border-t border-line max-md:grid-cols-2 max-sm:grid-cols-1">
            {journey.map(([number, title, text], index) => (
              <li className={`min-h-[230px] border-r border-line py-7 pr-7 max-md:pr-4 ${index > 0 ? 'pl-7 max-md:pl-4' : ''} ${index === 1 ? 'max-md:border-r-0' : ''} ${index === 2 ? 'max-md:pl-0' : ''} last:border-r-0 max-sm:min-h-[180px] max-sm:border-r-0 max-sm:pl-0`} key={number}>
                <span className="text-xs font-bold text-casual-orange">{number}</span>
                <h3 className="mt-[46px] mb-2.5 font-display text-[23px] font-normal max-sm:mt-7">{title}</h3>
                <p className="leading-[1.55] text-[#666]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-y border-line bg-paper">
        <div className={`${container} flex min-h-[210px] items-center justify-between max-md:min-h-[250px] max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-6`}>
          <div><span className="inline-block text-[11px] font-semibold tracking-[.14em] text-casual-orange uppercase">Prepare your brief</span><h2 className="mt-3 mb-0 font-display text-[clamp(42px,4.5vw,58px)] leading-[1.04] font-normal">Ready to discuss a custom project?</h2></div>
          <a className="inline-flex min-h-[52px] items-center justify-center gap-4 bg-casual-orange px-[22px] text-sm font-semibold text-white no-underline hover:bg-casual-dark-orange" href="/contact">Start an Inquiry <ArrowIcon /></a>
        </div>
      </section>
    </main>
  )
}
