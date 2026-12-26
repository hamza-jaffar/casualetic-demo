import ArrowIcon from "../components/ArrowIcon";
import SectionHeading from "../components/SectionHeading";
import heroSports from "../assets/hero-sports.jpg";
import soccer from "../assets/soccer.jpg";
import basketball from "../assets/basketball.jpg";
import baseball from "../assets/baseball.jpg";
import football from "../assets/football.jpg";
import manufacturing from "../assets/manufacturing.jpg";
import reviewSports from "../assets/review-sports.jpg";
import tracksuit from "../assets/tracksuit.jpg";

const categories = [
  {
    id: "soccer",
    number: "01",
    title: "Soccer Uniforms",
    text: "Teamwear concepts built around club colors, crests, and player numbering.",
    image: soccer,
  },
  {
    id: "basketball",
    number: "02",
    title: "Basketball Uniforms",
    text: "Custom jersey and team kit directions for clubs, leagues, and apparel brands.",
    image: basketball,
  },
  {
    id: "baseball",
    number: "03",
    title: "Baseball Uniforms",
    text: "Baseball uniform concepts for teams seeking a coordinated identity.",
    image: baseball,
  },
  {
    id: "football",
    number: "04",
    title: "American Football",
    text: "Custom jersey directions shaped around team branding and player requirements.",
    image: football,
  },
];

const container =
  "mx-auto w-[calc(100%-2rem)] max-w-[1280px] md:w-[calc(100%-4rem)]";
const section = "py-[104px] max-lg:py-20 max-md:py-16";
const primaryButton =
  "inline-flex min-h-[52px] items-center justify-center gap-4 border border-transparent bg-casual-orange px-[22px] text-sm font-semibold text-white no-underline transition hover:-translate-y-0.5 hover:bg-casual-dark-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-casual-orange";

