import logo from '../assets/logo.jpeg'

export default function Footer() {
  return (
    <footer className="bg-casual-deep pt-[72px] text-white">
      <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1280px] grid-cols-[2fr_1fr_1fr_1.35fr] gap-12 pb-16 md:w-[calc(100%-4rem)] max-md:grid-cols-2 max-sm:grid-cols-1">
        <div className="max-md:col-span-2 max-sm:col-span-1">
          <a className="inline-flex items-center gap-2.5 font-display text-xl tracking-[.04em] text-white no-underline" href="/" aria-label="Casualetic home">
            <img className="h-[72px] w-[72px] rounded-full object-cover" src={logo} alt="" />
            <span>CASUALETIC</span>
          </a>
          <p className="mt-[18px] max-w-[260px] leading-[1.6] text-[#aaa]">Custom apparel for teams, clubs, and B2B apparel businesses.</p>
        </div>
        <div>
          <h2 className="mt-2 mb-5 text-[11px] tracking-[.16em] text-[#777] uppercase">Sportswear</h2>
          <a className="my-[11px] block text-sm text-[#ddd] no-underline hover:text-casual-orange" href="/products#soccer">Soccer Uniforms</a>
          <a className="my-[11px] block text-sm text-[#ddd] no-underline hover:text-casual-orange" href="/products#basketball">Basketball Uniforms</a>
          <a className="my-[11px] block text-sm text-[#ddd] no-underline hover:text-casual-orange" href="/products#baseball">Baseball Uniforms</a>
          <a className="my-[11px] block text-sm text-[#ddd] no-underline hover:text-casual-orange" href="/products#football">American Football</a>
        </div>
        <div>
          <h2 className="mt-2 mb-5 text-[11px] tracking-[.16em] text-[#777] uppercase">Company</h2>
          <a className="my-[11px] block text-sm text-[#ddd] no-underline hover:text-casual-orange" href="/customization">Customization</a>
          <a className="my-[11px] block text-sm text-[#ddd] no-underline hover:text-casual-orange" href="/reviews">Custom Reviews</a>
          <a className="my-[11px] block text-sm text-[#ddd] no-underline hover:text-casual-orange" href="/contact">Contact Us</a>
          <a className="my-[11px] block text-sm text-[#ddd] no-underline hover:text-casual-orange" href="/privacy">Privacy Policy</a>
        </div>
        <div className="max-md:col-span-2 max-sm:col-span-1">
          <h2 className="mt-2 mb-5 text-[11px] tracking-[.16em] text-[#777] uppercase">Inquiries</h2>
          <p className="text-sm leading-[1.5] text-[#aaa]">[Email Address]</p>
          <p className="text-sm leading-[1.5] text-[#aaa]">[Phone / WhatsApp]</p>
          <p className="text-sm leading-[1.5] text-[#aaa]">[Business Address]</p>
        </div>
      </div>
      <div className="mx-auto flex min-h-[70px] w-[calc(100%-2rem)] max-w-[1280px] items-center justify-between border-t border-[#333] text-xs text-[#777] md:w-[calc(100%-4rem)] max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-1">
        <span>© {new Date().getFullYear()} Casualetic</span>
        <span>[Company legal details]</span>
      </div>
    </footer>
  )
}
