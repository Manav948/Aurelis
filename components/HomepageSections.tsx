import { ArrowRight, ArrowUpRight, Play, Plus } from 'lucide-react';

const products = [
  { name: 'Studio One', category: 'Wireless headphones', price: '$249', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=90', tone: 'warm' },
  { name: 'Air Buds Pro', category: 'True wireless audio', price: '$179', image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=90', tone: 'cool' },
  { name: 'Studio Max', category: 'Over-ear headphones', price: '$329', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=90', tone: 'light' },
];

const journal = [
  { date: 'FIELD NOTES · 04.18.26', title: 'The art of hearing more', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=85' },
  { date: 'DESIGN JOURNAL · 03.29.26', title: 'Made for the in-between', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=85' },
];

const sectionPadding = 'px-[max(32px,calc((100vw_-_1360px)/2))] py-[clamp(72px,9vw,138px)] max-[640px]:px-5 max-[640px]:py-[70px]';
const kickerClass = 'mb-7 flex items-center gap-2.5 font-mono text-[9px] font-medium leading-[1.5] tracking-[0.16em] text-[#77796f] uppercase';
const headingClass = 'm-0 text-[clamp(3rem,6.5vw,6.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.075em]';
const outlineClass = 'text-transparent [-webkit-text-stroke:1px_#74766b]';
const linkClass = 'mt-[27px] inline-flex items-center gap-4 border-b border-[#aeb09f] pb-[9px] text-[11px] font-semibold text-[#24251f] no-underline transition-[gap] duration-200 hover:gap-[23px] motion-reduce:transition-none';

function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className={kickerClass}>
      <span className="size-1.5 shrink-0 rounded-full bg-[#a5b36b]" aria-hidden="true" />
      {children}
    </p>
  );
}

export function HomepageSections() {
  return (
    <>
      <section id="features" className={'scroll-mt-[100px] grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-[clamp(40px,8vw,130px)] bg-[#f4f4f0] ' + sectionPadding + ' max-[900px]:grid-cols-1 max-[900px]:gap-[42px]'}>
        <div>
          <SectionKicker>THE DETAILS MAKE THE DIFFERENCE</SectionKicker>
          <h2 className={headingClass}>Powerful sound.<br /><em className={outlineClass + ' not-italic'}>Anywhere.</em></h2>
          <p className="mt-7 mb-7 max-w-[390px] text-sm leading-[1.85] text-[#6d6f66]">
            From your first track of the morning to the last train home, hear every layer exactly as it was meant to be heard.
          </p>
          <ul className="m-0 list-none border-t border-[#d8d9d1] p-0">
            {[
              ['01', 'Adaptive noise control', 'Your world, on your terms.'],
              ['02', 'Balanced by design', 'Rich detail. Natural clarity.'],
              ['03', 'All-day listening', 'Up to 40 hours of battery life.'],
            ].map(([number, title, detail]) => (
              <li className="grid grid-cols-[32px_1fr_18px] items-center gap-[14px] border-b border-[#d8d9d1] py-[17px]" key={number}>
                <span className="font-mono text-[10px] text-[#929488]">{number}</span>
                <div className="grid gap-[5px]">
                  <strong className="text-xs font-semibold">{title}</strong>
                  <small className="text-[11px] text-[#85877c]">{detail}</small>
                </div>
                <ArrowUpRight size={17} className="text-[#77796f]" aria-hidden="true" />
              </li>
            ))}
          </ul>
          <a className={linkClass} href="#collections">Explore the technology <ArrowRight size={16} /></a>
        </div>

        <div className="relative grid min-h-[560px] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_52%_42%,#e0e0d9,#c6c7bf_52%,#e9e9e3_80%)] max-[900px]:min-h-[450px] max-[640px]:min-h-[340px]">
          <div className="absolute aspect-square w-3/4 rounded-full border border-[rgba(40,42,34,0.12)]" aria-hidden="true" />
          <img className="relative z-[1] h-[520px] w-[95%] object-contain [mix-blend-mode:multiply] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:rotate-[-2deg] hover:scale-[1.045] max-[900px]:h-[420px] max-[640px]:h-[330px] motion-reduce:transition-none" src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1300&q=90" alt="Minimal wireless earbuds and charging case" loading="lazy" />
          <div className="absolute top-6 right-6 z-[2] grid size-12 place-items-center rounded-full border border-[rgba(24,25,21,0.25)] text-[#24251f]">
            <Play size={16} fill="currentColor" aria-hidden="true" />
          </div>
          <span className="absolute bottom-6 left-[26px] font-mono text-[8px] tracking-[0.15em] text-[#6e7065]">RESONEX AUDIO LAB · 001</span>
          <div className="absolute right-[25px] bottom-[22px] grid gap-[5px] text-right">
            <strong className="text-[19px] tracking-[-0.04em]">24 bit</strong>
            <span className="font-mono text-[7px] tracking-[0.1em] text-[#6e7065]">HIGH-RESOLUTION AUDIO</span>
          </div>
        </div>
      </section>

      <section id="collections" className={'scroll-mt-[100px] bg-[#e8e9e3] ' + sectionPadding}>
        <div className="mb-[42px] flex items-end justify-between gap-7 max-[640px]:mb-7 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-2.5">
          <div>
            <SectionKicker>CURATED FOR YOUR EVERYDAY</SectionKicker>
            <h2 className={headingClass + ' text-[clamp(2.7rem,5.5vw,5.6rem)]'}>Elite tech <em className={outlineClass + ' not-italic'}>collection</em></h2>
          </div>
          <a className={linkClass + ' mb-[5px] shrink-0 max-[640px]:mt-3'} href="#shop">View all products <ArrowRight size={16} /></a>
        </div>
        <div id="shop" className="grid grid-cols-3 gap-4 max-[640px]:grid-cols-1 max-[640px]:gap-[30px]">
          {products.map((product, index) => (
            <article className="group min-w-0" key={product.name}>
              <div className={'relative grid h-[clamp(270px,34vw,490px)] place-items-center overflow-hidden ' + (product.tone === 'warm' ? 'bg-[#e2e0d8]' : product.tone === 'cool' ? 'bg-[#d9dbd7]' : 'bg-[#f4f4f0]')}>
                <span className="absolute top-[18px] left-[18px] z-[1] font-mono text-[8px] tracking-[0.12em] text-[#77796f]">0{index + 1} / RESONEX</span>
                <button className="absolute top-3 right-3 z-[2] grid size-[34px] place-items-center rounded-full border border-[#c9cac1] bg-transparent text-[#262720] transition-colors duration-200 hover:bg-[#20211c] hover:text-[#f4f4f0]" type="button" aria-label={'Add ' + product.name + ' to bag'}>
                  <Plus size={18} />
                </button>
                <img className="h-[82%] w-[90%] object-contain [mix-blend-mode:multiply] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:rotate-[-2deg] group-hover:scale-[1.07] max-[640px]:h-[360px] motion-reduce:transition-none" src={product.image} alt={product.name} loading="lazy" />
                <span className="absolute bottom-[15px] left-4 flex translate-y-[5px] items-center gap-2 font-mono text-[8px] tracking-[0.1em] text-[#66685e] opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 max-[640px]:translate-y-0 max-[640px]:opacity-100 motion-reduce:transition-none">
                  DISCOVER PRODUCT <ArrowUpRight size={13} />
                </span>
              </div>
              <div className="flex justify-between gap-3 px-px pt-[17px]">
                <div>
                  <h3 className="mb-[6px] text-sm font-semibold">{product.name}</h3>
                  <p className="m-0 text-[11px] text-[#77796f]">{product.category}</p>
                </div>
                <span className="text-xs">{product.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="scroll-mt-[100px] grid min-h-[650px] grid-cols-2 bg-[#191a16] text-[#f3f3ed] max-[900px]:min-h-[540px] max-[640px]:grid-cols-1">
        <div className="relative min-h-[520px] overflow-hidden max-[900px]:min-h-[440px] max-[640px]:min-h-[300px]">
          <img className="absolute inset-0 size-full object-cover saturate-[0.55]" src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=90" alt="" loading="lazy" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,18,15,0.05),rgba(17,18,15,0.18))]" />
        </div>
        <div className="flex flex-col items-start justify-center p-[clamp(44px,8vw,125px)] max-[900px]:p-11 max-[640px]:px-6 max-[640px]:py-[60px]">
          <SectionKicker>OUR PHILOSOPHY</SectionKicker>
          <h2 className={headingClass + ' text-[clamp(3.2rem,6vw,6.2rem)]'}>Less noise.<br /><em className={outlineClass + ' not-italic [-webkit-text-stroke-color:#999b8c]'}>More meaning.</em></h2>
          <p className="mt-[30px] mb-0 max-w-[400px] text-[13px] leading-[1.9] text-[#b5b6ab]">We believe the best technology doesn&apos;t ask for your attention. It gives it back. Thoughtful materials, considered form, and sound that lets you feel more of what matters.</p>
          <a className={linkClass + ' mt-8 border-[#5e6055] text-[#f3f3ed]'} href="#journal">The Resonex point of view <ArrowRight size={16} /></a>
          <span className="mt-[70px] font-mono text-[8px] tracking-[0.15em] text-[#85877a] max-[640px]:mt-[42px]">DESIGNED FOR THE WAY YOU LISTEN.</span>
        </div>
      </section>

      <section className="scroll-mt-[100px] bg-[#f4f4f0] px-6 py-[clamp(80px,11vw,160px)] text-center max-[640px]:px-5 max-[640px]:py-20">
        <SectionKicker>LISTENERS, NOT JUST USERS</SectionKicker>
        <div className="h-[72px] font-serif text-[100px] leading-[0.9] text-[#c0c7a0]">“</div>
        <blockquote className="mx-auto my-5 mb-9 max-w-[960px] text-[clamp(2.2rem,5vw,5.4rem)] font-semibold uppercase leading-[1.02] tracking-[-0.065em] max-[640px]:text-[clamp(2rem,9vw,3.7rem)]">
          It feels like hearing my favorite album <em className={outlineClass + ' not-italic [-webkit-text-stroke-color:#989a8e]'}>for the first time again.</em>
        </blockquote>
        <div className="flex items-center justify-center gap-3 text-left">
          <span className="grid size-[38px] place-items-center rounded-full bg-[#d9ddc7] font-mono text-[10px]">AM</span>
          <div className="grid gap-1">
            <strong className="text-[11px]">Alex Morgan</strong>
            <span className="text-[10px] text-[#77796f]">Independent music producer</span>
          </div>
          <div className="ml-6 text-[11px] tracking-[0.15em] text-[#8b9858]">★★★★★</div>
        </div>
      </section>

      <section id="journal" className={'scroll-mt-[100px] bg-[#e8e9e3] ' + sectionPadding}>
        <div className="mb-[42px] flex items-end justify-between gap-7 max-[640px]:mb-7 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-2.5">
          <div>
            <SectionKicker>STORIES FROM OUR WORLD</SectionKicker>
            <h2 className={headingClass + ' text-[clamp(2.7rem,5.5vw,5.6rem)]'}>In good <em className={outlineClass + ' not-italic'}>company.</em></h2>
          </div>
          <a className={linkClass + ' mb-[5px] shrink-0 max-[640px]:mt-3'} href="#journal">Visit the journal <ArrowRight size={16} /></a>
        </div>
        <div className="grid grid-cols-2 gap-[22px] max-[640px]:grid-cols-1 max-[640px]:gap-8">
          {journal.map((story, index) => (
            <a className="group text-[#20211c] no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8b9858] focus-visible:outline-offset-4" href="#journal" key={story.title}>
              <div className="relative h-[clamp(230px,31vw,440px)] overflow-hidden bg-[#d4d5cd]">
                <img className="size-full object-cover saturate-[0.65] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04] motion-reduce:transition-none" src={story.image} alt="" loading="lazy" />
                <span className="absolute right-4 bottom-4 flex items-center gap-3 font-mono text-[9px] text-[#f4f4f0]">0{index + 1} <ArrowUpRight size={15} /></span>
              </div>
              <p className="mt-[18px] mb-2 font-mono text-[8px] tracking-[0.12em] text-[#77796f]">{story.date}</p>
              <h3 className="m-0 text-[clamp(1.5rem,2.7vw,2.7rem)] font-semibold tracking-[-0.055em]">{story.title}</h3>
            </a>
          ))}
        </div>
      </section>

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