export default function Home() {
  return (
    <main>
      <section className="relative min-h-[690px] overflow-hidden bg-casual-deep text-white max-md:min-h-[640px]">
        <div
          className={`${container} relative grid min-h-[690px] grid-cols-[46%_54%] items-stretch max-lg:grid-cols-[52%_48%] max-md:flex max-md:min-h-[640px] max-md:items-center`}
        >
          <div className="relative z-10 max-w-[620px] self-center py-16 pr-12 max-md:py-16 max-md:pr-0">
            <span className="inline-block text-[11px] leading-[1.3] font-semibold tracking-[.14em] text-[#ff9a62] uppercase">
              Casualetic · Custom teamwear
            </span>
            <h1 className="mt-6 mb-5 max-w-[540px] font-display text-[clamp(54px,5.3vw,76px)] leading-[1.02] font-normal tracking-[-.045em] max-md:text-[clamp(50px,12vw,68px)]">
              Made for your
              <br />
              <em className="text-[#f58b52]">team’s identity.</em>
            </h1>
            <p className="mb-8 max-w-[440px] text-base leading-[1.75] text-[#d4d4d0]">
              Custom sports uniforms for clubs, teams, and apparel businesses.
              Share your brief and start a focused conversation about your next
              kit.
            </p>
            <div className="flex flex-wrap gap-3 max-md:flex-col">
              <a className={`${primaryButton} max-md:w-full`} href="/contact">
                Request a Quote <ArrowIcon />
              </a>
              <a
                className="inline-flex min-h-[52px] items-center justify-center gap-4 border border-white/50 bg-transparent px-[22px] text-sm font-semibold text-white no-underline transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9a62] max-md:w-full"
                href="/products"
              >
                Explore Sportswear
              </a>
            </div>
          </div>
          <div className="relative min-w-0 before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-px before:bg-white/10 max-md:absolute max-md:inset-y-0 max-md:-right-4 max-md:-left-4 max-md:z-0">
            <div
              className="absolute inset-0 z-10 hidden bg-gradient-to-r from-casual-deep/95 via-casual-deep/80 to-casual-deep/55 max-md:block"
              aria-hidden="true"
            />
            <img
              className="h-full w-full object-cover grayscale-[.15] contrast-[1.05] max-md:object-[60%_center]"
              src={heroSports}
              alt="Illustrative photo of an athlete wearing a soccer uniform"
            />
            <div className="absolute right-0 bottom-0 z-20 w-[248px] bg-paper px-5 py-[17px] text-casual-black">
              <span className="block text-[10px] tracking-[.12em] text-muted uppercase">
                Illustrative image
              </span>
              <strong className="mt-1 block font-display text-xl font-normal">
                Teamwear, your way.
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className={`${section} bg-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="The collection"
            title="Made for the matchday."
            text="Explore custom uniform categories for teams, clubs, and apparel businesses."
          />
          <div className="mt-12 grid grid-cols-4 gap-[18px] max-lg:grid-cols-2 max-md:grid-cols-1">
            {categories.map((item) => (
              <article key={item.id}>
                <a
                  className="block text-casual-black no-underline"
                  href={`/products#${item.id}`}
                >
                  <div className="relative h-[330px] overflow-hidden bg-[#e8e7e2] max-lg:h-[300px] max-md:h-[280px] max-sm:h-[340px]">
                    <img
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.025]"
                      src={item.image}
                      alt=""
                    />
                    <span className="absolute bottom-3.5 left-3.5 text-[11px] font-medium tracking-[.12em] text-white">
                      {item.number}
                    </span>
                  </div>
                  <div className="flex flex-col pt-[18px]">
                    <h3 className="mb-2 font-display text-[25px] leading-[1.12] font-normal max-md:text-2xl">
                      {item.title}
                    </h3>
                    <p className="min-h-[74px] text-sm leading-[1.6] text-[#666]">
                      {item.text}
                    </p>
                    <span className="mt-2.5 inline-flex items-center gap-2 text-xs font-semibold">
                      Discuss this category <ArrowIcon />
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${section} bg-[#efeee9]`}>
        <div
          className={`${container} grid grid-cols-[minmax(0,48%)_minmax(0,1fr)] items-center max-lg:grid-cols-[minmax(0,44%)_minmax(0,1fr)] max-md:grid-cols-1`}
        >
          <div className="relative h-[620px] max-md:h-[420px]">
            <img
              className="h-full w-full object-cover"
              src={manufacturing}
              alt="Illustrative close-up of apparel being sewn"
            />
            <span className="absolute bottom-4 left-4 bg-casual-deep/75 px-2.5 py-[7px] text-[10px] tracking-[.1em] text-white uppercase">
              Illustrative image
            </span>
          </div>
          <div className="min-w-0 py-[52px] pl-16 max-lg:pl-10 max-md:pt-12 max-md:pl-0">
            <SectionHeading
              eyebrow="A considered process"
              title="Start with the details that make it yours."
              text="Every project begins with a conversation about the team, the brief, and the product requirements."
            />
            <ul className="my-9 border-t border-[#d7d7d2]">
              {[
                [
                  "01",
                  "Brand direction",
                  "Discuss team colors, identity, logos, and design references.",
                ],
                [
                  "02",
                  "Product requirements",
                  "Share garment type, quantities, sizing, and destination.",
                ],
                [
                  "03",
                  "Project alignment",
                  "Align product details and order requirements before moving forward.",
                ],
              ].map(([number, title, text]) => (
                <li
                  className="grid grid-cols-[56px_1fr] gap-4 border-b border-[#d7d7d2] py-[18px]"
                  key={number}
                >
                  <span className="text-xs font-bold text-casual-orange">
                    {number}
                  </span>
                  <div>
                    <p className="block font-medium italic text-base">{title}</p>
                    <p className="mt-1 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              className={`${primaryButton} bg-casual-black hover:border-casual-orange hover:bg-casual-orange`}
              href="/customization"
            >
              Explore Customization <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className={`${section} bg-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Your project"
            title="From first brief to clear next steps."
          />
          <ol className="mt-12 grid grid-cols-4 border-t border-line max-md:grid-cols-2 max-sm:grid-cols-1">
            {[
              [
                "01",
                "Share the brief",
                "Tell us the product, team, quantity range, and destination.",
              ],
              [
                "02",
                "Discuss details",
                "Review design references, sizing, and project requirements.",
              ],
              [
                "03",
                "Confirm the project",
                "Agree on the relevant order details for the next stage.",
              ],
              [
                "04",
                "Move forward",
                "Continue with the manufacturing discussion and next steps.",
              ],
            ].map(([number, title, text], index) => (
              <li
                className={`min-h-[230px] border-r border-line py-7 pr-7 max-md:pr-4 ${index > 0 ? "pl-7 max-md:pl-4" : ""} ${index === 1 ? "max-md:border-r-0" : ""} ${index === 2 ? "max-md:pl-0" : ""} last:border-r-0 max-sm:min-h-[180px] max-sm:border-r-0 max-sm:pl-0`}
                key={number}
              >
                <span className="text-xs font-bold text-casual-orange">
                  {number}
                </span>
                <h3 className="mt-[46px] mb-2.5 font-display text-[23px] font-normal max-sm:mt-7">
                  {title}
                </h3>
                <p className="leading-[1.55] text-[#666]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${section} bg-casual-deep text-white`}>
        <div
          className={`${container} grid grid-cols-[.72fr_1fr] items-end gap-12 max-md:grid-cols-1`}
        >
          <SectionHeading
            eyebrow="Custom Reviews"
            title="A place for real project feedback."
            text="Chat, image, and video formats are ready for genuine feedback when it is available. The samples shown are demonstrative only."
          />
          <div className="grid min-w-0 grid-cols-2 gap-4 max-sm:grid-cols-1">
            <article className="relative min-h-[330px] bg-white px-6 pt-[76px] pb-6 text-casual-black max-sm:min-h-[300px]">
              <span className="absolute top-4 left-4 bg-casual-orange px-2 py-[7px] text-[10px] font-bold tracking-[.08em] text-white uppercase">
                Demo chat
              </span>
              <p className="text-xl leading-[1.45]">
                “The design direction was clear and easy to discuss.”
              </p>
              <div className="absolute right-6 bottom-6 left-6 flex justify-between border-t border-line pt-3 text-xs">
                Project inquiry{" "}
                <span className="text-casual-orange">Sample</span>
              </div>
            </article>
            <article className="relative min-h-[330px] max-sm:min-h-[300px]">
              <span className="absolute top-4 left-4 z-10 bg-casual-orange px-2 py-[7px] text-[10px] font-bold tracking-[.08em] text-white uppercase">
                Demo image
              </span>
              <img
                className="h-full w-full object-cover"
                src={reviewSports}
                alt="Sample sports teamwear concept"
              />
            </article>
          </div>
          <a
            className="inline-flex min-h-[52px] items-center justify-center gap-4 justify-self-start bg-white px-[22px] text-sm font-semibold text-casual-black no-underline hover:bg-paper max-md:col-span-1"
            href="/reviews"
          >
            View Custom Reviews <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="bg-[#242424] text-white">
        <div
          className={`${container} grid min-h-[420px] grid-cols-[44%_56%] items-center max-lg:grid-cols-[48%_52%] max-md:grid-cols-1`}
        >
          <div className="py-16 pr-16 max-md:pr-0">
            <span className="inline-block text-[11px] font-semibold tracking-[.14em] text-[#ff9a62] uppercase">
              Secondary category
            </span>
            <h2 className="mt-4 mb-4 font-display text-[clamp(48px,5vw,68px)] leading-[1.02] font-normal">
              Tracksuits for coordinated teamwear.
            </h2>
            <p className="mb-7 max-w-[520px] leading-[1.65] text-[#c7c7c4]">
              Discuss matching training and team tracksuit concepts alongside
              your broader apparel requirements.
            </p>
            <a className={primaryButton} href="/products#tracksuits">
              Explore Tracksuits <ArrowIcon />
            </a>
          </div>
          <img
            className="h-[420px] w-full object-cover max-md:h-[360px]"
            src={tracksuit}
            alt="Illustrative coordinated tracksuit set"
          />
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div
          className={`${container} flex min-h-[210px] items-center justify-between max-md:min-h-[250px] max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-6`}
        >
          <div>
            <span className="inline-block text-[11px] font-semibold tracking-[.14em] text-casual-orange uppercase">
              Start a project
            </span>
            <h2 className="mt-3 mb-0 font-display text-[clamp(42px,4.5vw,58px)] leading-[1.04] font-normal">
              Have a custom apparel brief?
            </h2>
          </div>
          <a className={primaryButton} href="/contact">
            Discuss Your Project <ArrowIcon />
          </a>
        </div>
      </section>
    </main>
  );
}
