const qualityImages = {
  hero: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=2200&q=90",
  inspector: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=90",
  stitching: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?auto=format&fit=crop&w=1400&q=90",
  leather: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&w=1400&q=90",
  mma: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1600&q=90",
  motorcycle: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=90",

  packing: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=90",
  sportswear: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1600&q=90",
gloves: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=90",
jackets: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1600&q=90",
};

const qualityStats = [
  { value: "04", label: "Inspection Stages" },
  { value: "03", label: "Product Divisions" },
  { value: "100%", label: "Buyer Specs Reviewed" },
  { value: "OEM", label: "Branding Focused" },
];

const heroCards = [
  {
    title: "Material Check",
    text: "Leather, fabric, padding and finish checked before production moves forward.",
    image: qualityImages.leather,
  },
  {
    title: "Stitch Control",
    text: "Seams, panels, logos and construction details reviewed during production.",
    image: qualityImages.stitching,
  },
  {
    title: "Export Packing",
    text: "Branding, labels and carton readiness reviewed before dispatch.",
    image: qualityImages.packing,
  },
];

const qualityStages = [
  {
    number: "01",
    title: "Specs Review",
    image: qualityImages.inspector,
    text: "Product type, size range, material, colors, branding, buyer reference and target quantity are reviewed before production planning begins.",
    points: ["Product Direction", "Size Range", "Buyer Reference"],
  },
  {
    number: "02",
    title: "Material Check",
    image: qualityImages.leather,
    text: "Material feel, color, thickness, stretch, leather finish and fabric behavior are checked against the confirmed order direction.",
    points: ["Color Matching", "Fabric Behavior", "Leather Finish"],
  },
  {
    number: "03",
    title: "In-Line Control",
    image: qualityImages.stitching,
    text: "Stitching, seams, panels, padding, logos, labels, prints and construction details are reviewed throughout active production.",
    points: ["Panel Alignment", "Logo Position", "Seam Control"],
  },
 {
  number: "04",
  title: "Product Performance",
  image: qualityImages.gloves,
  text: "Fit, comfort, mobility and product-specific performance details are checked before final finishing.",
  points: ["Comfort", "Mobility", "Performance"],
},
  {
    number: "05",
    title: "Final Export Review",
    image: qualityImages.packing,
    text: "Finishing, packing, private-label details and order presentation are reviewed before export preparation begins.",
    points: ["Packing Check", "Label Check", "Final Presentation"],
  },
];

const productChecks = [
  {
    title: "Sportswear & Team Wear",
    subtitle: "Fit, stretch and branding consistency",
    image: qualityImages.sportswear,
    checks: [
      "Fabric Stretch",
      "Print Quality",
      "Size Consistency",
      "Sublimation Finish",
    ],
  },
  {
    title: "Gloves",
    subtitle: "Protection, comfort and construction quality",
    image: qualityImages.gloves,
    checks: [
      "Stitch Strength",
      "Grip Comfort",
      "Padding Placement",
      "Logo Position",
    ],
  },
  {
    title: "Jackets",
    subtitle: "Material quality and wearer comfort",
    image: qualityImages.jackets,
    checks: [
      "Panel Alignment",
      "Material Finish",
      "Fit & Mobility",
      "Zipper Quality",
    ],
  },
];

const inspectionPoints = [
  "Buyer specs stay visible through production",
  "Private-label logos and labels are checked",
  "Sample or reference details guide bulk work",
  "Packing prepared for export buyers",
  "Product category decides the checklist",
  "Final presentation reviewed before export",
];

const galleryItems = [
  { image: qualityImages.inspector, label: "Specs Desk" },
  { image: qualityImages.stitching, label: "Stitching Review" },
  { image: qualityImages.leather, label: "Material Feel" },
  { image: qualityImages.mma, label: "Combat Gear" },
  { image: qualityImages.motorcycle, label: "Rider Gear" },
  { image: qualityImages.sportswear, label: "Sportswear Finish" },
];

