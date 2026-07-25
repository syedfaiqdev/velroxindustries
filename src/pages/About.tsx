const aboutImages = {
  hero: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=90",
  mma: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1400&q=90",
  moto: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=90",
  sport: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1400&q=90",
  leather: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&w=1400&q=90",
  stitch: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?auto=format&fit=crop&w=1400&q=90",
};

const stats = [
  { value: "3", label: "Core Divisions" },
  { value: "10+", label: "Low MOQ Options" },
  { value: "OEM", label: "Private Label" },
  { value: "B2B", label: "Export Buyers" },
];

const products = [
  {
    number: "01",
    title: "Sportswear and Teamwear",
    image: aboutImages.mma,
    desc: "MMA gloves, boxing gloves, fight shorts, rash guards, BJJ gis, training pads and custom fightwear for private-label brands.",
    tags: ["Fightwear", "Gloves", "Training Pads", "Custom Branding"],
  },
  {
    number: "02",
    title: "Gloves",
    image: aboutImages.moto,
    desc: "Motorcycle jackets, racing gloves, touring gloves, riding pants, leather suits and protective riding apparel.",
    tags: ["Leather Gear", "Riding Gloves", "Racing Suits", "Panel Control"],
  },
  {
    number: "03",
    title: "Jackets",
    image: aboutImages.sport,
    desc: "Gym wear, teamwear, tracksuits, hoodies, sublimated kits, uniforms and branded apparel for clubs, teams and brands.",
    tags: ["Teamwear", "Gym Wear", "Tracksuits", "Sublimation"],
  },
];

const process = [
  { n: "01", title: "Send the Idea", text: "Share product photos, sample images or technical details." },
  { n: "02", title: "Lock the Specs", text: "Confirm material, color, logo, size range and quantity." },
  { n: "03", title: "Develop the Sample", text: "We prepare the sample for your review and approval." },
  { n: "04", title: "Approve Branding", text: "Approve logo position, packaging and order specifications." },
  { n: "05", title: "Move to Export", text: "Bulk manufacturing, finishing, packing and export prep." },
];

const reasons = [
  { title: "Built for B2B Buyers", text: "We work with importers, distributors, brands, gyms, clubs and wholesale buyers that need custom OEM production." },
  { title: "Low MOQ Support", text: "Trial orders can start from 10 pieces on selected products. Scale up as your brand grows." },
  { title: "Private-Label Ready", text: "Custom logos, woven labels, tags, colors, materials, sizing, packaging — all to your spec." },
  { title: "Samples Before Bulk", text: "Check quality, sizing, material, logo placement and packaging before committing to bulk." },
];

const trust = [
  "OEM and private-label manufacturing in Sialkot",
  "In-house factory production for gear and apparel",
  "Low MOQ available on selected custom products",
  "Samples available before bulk manufacturing",
  "Custom packaging, tags, labels and logo printing",
  "Worldwide export — USA and Europe focus",
];

const faqs = [
  { q: "What does Velrox Industries manufacture?", a: "MMA gear, boxing gloves, fightwear, motorcycle gear, leather riding apparel, sportswear, gym wear, teamwear and custom branded apparel." },
  { q: "Where is Velrox Industries located?", a: "Based in Sialkot, Pakistan — a globally recognized manufacturing city for sports goods, gloves, leather products and export apparel." },
  { q: "Who does Velrox work with?", a: "B2B buyers: brands, importers, distributors, gyms, clubs, teams, wholesalers and private-label businesses worldwide." },
  { q: "Does Velrox offer private labeling?", a: "Yes. Custom logos, labels, tags, packaging, colors, materials, sizing and full product specifications — all handled in-house." },
  { q: "Can buyers order samples first?", a: "Yes. Request samples before bulk to review quality, fit, material, branding and packaging." },
  { q: "What is the minimum order quantity?", a: "Low MOQs supported. Selected products start from 10 pieces. Final MOQ depends on product type and customization level." },
];

