import Seo from "../components/Seo";

const contactMethods = [
  {
    label: "WhatsApp",
    value: "+92 319 4194612",
    note: "Fastest reply · RFQ & samples",
    href: "https://wa.me/923194194612",
    badge: "WA",
  },
  {
    label: "Email",
    value: "info@velroxindustries.com",
    note: "Tech packs · Logos · Order details",
    href: "mailto:info@velroxindustries.com",
    badge: "@",
  },
  {
    label: "Location",
    value: "Sialkot, Pakistan",
    note: "OEM Export Manufacturer",
    href: "#",
    badge: "PK",
  },
];

// Matches the site's real 4 product divisions.
const productDivisions = [
  "Gloves",
  "Jackets",
  "Sportswear & Teamwear",
  "PVC Patches",
];

const steps = [
  { n: "01", title: "Send Inquiry", text: "Product type, quantity, logo and delivery country." },
  { n: "02", title: "We Review Specs", text: "Material, sizing, branding and construction details." },
  { n: "03", title: "Sample & Quote", text: "Pricing direction and sample confirmation path." },
  { n: "04", title: "Bulk Production", text: "After approval your order moves to planned production." },
];

const fieldBase =
  "w-full border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-white outline-none transition duration-300 placeholder:text-zinc-500 focus:border-red-600 focus:bg-white/[0.08] focus:shadow-[0_0_0_3px_rgba(220,38,38,0.15)]";

const labelBase = "grid gap-1.5 text-left";