export default function QualityPage() {
  return (
    <main className="overflow-hidden bg-zinc-950 text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800;900&family=Bebas+Neue&family=Rajdhani:wght@600;700&display=swap');

        .F  { font-family:'Saira Condensed',sans-serif; font-weight:900; }
        .FS { font-family:'Bebas Neue',sans-serif; }
        .FB { font-family:'Rajdhani',sans-serif; font-weight:700; }
        .FM { font-family:'Rajdhani',sans-serif; font-weight:600; }

        @keyframes qFadeUp  { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes qReveal  { from{clip-path:inset(0 100% 0 0)} to{clip-path:inset(0 0% 0 0)} }
        @keyframes qZoom    { from{transform:scale(1)} to{transform:scale(1.1)} }
        @keyframes qScan    { 0%{transform:translateX(-120%);opacity:0} 15%{opacity:1} 85%{opacity:1} 100%{transform:translateX(120%);opacity:0} }
        @keyframes qMarquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes qFloat   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes qSpin    { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes qPulse   { 0%,100%{opacity:.5} 50%{opacity:1} }
        @keyframes qShimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes qLineGrow{ from{width:0} to{width:100%} }

        .q-rise   { animation:qFadeUp 800ms cubic-bezier(.2,.8,.2,1) both; }
        .q-rise-b { animation:qFadeUp 800ms cubic-bezier(.2,.8,.2,1) 130ms both; }
        .q-rise-c { animation:qFadeUp 800ms cubic-bezier(.2,.8,.2,1) 260ms both; }
        .q-reveal { animation:qReveal 1s cubic-bezier(.2,.8,.2,1) both; }
        .q-zoom   { animation:qZoom 12s ease-out forwards; }
        .q-scan   { animation:qScan 5s ease-in-out infinite; }
        .q-marq   { animation:qMarquee 26s linear infinite; }
        .q-float  { animation:qFloat 5.5s ease-in-out infinite; }
        .q-spin   { animation:qSpin 20s linear infinite; }
        .q-pulse  { animation:qPulse 2.5s ease-in-out infinite; }

        .shimmer-red {
          background:linear-gradient(90deg,#DC2626 0%,#ff6060 40%,#DC2626 60%,#991B1B 100%);
          background-size:200% auto;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text;
          animation:qShimmer 4s linear infinite;
        }

        .dots {
          background-image:radial-gradient(circle,rgba(255,255,255,.1) 1px,transparent 1px);
          background-size:30px 30px;
        }

        .q-card {
          transition:transform .4s cubic-bezier(.2,.8,.2,1),border-color .35s,box-shadow .35s,background .35s;
        }
        .q-card:hover { transform:translateY(-8px); }
        .q-card img { transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .4s; }
        .q-card:hover img { transform:scale(1.08); opacity:.9; }

        .q-stage {
          transition:transform .35s ease,border-color .35s,background .35s;
        }
        .q-stage:hover {
          transform:translateX(6px);
          border-color:rgba(220,38,38,.5) !important;
          background:rgba(220,38,38,.05);
        }

        .q-bar { height:3px; background:#DC2626; animation:qLineGrow 1s cubic-bezier(.2,.8,.2,1) both; }

        @media (prefers-reduced-motion:reduce) {
          *,*::before,*::after { animation:none !important; transition:none !important; }
        }
      `}</style>

      {/* ══ HERO ══ */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img src={qualityImages.hero} alt="Factory quality inspection"
            className="q-zoom h-full w-full object-cover opacity-30" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(9,9,11,.99)_0%,rgba(9,9,11,.88)_50%,rgba(9,9,11,.45)_100%)]" />
        <div className="absolute inset-0 dots opacity-[.12]" />
        <div className="absolute left-0 top-0 h-full w-[3px] bg-red-700" />

        {/* Scan line */}
        <div className="absolute top-0 left-0 right-0 h-px overflow-hidden bg-white/[.06]">
          <div className="q-scan h-full w-1/3 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
        </div>

        {/* Spinning ring */}
        <div className="q-spin absolute -right-24 top-1/3 h-[480px] w-[480px] rounded-full border border-red-700/10 border-t-red-700/30 hidden xl:block" />

        <div className="relative z-10 mx-auto grid min-h-screen max-w-[1760px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_500px] lg:px-12 xl:px-16">

          {/* Left copy */}
          <div>
            <div className="q-rise mb-6 flex items-center gap-3">
              <span className="q-pulse h-2 w-2 rounded-full bg-red-500" style={{boxShadow:'0 0 12px rgba(239,68,68,.9)'}} />
              <span className="FB text-[11px] uppercase tracking-[.28em] text-red-400">Velroxindustries Quality Control</span>
            </div>

            <h1 className="F q-reveal uppercase leading-[.88]" style={{fontSize:'clamp(50px,7.5vw,108px)'}}>
              Quality That's <span className="shimmer-red">Checked,</span><br />Not Just Claimed.
            </h1>

            <div className="q-bar q-rise-b mt-7 max-w-[80px]" />

            <p className="FM q-rise-b mt-6 max-w-xl border-l-4 border-red-700 pl-5 text-base leading-8 text-zinc-300">
              Every order goes through buyer spec review, material checks, in-line production control, fit testing and final export review before it leaves the factory.
            </p>

            <div className="q-rise-c mt-10 flex flex-wrap gap-4">
              <a href="#quality-flow"
                className="FB inline-flex min-h-[54px] items-center gap-3 bg-red-700 px-9 py-3 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:bg-white hover:text-black hover:gap-5">
                See Quality Flow <span>→</span>
              </a>
              <a href="/contact"
                className="FB inline-flex min-h-[54px] items-center justify-center border border-white/20 bg-white/[.04] px-8 py-3 text-sm uppercase tracking-widest text-white backdrop-blur transition hover:border-red-700 hover:bg-red-700">
                Request RFQ
              </a>
            </div>
          </div>

          {/* Right cards */}
          <aside className="hidden lg:grid gap-4">
            {heroCards.map((card, i) => (
              <div key={card.title} className="q-card grid grid-cols-[140px_1fr] gap-0 overflow-hidden border border-white/10 bg-white/[.04]">
                <div className="relative h-36 overflow-hidden bg-black">
                  <img src={card.image} alt={card.title} className="h-full w-full object-cover opacity-75" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="FS absolute bottom-3 left-3 text-3xl text-red-600/60">0{i+1}</span>
                </div>
                <div className="flex flex-col justify-center p-5">
                  <p className="F text-xl uppercase leading-none text-white">{card.title}</p>
                  <p className="FM mt-2 text-[13px] leading-relaxed text-zinc-400">{card.text}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>

        {/* Marquee strip */}
        <div className="relative border-t border-white/10 bg-black/50 py-3.5 backdrop-blur">
          <div className="q-marq flex w-[200%] gap-8 whitespace-nowrap">
            {[...inspectionPoints, ...inspectionPoints].map((p, i) => (
              <span key={i} className="FB flex items-center gap-8 text-[11px] uppercase tracking-[.22em] text-zinc-400">
                {p} <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ STATS BAR ══ */}
      <section className="border-b border-white/[.06] bg-zinc-900">
        <div className="mx-auto grid max-w-[1760px] grid-cols-2 divide-x divide-white/[.06] md:grid-cols-4">
          {qualityStats.map((s) => (
            <div key={s.label} className="q-card px-8 py-8 hover:bg-white/[.03]">
              <p className="FS text-5xl text-red-600 md:text-6xl">{s.value}</p>
              <p className="FB mt-2 text-[10px] uppercase tracking-[.2em] text-zinc-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ INSPECTION STAGES ══ */}
      <section id="quality-flow" className="relative overflow-hidden bg-zinc-950 px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
        <div className="absolute inset-0 dots opacity-[.08]" />
        <div className="relative z-10 mx-auto grid max-w-[1760px] gap-12 lg:grid-cols-[360px_1fr] xl:gap-16">

          {/* Sticky left */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-red-700" />
              <p className="FB text-[11px] uppercase tracking-[.28em] text-red-400">Inspection Flow</p>
            </div>
            <h2 className="F uppercase leading-[.9]" style={{fontSize:'clamp(36px,4vw,60px)'}}>
              How We Check<br />Every Order
            </h2>
            <p className="FM mt-5 text-[15px] leading-relaxed text-zinc-400">
              Five stages from spec review through material, in-line production, fit testing and final export review. Each stage keeps buyer specs visible.
            </p>
            <div className="mt-8 overflow-hidden border border-white/[.08]">
              <img src={qualityImages.inspector} alt="Inspection"
                className="h-72 w-full object-cover opacity-80 transition duration-700 hover:scale-105" />
            </div>
          </div>

          {/* Stages */}
          <div className="grid gap-4">
            {qualityStages.map((s) => (
              <article key={s.number}
                className="q-stage grid overflow-hidden border border-white/[.08] bg-white/[.02] md:grid-cols-[220px_1fr]">
                <div className="relative min-h-52 overflow-hidden bg-black md:min-h-0">
                  <img src={s.image} alt={s.title} className="h-full w-full object-cover opacity-70 transition duration-700 hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <span className="FS absolute bottom-4 left-4 text-6xl leading-none text-red-600/70">{s.number}</span>
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h3 className="F text-3xl uppercase leading-none text-white">{s.title}</h3>
                    <span className="FB border border-red-700/30 bg-red-950/30 px-3 py-1 text-[10px] uppercase tracking-[.18em] text-red-300">
                      Step {parseInt(s.number)}
                    </span>
                  </div>
                  <p className="FM text-[14px] leading-relaxed text-zinc-400">{s.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <span key={p} className="FB border border-white/[.08] bg-white/[.03] px-3 py-1.5 text-[11px] uppercase tracking-wide text-zinc-300">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRODUCT-SPECIFIC CHECKS ══ */}
      <section className="bg-white px-5 py-20 text-black sm:px-8 lg:px-12 lg:py-28 xl:px-16">
        <div className="mx-auto max-w-[1760px]">
          <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-red-700" />
                <p className="FB text-[11px] uppercase tracking-[.28em] text-red-700">Product-Specific Checks</p>
              </div>
              <h2 className="F uppercase leading-[.9] text-black" style={{fontSize:'clamp(36px,4.5vw,66px)'}}>
                Every Category<br />Has Its Own Checklist
              </h2>
            </div>
            <p className="FM border-l-4 border-red-700 pl-5 text-[15px] leading-relaxed text-zinc-600">
              MMA gloves, motorcycle jackets and sportswear require different inspection priorities. A single generic checklist is not enough.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {productChecks.map((p) => (
              <article key={p.title} className="q-card group relative min-h-[520px] overflow-hidden bg-black text-white">
                <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover opacity-65" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />
                <div className="relative z-10 flex h-full min-h-[520px] flex-col justify-end p-6 sm:p-8">
                  <p className="FB text-[10px] uppercase tracking-[.24em] text-red-400">Category Check</p>
                  <h3 className="F mt-2 text-4xl uppercase leading-tight">{p.title}</h3>
                  <p className="FM mt-2 text-[14px] text-zinc-300">{p.subtitle}</p>
                  <div className="mt-6 grid gap-2">
                    {p.checks.map((c) => (
                      <div key={c} className="flex items-center justify-between border border-white/10 bg-white/[.06] px-4 py-3 backdrop-blur transition group-hover:border-red-600/40">
                        <span className="FB text-[12px] uppercase tracking-wide text-zinc-100">{c}</span>
                        <span className="text-red-400 text-sm">✓</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ INSPECTION POINTS GRID ══ */}
      <section className="relative overflow-hidden bg-zinc-950 px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
        <div className="absolute inset-0 dots opacity-[.08]" />
        <div className="relative z-10 mx-auto max-w-[1760px]">
          <div className="mb-12">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-red-700" />
              <p className="FB text-[11px] uppercase tracking-[.28em] text-red-400">What We Check</p>
            </div>
            <h2 className="F uppercase leading-[.9]" style={{fontSize:'clamp(36px,4.5vw,66px)'}}>
              Inspection Points<br />Every Buyer Should Know
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {inspectionPoints.map((point, i) => (
              <article key={point}
                className="q-card group border border-white/[.07] bg-white/[.02] p-6 hover:border-red-600/40 hover:bg-red-950/10">
                <div className="flex items-start justify-between gap-4">
                  <p className="F text-2xl uppercase leading-tight text-white">{point}</p>
                  <span className="FS flex h-11 w-11 shrink-0 items-center justify-center bg-red-700/10 text-xl text-red-600 transition group-hover:bg-red-700 group-hover:text-white">
                    {String(i+1).padStart(2,"0")}
                  </span>
                </div>
                <div className="mt-6 h-[2px] overflow-hidden bg-white/[.06]">
                  <div className="h-full w-2/3 bg-red-700 transition-all duration-500 group-hover:w-full" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ GALLERY ══ */}
      <section className="bg-zinc-900 px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
        <div className="mx-auto max-w-[1760px]">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-red-700" />
                <p className="FB text-[11px] uppercase tracking-[.28em] text-red-400">Factory Visuals</p>
              </div>
              <h2 className="F uppercase leading-[.9]" style={{fontSize:'clamp(36px,4.5vw,66px)'}}>
                Real Factory.<br />Real Production.
              </h2>
            </div>
            <p className="FM max-w-md text-[15px] leading-relaxed text-zinc-400">
              From material selection through stitching, finishing and export packing — every stage is handled in-house.
            </p>
          </div>

          <div className="grid auto-rows-[240px] gap-4 md:grid-cols-3 lg:auto-rows-[300px]">
            {galleryItems.map((item, i) => (
              <article key={item.label}
                className={`q-card group relative overflow-hidden bg-black ${i === 0 || i === 5 ? "md:row-span-2" : ""}`}>
                <img src={item.image} alt={item.label} className="h-full w-full object-cover opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                  <h3 className="F text-2xl uppercase leading-tight text-white">{item.label}</h3>
                  <span className="FB flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-white/[.08] text-red-400 backdrop-blur transition group-hover:bg-red-700 group-hover:text-white">↗</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="bg-zinc-950 px-5 py-20 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <div className="mx-auto max-w-[1760px] overflow-hidden border border-white/[.07] lg:grid lg:grid-cols-[1.1fr_.9fr]">
          <div className="p-8 sm:p-10 lg:p-14">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-red-700" />
              <p className="FB text-[11px] uppercase tracking-[.28em] text-red-400">Quality Starts With Clear Specs</p>
            </div>
            <h2 className="F uppercase leading-[.9]" style={{fontSize:'clamp(36px,4vw,62px)'}}>
              Send Your Details.<br />We Handle the Rest.
            </h2>
            <p className="FM mt-5 max-w-lg text-[15px] leading-relaxed text-zinc-400">
              Share sample photos, material direction, logo files, sizing, packing needs and target quantity. We review everything before production planning begins.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="/contact"
                className="FB inline-flex min-h-[54px] items-center gap-3 bg-red-700 px-9 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:bg-white hover:text-black hover:gap-5">
                Request Quality-Focused RFQ <span>→</span>
              </a>
              <a href="#quality-flow"
                className="FB inline-flex min-h-[54px] items-center justify-center border border-white/20 px-8 text-sm uppercase tracking-widest text-white transition hover:border-red-700 hover:bg-red-700">
                Review Flow Again
              </a>
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden bg-black">
            <img src={qualityImages.packing} alt="Export packing"
              className="h-full w-full object-cover opacity-75 transition duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="q-float absolute bottom-6 left-6 right-6 border border-white/10 bg-black/65 p-5 backdrop-blur-xl">
              <p className="FB text-[10px] uppercase tracking-[.24em] text-red-400">Final Stage</p>
              <p className="F mt-2 text-2xl uppercase leading-tight text-white">Finishing, branding and packing reviewed before every export.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}