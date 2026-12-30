import { ArrowRight } from 'lucide-react';

export function HomepageSections() {
  return (
    <>
      <footer id="contact" className="scroll-mt-[100px] bg-[#181915] px-[max(32px,calc((100vw_-_1360px)/2))] pt-[72px] pb-6 text-[#f0f0e9] max-[640px]:px-[22px] max-[640px]:pt-14 max-[640px]:pb-[22px]">
        <div className="grid grid-cols-2 gap-[50px] pb-[70px] max-[640px]:grid-cols-1 max-[640px]:gap-11 max-[640px]:pb-11">
          <div>
            <a className="text-[26px] font-extrabold tracking-[0.16em] text-[#f0f0e9] no-underline" href="#home">RESONEX<span className="text-[#d1dc91]">.</span></a>
            <p className="text-xs text-[#a0a194]">Sound that brings you closer.</p>
            <form className="mt-[35px] max-w-[380px]" onSubmit={(event) => event.preventDefault()}>
              <label className="mb-3 block text-[10px] text-[#a0a194]" htmlFor="footer-email">Notes from our world. Nothing more.</label>
              <div className="flex border-b border-[#66675b]">
                <input className="w-full min-w-0 border-0 bg-transparent py-[13px] text-xs text-[#f0f0e9] outline-none placeholder:text-[#a0a194]" id="footer-email" type="email" placeholder="Your email address" aria-label="Your email address" />
                <button className="grid w-10 shrink-0 place-items-center border-0 bg-transparent text-[#d1dc91]" type="submit" aria-label="Subscribe"><ArrowRight size={17} /></button>
              </div>
            </form>
          </div>
          <div className="grid w-full max-w-[400px] grid-cols-2 justify-self-end gap-7 max-[640px]:justify-self-start">
            <div className="flex flex-col items-start gap-[13px]">
              <strong className="mb-2 font-mono text-[8px] tracking-[0.14em] text-[#a0a194]">EXPLORE</strong>
              <a className="text-[11px] text-[#e2e2d9] no-underline hover:text-[#d1dc91]" href="#shop">Shop all</a>
              <a className="text-[11px] text-[#e2e2d9] no-underline hover:text-[#d1dc91]" href="#collections">Collections</a>
              <a className="text-[11px] text-[#e2e2d9] no-underline hover:text-[#d1dc91]" href="#about">Our story</a>
              <a className="text-[11px] text-[#e2e2d9] no-underline hover:text-[#d1dc91]" href="#journal">Journal</a>
            </div>
            <div className="flex flex-col items-start gap-[13px]">
              <strong className="mb-2 font-mono text-[8px] tracking-[0.14em] text-[#a0a194]">HERE TO HELP</strong>
              <a className="text-[11px] text-[#e2e2d9] no-underline hover:text-[#d1dc91]" href="#support">Support</a>
              <a className="text-[11px] text-[#e2e2d9] no-underline hover:text-[#d1dc91]" href="#shipping">Shipping &amp; returns</a>
              <a className="text-[11px] text-[#e2e2d9] no-underline hover:text-[#d1dc91]" href="#warranty">Warranty</a>
              <a className="text-[11px] text-[#e2e2d9] no-underline hover:text-[#d1dc91]" href="#contact">Contact</a>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-[18px] border-t border-[#414239] pt-[22px] font-mono text-[8px] tracking-[0.1em] text-[#8f9084] max-[640px]:flex-col max-[640px]:items-start">
          <span>© 2026 RESONEX AUDIO</span>
          <span>DESIGNED TO BE HEARD.</span>
          <div className="flex gap-5">
            <a className="text-[#a5a699] no-underline hover:text-[#d1dc91]" href="#privacy">PRIVACY</a>
            <a className="text-[#a5a699] no-underline hover:text-[#d1dc91]" href="#terms">TERMS</a>
            <a className="text-[#a5a699] no-underline hover:text-[#d1dc91]" href="#instagram">INSTAGRAM ↗</a>
          </div>
        </div>
      </footer>
    </>
  );
}