export default function ContactPage() {
  return (
    <main className="bg-zinc-950 text-white overflow-hidden">
      <Seo
        title="Contact Velrox Industries — Request an OEM Quote | Sialkot, Pakistan"
        description="Get in touch with Velrox Industries for custom gloves, jackets, sportswear and PVC patches manufacturing. Send your product specs for a fast RFQ. Low MOQ, sample-first process, export-ready packing from Sialkot, Pakistan."
        path="/contact"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              name: "Contact Velrox Industries",
              url: "https://www.velroxindustries.com/contact",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.velroxindustries.com/" },
                { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.velroxindustries.com/contact" },
              ],
            },
          ],
        }}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800;900&family=Bebas+Neue&family=Rajdhani:wght@600;700&display=swap');

        .F  { font-family:'Saira Condensed',sans-serif; font-weight:900; }
        .FS { font-family:'Bebas Neue',sans-serif; }
        .FB { font-family:'Rajdhani',sans-serif; font-weight:700; }
        .FM { font-family:'Rajdhani',sans-serif; font-weight:600; }

        @keyframes rise    { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scan    { 0%{transform:translateX(-100%)} 100%{transform:translateX(300%)} }
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes pulse   { 0%,100%{opacity:.5} 50%{opacity:1} }
        @keyframes bgPan   { from{transform:scale(1)} to{transform:scale(1.06)} }

        .a-rise   { animation:rise 700ms cubic-bezier(.2,.8,.2,1) both; }
        .a-rise-b { animation:rise 700ms cubic-bezier(.2,.8,.2,1) 120ms both; }
        .a-rise-c { animation:rise 700ms cubic-bezier(.2,.8,.2,1) 240ms both; }
        .a-scan   { animation:scan 6s ease-in-out infinite; }
        .a-pulse  { animation:pulse 2.5s ease-in-out infinite; }
        .a-pan    { animation:bgPan 14s ease-out forwards; }

        .shimmer-red {
          background:linear-gradient(90deg,#DC2626 0%,#ff6060 40%,#DC2626 60%,#991B1B 100%);
          background-size:200% auto;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text;
          animation:shimmer 4s linear infinite;
        }

        .dots {
          background-image:radial-gradient(circle,rgba(255,255,255,.1) 1px,transparent 1px);
          background-size:28px 28px;
        }

        .method-row {
          transition:background .25s,border-color .25s,transform .2s;
        }
        .method-row:hover {
          background:rgba(220,38,38,.08);
          border-color:rgba(220,38,38,.4);
          transform:translateX(4px);
        }

        .step-box {
          border:1px solid rgba(255,255,255,.07);
          background:rgba(255,255,255,.02);
          transition:border-color .25s,background .25s,transform .25s;
        }
        .step-box:hover {
          border-color:rgba(220,38,38,.45);
          background:rgba(220,38,38,.06);
          transform:translateY(-4px);
        }

        select option { background:#18181b; color:#fff; }

        @media (prefers-reduced-motion:reduce) {
          *,*::before,*::after { animation:none !important; transition:none !important; }
        }
      `}</style>

      {/* ── HERO HEADER ── */}
      <section className="relative overflow-hidden border-b border-white/[.06]">
        {/* bg image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2400&q=80"
            alt=""
            aria-hidden
            className="a-pan h-full w-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/60" />
        <div className="absolute inset-0 dots opacity-[.12]" />

        {/* Scan line */}
        <div className="absolute top-0 left-0 right-0 h-px overflow-hidden bg-white/[.05]">
          <div className="a-scan h-full w-1/3 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
        </div>
        {/* Left red accent */}
        <div className="absolute left-0 top-0 h-full w-[3px] bg-red-700" />

        <div className="relative z-10 mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
          <div className="a-rise mb-4 inline-flex items-center gap-3">
            <span className="a-pulse h-2 w-2 rounded-full bg-red-500" style={{boxShadow:'0 0 10px rgba(239,68,68,.9)'}} />
            <span className="FB text-[11px] uppercase tracking-[.28em] text-red-400">Contact Velrox Industries</span>
          </div>

          <h1 className="F a-rise-b uppercase leading-[.88]" style={{fontSize:'clamp(48px,8vw,108px)'}}>
            Let's Build Your <span className="shimmer-red">Order</span>
          </h1>

          <p className="FM a-rise-c mt-5 max-w-xl border-l-4 border-red-700 pl-5 text-base leading-8 text-zinc-300">
            Share your product idea, quantity and branding details. We handle the rest — from sample to bulk export.
          </p>

          {/* 3 quick contact pills */}
          <div className="a-rise-c mt-8 flex flex-wrap gap-3">
            {contactMethods.map((m) => (
              <a key={m.label} href={m.href}
                className="FB flex items-center gap-3 border border-white/10 bg-white/[.04] px-4 py-3 text-sm uppercase tracking-wide text-white backdrop-blur transition hover:border-red-600 hover:bg-red-700">
                <span className="FS text-base text-red-400">{m.badge}</span>
                <span>{m.value}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="grid gap-10 lg:grid-cols-[400px_1fr] xl:gap-12">

          {/* ── LEFT SIDEBAR ── */}
          <aside className="lg:sticky lg:top-24 lg:self-start grid gap-6">

            {/* Process steps */}
            <div className="border border-white/[.07] bg-white/[.02] p-6">
              <p className="FB mb-1 text-[10px] uppercase tracking-[.28em] text-red-400">How It Works</p>
              <h2 className="F mb-5 text-3xl uppercase leading-none text-white">4 Steps to Your Order</h2>
              <div className="grid gap-3">
                {steps.map((s) => (
                  <div key={s.n} className="step-box flex items-start gap-4 p-4">
                    <span className="FS shrink-0 text-2xl leading-none text-red-600">{s.n}</span>
                    <div>
                      <p className="FB text-sm uppercase tracking-wide text-white">{s.title}</p>
                      <p className="FM mt-0.5 text-[13px] leading-relaxed text-zinc-400">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct contact */}
            <div className="overflow-hidden border border-white/[.07] bg-zinc-900">
              <div className="border-b border-white/[.07] bg-zinc-950 px-5 py-4">
                <p className="FB text-[10px] uppercase tracking-[.28em] text-red-400">Direct Contact</p>
              </div>
              {contactMethods.map((m) => (
                <a key={m.label} href={m.href}
                  className="method-row flex items-center gap-4 border-b border-white/[.06] px-5 py-4 last:border-b-0">
                  <span className="FS flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/[.04] text-lg text-red-500">{m.badge}</span>
                  <div className="min-w-0">
                    <p className="FB text-[10px] uppercase tracking-wider text-zinc-500">{m.label}</p>
                    <p className="FB truncate text-sm text-white">{m.value}</p>
                    <p className="FM text-[12px] text-zinc-500">{m.note}</p>
                  </div>
                  <span className="ml-auto shrink-0 FB text-[10px] text-red-600">→</span>
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a href="https://wa.me/923194194612"
              className="flex items-center justify-between gap-4 bg-red-700 px-6 py-5 transition hover:bg-red-800">
              <div>
                <p className="FB text-[10px] uppercase tracking-[.24em] text-red-200">Fastest Response</p>
                <p className="F mt-1 text-2xl uppercase leading-none text-white">Chat on WhatsApp →</p>
              </div>
              <span className="a-pulse h-3 w-3 shrink-0 rounded-full bg-white/70" />
            </a>
          </aside>

          {/* ── FORM ── */}
          <div>
            <form className="overflow-hidden border border-white/[.07] bg-zinc-900">
              {/* Form header */}
              <div className="border-b border-white/[.07] bg-zinc-950 px-6 py-6 sm:px-8">
                <p className="FB text-[10px] uppercase tracking-[.28em] text-red-400">Quote Request</p>
                <h2 className="F mt-2 text-5xl uppercase leading-none text-white md:text-6xl">
                  Send Your Requirements
                </h2>
                <p className="FM mt-3 text-sm leading-7 text-zinc-400">
                  Fill in the details below — the more you share, the faster we can quote accurately.
                </p>
              </div>

              <div className="grid gap-5 p-6 sm:p-8 md:grid-cols-2">

                <label className={labelBase}>
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">Full Name <span className="text-red-600">*</span></span>
                  <input type="text" name="name" className={fieldBase} placeholder="Your name" />
                </label>

                <label className={labelBase}>
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">Company / Brand</span>
                  <input type="text" name="company" className={fieldBase} placeholder="Brand or company name" />
                </label>

                <label className={labelBase}>
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">Email <span className="text-red-600">*</span></span>
                  <input type="email" name="email" className={fieldBase} placeholder="name@company.com" />
                </label>

                <label className={labelBase}>
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">WhatsApp / Phone</span>
                  <input type="tel" name="whatsapp" className={fieldBase} placeholder="+1 / +44 / +92..." />
                </label>

                <label className={labelBase}>
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">Product Division</span>
                  <select name="division" className={fieldBase} defaultValue="">
                    <option value="" disabled>Select product type</option>
                    {productDivisions.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>

                <label className={labelBase}>
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">Target Quantity</span>
                  <input type="text" name="quantity" className={fieldBase} placeholder="e.g. 500 pcs" />
                </label>

                <label className={labelBase}>
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">Delivery Country</span>
                  <input type="text" name="country" className={fieldBase} placeholder="USA, UK, Germany..." />
                </label>

                <label className={labelBase}>
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">Target Price / Budget</span>
                  <input type="text" name="budget" className={fieldBase} placeholder="Optional" />
                </label>

                <label className="md:col-span-2 grid gap-1.5 text-left">
                  <span className="FB text-[10px] uppercase tracking-wider text-zinc-400">Project Details <span className="text-red-600">*</span></span>
                  <textarea
                    name="message"
                    rows={6}
                    className="w-full border border-white/10 bg-white/[.05] px-4 py-3 text-sm font-semibold leading-7 text-white outline-none transition duration-300 placeholder:text-zinc-500 focus:border-red-600 focus:bg-white/[.08] focus:shadow-[0_0_0_3px_rgba(220,38,38,.15)]"
                    placeholder="Product type · Material · Colors · Sizes · Logo placement · Quantity · Delivery country. Photos can be shared by email or WhatsApp after first inquiry."
                  />
                </label>
              </div>

              {/* Form footer */}
              <div className="flex flex-col gap-4 border-t border-white/[.07] bg-zinc-950 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <button
                  type="submit"
                  className="FB inline-flex min-h-[54px] items-center justify-center gap-3 bg-red-700 px-10 text-sm uppercase tracking-widest text-white transition duration-300 hover:bg-white hover:text-black"
                >
                  Send Quote Request <span>→</span>
                </button>
                <p className="FM text-[13px] leading-6 text-zinc-500">
                  We reply within 24 hours. <br className="hidden sm:block" />
                  No commitment until you approve the sample.
                </p>
              </div>
            </form>

            {/* Trust strip below form */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["Reply in 24h", "Low MOQ", "Samples First", "OEM / Private Label"].map((t) => (
                <div key={t}
                  className="FB border border-white/[.07] bg-white/[.02] px-4 py-4 text-center text-[11px] uppercase tracking-[.14em] text-zinc-400">
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LOCATION STRIP ── */}
      <section className="border-t border-white/[.06] mx-auto max-w-[1500px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24 xl:px-16">
        <div className="grid overflow-hidden border border-white/[.07] lg:grid-cols-[1fr_1.4fr]">
          <div className="bg-zinc-900 p-7 sm:p-9">
            <p className="FB text-[10px] uppercase tracking-[.28em] text-red-400">Factory Location</p>
            <h2 className="F mt-3 text-4xl uppercase leading-none text-white md:text-5xl">
              Sialkot, Punjab, Pakistan
            </h2>
            <p className="FM mt-4 text-sm leading-7 text-zinc-400">
              A globally recognized manufacturing city for sports goods, gloves, leather products and export apparel.
              Contact us before sending any physical samples or courier packages.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a href="mailto:info@velroxindustries.com"
                className="FB inline-flex min-h-[48px] items-center justify-center border border-white/15 bg-white/[.04] px-5 text-sm uppercase tracking-wide text-white transition hover:border-red-600 hover:bg-red-700">
                Email Us First
              </a>
              <a href="https://wa.me/923194194612"
                className="FB inline-flex min-h-[48px] items-center justify-center bg-red-700 px-5 text-sm uppercase tracking-wide text-white transition hover:bg-red-800">
                WhatsApp
              </a>
            </div>
          </div>

          {/* Grid map placeholder */}
          <div className="relative min-h-[280px] overflow-hidden bg-zinc-950 dots">
            <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
              <div className="FS flex h-16 w-16 items-center justify-center bg-red-700 text-3xl text-white shadow-2xl">PK</div>
              <div className="border border-white/10 bg-zinc-950/80 px-5 py-3 backdrop-blur">
                <p className="FB text-[10px] uppercase tracking-[.2em] text-red-400">Velrox Industries</p>
                <p className="F text-xl uppercase text-white">Sialkot · Punjab · Pakistan</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 px-6">
                {["Gloves", "Jackets", "Sportswear", "PVC Patches"].map((d) => (
                  <span key={d} className="FB border border-white/10 bg-white/[.04] px-3 py-1.5 text-[11px] uppercase tracking-wide text-zinc-400">{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}