export default function AboutPage() {
  return (
    <main className="bg-zinc-950 text-white overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800;900&family=Bebas+Neue&family=Rajdhani:wght@600;700&display=swap');

        /* ── Font system ── */
        .f-display { font-family: 'Saira Condensed', sans-serif; font-weight: 900; }
        .f-stat    { font-family: 'Bebas Neue', sans-serif; }
        .f-label   { font-family: 'Rajdhani', sans-serif; font-weight: 700; }

        /* ── Animations ── */
        @keyframes fadeUp   { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes revealX  { from { clip-path:inset(0 100% 0 0); } to { clip-path:inset(0 0% 0 0); } }
        @keyframes zoomBg   { from { transform:scale(1.0); } to { transform:scale(1.12); } }
        @keyframes scanLine { 0%{transform:translateX(-100%);opacity:0} 15%{opacity:1} 85%{opacity:1} 100%{transform:translateX(100%);opacity:0} }
        @keyframes marquee  { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes floatA   { 0%,100%{transform:translateY(0) rotate(-0.5deg)} 50%{transform:translateY(-18px) rotate(0.5deg)} }
        @keyframes floatB   { 0%,100%{transform:translateY(0) rotate(0.5deg)} 50%{transform:translateY(14px) rotate(-0.5deg)} }
        @keyframes shimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes borderPulse { 0%,100%{border-color:rgba(220,38,38,0.25)} 50%{border-color:rgba(220,38,38,0.8)} }
        @keyframes rotateSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes counterUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideRight { from{width:0} to{width:100%} }
        @keyframes wordCycle { 0%,22%{transform:translateY(0)} 28%,50%{transform:translateY(-25%)} 56%,78%{transform:translateY(-50%)} 84%,100%{transform:translateY(-75%)} }

        .anim-fade-up   { animation: fadeUp 0.9s cubic-bezier(.2,.8,.2,1) both; }
        .anim-reveal-x  { animation: revealX 1s cubic-bezier(.2,.8,.2,1) both; }
        .anim-zoom-bg   { animation: zoomBg 14s ease-out forwards; }
        .anim-scan      { animation: scanLine 5s ease-in-out infinite; }
        .anim-marquee   { animation: marquee 26s linear infinite; }
        .anim-float-a   { animation: floatA 7s ease-in-out infinite; }
        .anim-float-b   { animation: floatB 8.5s ease-in-out infinite; }
        .anim-border    { animation: borderPulse 4s ease-in-out infinite; }
        .anim-spin      { animation: rotateSlow 22s linear infinite; }
        .anim-word      { animation: wordCycle 8s cubic-bezier(.75,0,.25,1) infinite; }

        /* ── Delay helpers ── */
        .d1{animation-delay:100ms}.d2{animation-delay:200ms}.d3{animation-delay:300ms}
        .d4{animation-delay:400ms}.d5{animation-delay:500ms}.d6{animation-delay:600ms}

        /* ── Cards ── */
        .prod-card { transition: transform 0.5s cubic-bezier(.2,.8,.2,1), border-color 0.4s; }
        .prod-card:hover { transform: translateY(-12px); border-color: rgba(220,38,38,0.7) !important; }
        .prod-card:hover img { transform: scale(1.1); }
        .prod-card img { transition: transform 0.8s cubic-bezier(.2,.8,.2,1); }

        .step-card { transition: transform 0.35s ease, background 0.35s, border-color 0.35s; }
        .step-card:hover { transform: translateX(10px); background: rgba(220,38,38,0.07); border-color: rgba(220,38,38,0.5) !important; }

        .reason-card { transition: transform 0.4s cubic-bezier(.2,.8,.2,1), border-color 0.4s, box-shadow 0.4s; }
        .reason-card:hover { transform: translateY(-8px); border-color: #DC2626 !important; box-shadow: 0 30px 60px -20px rgba(220,38,38,0.2); }

        /* ── Shimmer text ── */
        .shimmer-text {
          background: linear-gradient(90deg, #DC2626 0%, #ff6b6b 40%, #DC2626 60%, #991B1B 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        /* ── Red line grow ── */
        .redline { height: 3px; background: #DC2626; animation: slideRight 1.2s cubic-bezier(.2,.8,.2,1) both; }

        /* ── FAQ ── */
        .faq-item { border-bottom: 0.5px solid rgba(255,255,255,0.08); transition: background 0.3s; }
        .faq-item[open] { background: rgba(220,38,38,0.05); }
        .faq-item summary { cursor: pointer; list-style: none; }
        .faq-item summary::-webkit-details-marker { display: none; }
        .faq-plus { transition: transform 0.3s ease; }
        .faq-item[open] .faq-plus { transform: rotate(45deg); }

        /* ── Noise overlay ── */
        .noise::after {
          content:'';
          position:absolute;
          inset:0;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events:none;
          opacity:0.4;
        }

        /* ── Grid dots ── */
        .dots {
          background-image: radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px);
          background-size: 30px 30px;
        }

        /* ── Gallery hover ── */
        .gal-item img { transition: transform 0.7s cubic-bezier(.2,.8,.2,1), opacity 0.4s; }
        .gal-item:hover img { transform: scale(1.08); opacity: 0.9; }
        .gal-item .gal-label { transition: transform 0.4s ease; }
        .gal-item:hover .gal-label { transform: translateY(-4px); }

        /* ── Reduced motion ── */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ═══════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════ */}
      <section className="relative min-h-[100svh] overflow-hidden noise">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={aboutImages.hero} alt="Factory floor" className="anim-zoom-bg h-full w-full object-cover opacity-40" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/50" />
        <div className="absolute inset-0 dots opacity-20" />

        {/* Spinning ring */}
        <div className="anim-spin absolute -right-20 top-1/4 h-[500px] w-[500px] rounded-full border border-red-600/10 border-t-red-600/40 opacity-60 hidden xl:block" />
        <div className="anim-spin absolute -right-10 top-1/4 h-[360px] w-[360px] rounded-full border border-red-600/10 border-b-red-600/25 opacity-40 hidden xl:block" style={{animationDirection:'reverse',animationDuration:'14s'}} />

        {/* Scan line */}
        <div className="absolute top-0 left-0 right-0 h-px overflow-hidden bg-white/5">
          <div className="anim-scan h-full w-2/3 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16 grid min-h-[100svh] items-center gap-12 lg:grid-cols-[1fr_480px] py-24">

          {/* Left */}
          <div>
            <div className="anim-fade-up mb-6 inline-flex items-center gap-3 border border-red-500/30 bg-red-950/20 px-4 py-2 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-red-500" style={{boxShadow:'0 0 12px rgba(239,68,68,0.9)'}} />
              <span className="f-label text-xs tracking-[0.28em] text-red-300 uppercase">About Velrox Industries</span>
            </div>

            <h1 className="anim-reveal-x f-display text-white uppercase leading-[0.88] tracking-[-0.04em] text-5xl sm:text-6xl md:text-7xl xl:text-8xl 2xl:text-[96px]">
              We Build
              <span className="mx-3 inline-block align-bottom overflow-hidden" style={{height:'1.05em'}}>
                <span className="anim-word block shimmer-text">
                  <span className="block">Gear</span>
                  <span className="block">Labels</span>
                  <span className="block">Brands</span>
                  <span className="block">Orders</span>
                </span>
              </span>
              <br />For Serious Buyers
            </h1>

            <div className="redline anim-fade-up d3 mt-8 max-w-xs" />

            <p className="anim-fade-up d4 mt-6 max-w-2xl border-l-4 border-red-700 pl-5 text-base sm:text-lg leading-8 text-zinc-300">
              Velrox Industries is an export-focused OEM and private-label manufacturer
              based in Sialkot, Pakistan — producing MMA gear, motorcycle gear and
              sportswear for B2B buyers worldwide.
            </p>

            {/* Single clear CTA */}
            <div className="anim-fade-up d5 mt-10">
              <a
                href="/contact"
                className="f-label inline-flex min-h-[56px] items-center gap-3 bg-red-700 px-10 py-4 text-sm tracking-widest text-white uppercase transition-all duration-300 hover:bg-white hover:text-black hover:gap-5"
              >
                Request a Manufacturing Quote
                <span className="text-lg">→</span>
              </a>
              <p className="mt-4 f-label text-xs tracking-widest text-zinc-500 uppercase">No commitment · Samples available first</p>
            </div>
          </div>

          {/* Right — floating image stack */}
          <div className="relative hidden lg:block" style={{minHeight:'580px'}}>
            <div className="anim-float-a anim-border absolute top-0 right-0 w-[82%] h-[58%] overflow-hidden border border-white/10 bg-black">
              <img src={aboutImages.mma} alt="MMA gear" className="h-full w-full object-cover opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="f-label text-xs tracking-[0.24em] text-red-300 uppercase">MMA / Boxing / Fightwear</p>
                <p className="f-display text-2xl text-white uppercase leading-tight mt-1">Custom gear with buyer branding</p>
              </div>
            </div>

            <div className="anim-float-b absolute bottom-4 left-0 w-[54%] h-[46%] overflow-hidden border border-white/10 bg-black">
              <img src={aboutImages.moto} alt="Motorcycle gear" className="h-full w-full object-cover opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 f-display text-xl text-white uppercase leading-tight">Motorcycle apparel</p>
            </div>

            {/* Stat bubble */}
            <div className="anim-border absolute bottom-0 right-4 w-[280px] bg-zinc-950/90 border border-white/10 p-5 backdrop-blur-xl" style={{zIndex:10}}>
              <p className="f-label text-[10px] tracking-[0.24em] text-red-400 uppercase mb-3">Factory Snapshot</p>
              <div className="grid grid-cols-2 gap-2">
                {stats.map(s => (
                  <div key={s.label} className="border border-white/8 bg-white/[0.04] p-3">
                    <p className="f-stat text-2xl text-white">{s.value}</p>
                    <p className="f-label text-[10px] tracking-wide text-zinc-400 uppercase mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TRUST MARQUEE
      ═══════════════════════════════════════════════ */}
      <div className="relative overflow-hidden border-y border-red-900/40 bg-red-700 py-4">
        <div className="anim-marquee flex w-[200%] gap-10 whitespace-nowrap">
          {[...trust, ...trust].map((t, i) => (
            <span key={i} className="f-label flex items-center gap-10 text-sm tracking-[0.22em] text-white uppercase">
              {t}
              <span className="h-2 w-2 bg-white/60 shrink-0" />
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          WHO WE ARE — split layout
      ═══════════════════════════════════════════════ */}
      <section id="about" className="relative bg-zinc-950 px-5 sm:px-8 lg:px-12 xl:px-16 py-24 lg:py-32">
        <div className="absolute inset-0 dots opacity-10" />
        <div className="relative z-10 mx-auto max-w-[1760px] grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* Image mosaic */}
          <div className="grid grid-cols-2 gap-3 auto-rows-[200px] lg:auto-rows-[240px]">
            <div className="gal-item relative overflow-hidden row-span-2 bg-black border border-white/8">
              <img src={aboutImages.leather} alt="Material" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="gal-label absolute bottom-4 left-4 f-display text-white text-2xl uppercase leading-tight">Material Selection</p>
            </div>
            <div className="gal-item relative overflow-hidden bg-black border border-white/8">
              <img src={aboutImages.stitch} alt="Stitching" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="gal-label absolute bottom-3 left-3 f-display text-white text-xl uppercase leading-tight">Stitch Detail</p>
            </div>
            <div className="gal-item relative overflow-hidden bg-black border border-white/8">
              <img src={aboutImages.sport} alt="Sportswear" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="gal-label absolute bottom-3 left-3 f-display text-white text-xl uppercase leading-tight">Buyer Branding</p>
            </div>
          </div>

          {/* Text side */}
          <div>
            <p className="f-label text-sm tracking-[0.3em] text-red-500 uppercase mb-4">Not a Blog. A Factory Story.</p>
            <h2 className="f-display text-white uppercase leading-[0.9] text-4xl md:text-5xl xl:text-6xl tracking-[-0.03em]">
              Buyers Need a Manufacturer They Can Understand Fast
            </h2>
            <p className="mt-6 text-base leading-8 text-zinc-400 max-w-xl">
              We manufacture custom gear and apparel for brands that want their own label. Real factory. Real specs. Real samples before you commit.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {reasons.map((r, i) => (
                <article key={r.title} className={`reason-card border border-white/8 bg-white/[0.03] p-5 anim-fade-up d${i + 1}`}>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="f-display text-white uppercase text-xl leading-tight">{r.title}</h3>
                    <span className="f-stat text-red-600 text-2xl shrink-0">0{i + 1}</span>
                  </div>
                  <p className="text-sm leading-7 text-zinc-400">{r.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PRODUCT DIVISIONS
      ═══════════════════════════════════════════════ */}
      <section id="products" className="bg-black px-5 sm:px-8 lg:px-12 xl:px-16 py-24 lg:py-32">
        <div className="mx-auto max-w-[1760px]">

          {/* Header */}
          <div className="mb-14 grid lg:grid-cols-[1fr_auto] lg:items-end gap-6">
            <div>
              <p className="f-label text-sm tracking-[0.3em] text-red-500 uppercase mb-3">Product Divisions</p>
              <h2 className="f-display text-white uppercase leading-[0.9] text-4xl md:text-5xl xl:text-6xl tracking-[-0.03em]">
                Three Manufacturing Worlds. One Factory.
              </h2>
            </div>
            <p className="f-label text-sm tracking-wide text-zinc-500 uppercase max-w-xs text-right hidden lg:block">
              Explore what we make. Find where your order belongs.
            </p>
          </div>

          {/* Product cards */}
          <div className="grid gap-5 lg:grid-cols-3">
            {products.map((p, i) => (
              <article key={p.title} className={`prod-card relative min-h-[560px] overflow-hidden border border-white/8 bg-black anim-fade-up d${i + 1}`}>
                <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover opacity-65" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Number badge */}
                <div className="absolute top-5 left-5 flex h-14 w-14 items-center justify-center bg-red-700">
                  <span className="f-stat text-white text-2xl">{p.number}</span>
                </div>

                {/* Bottom content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="f-display text-white uppercase leading-tight text-4xl">{p.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">{p.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map(t => (
                      <span key={t} className="f-label border border-white/15 bg-white/8 px-3 py-1.5 text-[11px] tracking-wide text-zinc-200 uppercase backdrop-blur transition-colors duration-300 hover:border-red-500/60 hover:bg-red-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PROCESS — horizontal timeline
      ═══════════════════════════════════════════════ */}
      <section className="relative bg-zinc-950 px-5 sm:px-8 lg:px-12 xl:px-16 py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 dots opacity-10" />

        {/* Big background number */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 f-stat text-[320px] text-white/[0.02] leading-none select-none pointer-events-none">OEM</div>

        <div className="relative z-10 mx-auto max-w-[1760px]">
          <div className="mb-14 grid lg:grid-cols-[1fr_360px] gap-8 lg:items-end">
            <div>
              <p className="f-label text-sm tracking-[0.3em] text-red-500 uppercase mb-3">How We Work Together</p>
              <h2 className="f-display text-white uppercase leading-[0.9] text-4xl md:text-5xl xl:text-6xl tracking-[-0.03em]">
                A Simple OEM Journey From Idea to Export
              </h2>
            </div>
            <div className="border border-white/8 bg-white/[0.03] p-5">
              <p className="f-label text-[10px] tracking-[0.24em] text-red-400 uppercase mb-3">What You Send Us</p>
              <p className="f-display text-white text-xl uppercase leading-tight">Photos · Sizes · Logo files · Quantity · Material · Packing details</p>
            </div>
          </div>

          {/* Steps */}
          <div className="relative">
            {/* Connecting line desktop */}
            <div className="hidden lg:block absolute top-[52px] left-[52px] right-[52px] h-px bg-red-900/40" />

            <div className="grid gap-4 lg:grid-cols-5">
              {process.map((s, i) => (
                <article key={s.n} className={`step-card border border-white/8 bg-white/[0.03] p-5 anim-fade-up d${i + 1}`}>
                  <div className="flex lg:flex-col gap-4 lg:gap-3">
                    <div className="flex h-14 w-14 items-center justify-center border border-red-700/50 bg-red-950/30 shrink-0">
                      <span className="f-stat text-red-500 text-xl">{s.n}</span>
                    </div>
                    <div>
                      <h3 className="f-display text-white uppercase text-xl leading-tight mt-0 lg:mt-3">{s.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-400">{s.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          BENTO GALLERY
      ═══════════════════════════════════════════════ */}
      <section className="bg-black px-5 sm:px-8 lg:px-12 xl:px-16 py-24 lg:py-32">
        <div className="mx-auto max-w-[1760px]">
          <div className="mb-12">
            <p className="f-label text-sm tracking-[0.3em] text-red-500 uppercase mb-3">Factory Visuals</p>
            <h2 className="f-display text-white uppercase leading-[0.9] text-4xl md:text-5xl xl:text-6xl tracking-[-0.03em]">
              Real Factory. Real Product. Real Export.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] lg:auto-rows-[260px] gap-4">
            <div className="gal-item relative col-span-2 row-span-2 overflow-hidden bg-black border border-white/8">
              <img src={aboutImages.leather} alt="Material" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="gal-label absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <h3 className="f-display text-white text-3xl uppercase leading-tight">Material & Leather</h3>
                <span className="f-label bg-red-700 px-3 py-2 text-xs tracking-wide text-white uppercase">Production</span>
              </div>
            </div>

            <div className="gal-item relative overflow-hidden bg-black border border-white/8">
              <img src={aboutImages.stitch} alt="Stitching" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="gal-label absolute bottom-4 left-4 f-display text-white text-xl uppercase leading-tight">Stitch Detail</p>
            </div>

            <div className="gal-item relative overflow-hidden bg-black border border-white/8">
              <img src={aboutImages.mma} alt="MMA" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="gal-label absolute bottom-4 left-4 f-display text-white text-xl uppercase leading-tight">MMA Gear</p>
            </div>

            <div className="gal-item relative overflow-hidden bg-black border border-white/8">
              <img src={aboutImages.moto} alt="Moto" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="gal-label absolute bottom-4 left-4 f-display text-white text-xl uppercase leading-tight">Rider Gear</p>
            </div>

            <div className="gal-item relative overflow-hidden bg-black border border-white/8">
              <img src={aboutImages.sport} alt="Sportswear" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="gal-label absolute bottom-4 left-4 f-display text-white text-xl uppercase leading-tight">Sportswear</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className="border border-white/8 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-red-700/50">
                <p className="f-stat text-red-500 text-5xl">{s.value}</p>
                <p className="f-label text-xs tracking-[0.2em] text-zinc-400 uppercase mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════ */}
      <section className="relative bg-zinc-950 px-5 sm:px-8 lg:px-12 xl:px-16 py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 dots opacity-10" />
        <div className="relative z-10 mx-auto max-w-[1760px] grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">

          <div className="lg:sticky lg:top-24">
            <p className="f-label text-sm tracking-[0.3em] text-red-500 uppercase mb-4">Buyer Questions</p>
            <h2 className="f-display text-white uppercase leading-[0.9] text-4xl md:text-5xl xl:text-6xl tracking-[-0.03em]">
              Clear Answers. No Confusion.
            </h2>
            <p className="mt-6 text-base leading-8 text-zinc-400 max-w-sm">
              Everything a buyer needs to know before reaching out — answered directly.
            </p>
            <div className="mt-8 border border-white/8 overflow-hidden">
              <img src={aboutImages.hero} alt="Factory" className="h-64 w-full object-cover opacity-70 transition duration-700 hover:scale-105" />
              <div className="bg-red-700 p-5">
                <p className="f-label text-[10px] tracking-[0.24em] text-red-200 uppercase">Sialkot, Pakistan</p>
                <p className="f-display text-white text-2xl uppercase leading-tight mt-1">OEM Export Manufacturer</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/8">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq-item" open={i === 0}>
                <summary className="flex items-center justify-between gap-5 px-0 py-5">
                  <span className="f-display text-white uppercase text-xl leading-tight">{f.q}</span>
                  <span className="faq-plus f-stat text-2xl text-red-500 shrink-0">+</span>
                </summary>
                <p className="f-label text-zinc-400 text-sm tracking-wide leading-7 pb-5 uppercase">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CTA FOOTER BLOCK
      ═══════════════════════════════════════════════ */}
      <section className="bg-black px-5 sm:px-8 lg:px-12 xl:px-16 py-20">
        <div className="mx-auto max-w-[1760px] grid lg:grid-cols-[1.1fr_0.9fr] overflow-hidden border border-white/8">

          {/* Left */}
          <div className="p-8 lg:p-14">
            <p className="f-label text-sm tracking-[0.3em] text-red-500 uppercase mb-4">Ready to Source?</p>
            <h2 className="f-display text-white uppercase leading-[0.9] text-4xl md:text-5xl xl:text-6xl tracking-[-0.03em]">
              Send Your Specs, Photos and Quantity for a Custom Quote.
            </h2>
            <p className="mt-5 text-base leading-8 text-zinc-400">
              Email: info@velroxindustries.com &nbsp;·&nbsp; WhatsApp: +92 300 1234567
            </p>

            {/* One main CTA, one ghost secondary */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href="/contact" className="f-label inline-flex min-h-[56px] items-center justify-center gap-3 bg-red-700 px-10 py-4 text-sm tracking-widest text-white uppercase transition-all duration-300 hover:bg-white hover:text-black">
                Contact Velrox Industries →
              </a>
              <a href="#products" className="f-label inline-flex min-h-[56px] items-center justify-center border border-white/20 px-8 py-4 text-sm tracking-widest text-zinc-400 uppercase transition-all duration-300 hover:border-red-700 hover:text-white">
                Review Products
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="relative min-h-[340px] overflow-hidden bg-zinc-900">
            <img src={aboutImages.sport} alt="Sportswear production" className="h-full w-full object-cover opacity-70 transition duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            {/* Floating mini stat strip */}
            <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 border border-white/10 bg-black/60 backdrop-blur-md">
              {stats.slice(0, 3).map(s => (
                <div key={s.label} className="border-r border-white/10 p-4 last:border-r-0">
                  <p className="f-stat text-2xl text-white">{s.value}</p>
                  <p className="f-label text-[10px] tracking-wide text-zinc-400 uppercase mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}