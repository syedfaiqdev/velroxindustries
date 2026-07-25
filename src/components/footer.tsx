import { Link } from "react-router-dom";

// ⚠️ Only real, existing category pages. The old links here pointed to
// /mma, /motorcycle-gear, /sportswear/gym-wear etc which don't exist on
// this site and would 404 for both users and Google's crawler.
const productLinks = [
  { label: "Gloves", href: "/gloves" },
  { label: "Jackets", href: "/jackets" },
  { label: "Sportswear & Teamwear", href: "/sportswear" },
  { label: "PVC Patches", href: "/pvc-patches" },
];

// ⚠️ VERIFY: keep only the rows below that actually have a matching
// <Route> in App.tsx. Delete any that don't exist yet, or build the
// page first — a footer link to a missing page is a guaranteed 404.
const companyLinks = [
  { label: "About Velrox Industries", href: "/about" },
  { label: "Quality Control", href: "/quality" },
  { label: "Contact / RFQ", href: "/contact" },
  // { label: "Private Label / OEM", href: "/private-label" },        // ← confirm this route exists
  // { label: "Sampling & Bulk Orders", href: "/sampling-bulk-orders" }, // ← confirm this route exists
];

// const trustBadges = [
//   { stat: "OEM", label: "Private Label" },
//   { stat: "10+", label: "Low MOQ" },
//   { stat: "B2B", label: "Bulk Buyers" },
//   { stat: "USA", label: "Export Focus" },
// ];

// ⚠️ VERIFY: same as above — confirm /privacy-policy and /terms exist
// before re-enabling. /sitemap.xml is a real static file, that one's fine.
const legalLinks = [
  { label: "Sitemap", href: "/sitemap.xml" },
  // { label: "Privacy Policy", href: "/privacy-policy" }, // ← confirm this route exists
  // { label: "Terms", href: "/terms" },                    // ← confirm this route exists
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-zinc-950 text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800;900&family=Bebas+Neue&family=Rajdhani:wght@600;700&display=swap');

        .FT  { font-family:'Saira Condensed',sans-serif; font-weight:900; }
        .FST { font-family:'Bebas Neue',sans-serif; }
        .FBT { font-family:'Rajdhani',sans-serif; font-weight:700; }
        .FMT { font-family:'Rajdhani',sans-serif; font-weight:600; }

        @keyframes ftScan    { 0%{transform:translateX(-120%);opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{transform:translateX(220%);opacity:0} }
        @keyframes ftMarquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes ftPulse   { 0%,100%{transform:scale(1);opacity:.6} 50%{transform:scale(1.6);opacity:1} }
        @keyframes ftShimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes ftFloat   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes ftBorder  { 0%,100%{border-color:rgba(220,38,38,.2)} 50%{border-color:rgba(220,38,38,.7)} }

        .ft-scan    { animation:ftScan 6s ease-in-out infinite; }
        .ft-marq    { animation:ftMarquee 30s linear infinite; }
        .ft-pulse   { animation:ftPulse 2.2s ease-in-out infinite; }
        .ft-float   { animation:ftFloat 5s ease-in-out infinite; }
        .ft-border  { animation:ftBorder 4s ease-in-out infinite; }

        .ft-shimmer {
          background:linear-gradient(90deg,#DC2626 0%,#ff6060 40%,#DC2626 60%,#991B1B 100%);
          background-size:200% auto;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text;
          animation:ftShimmer 4s linear infinite;
        }

        .ft-dots {
          background-image:radial-gradient(circle,rgba(255,255,255,.1) 1px,transparent 1px);
          background-size:30px 30px;
        }

        /* Footer nav links */
        .ft-link {
          font-family:'Rajdhani',sans-serif;
          font-weight:700;
          font-size:13px;
          text-transform:uppercase;
          letter-spacing:.06em;
          color:#a1a1aa;
          display:flex;
          align-items:center;
          gap:6px;
          transition:color .2s ease, gap .2s ease;
          padding:5px 0;
        }
        .ft-link::before {
          content:'';
          display:inline-block;
          width:6px;
          height:1px;
          background:#DC2626;
          flex-shrink:0;
          transition:width .2s ease;
        }
        .ft-link:hover { color:#fff; gap:9px; }
        .ft-link:hover::before { width:10px; }

        /* Stat / trust cards */
        .ft-stat-card {
          border:1px solid rgba(255,255,255,.07);
          background:rgba(255,255,255,.03);
          transition:border-color .25s, background .25s, transform .25s;
        }
        .ft-stat-card:hover {
          border-color:rgba(220,38,38,.45);
          background:rgba(220,38,38,.06);
          transform:translateY(-4px);
        }

        /* CTA block */
        .ft-cta-wa {
          transition:background .25s, transform .2s, gap .2s;
          display:inline-flex;
          align-items:center;
          gap:12px;
        }
        .ft-cta-wa:hover { background:#16a34a; transform:translateY(-2px); gap:16px; }

        .ft-cta-rfq {
          transition:background .25s, color .25s, transform .2s, gap .2s;
          display:inline-flex;
          align-items:center;
          gap:10px;
        }
        .ft-cta-rfq:hover { background:#fff; color:#000; transform:translateY(-2px); gap:14px; }

        @media (prefers-reduced-motion:reduce) {
          *,*::before,*::after { animation:none !important; transition:none !important; }
        }
      `}</style>

      {/* ── Dot grid background ── */}
      <div className="absolute inset-0 ft-dots opacity-[.09]" />
      {/* ── Left red accent ── */}
      <div className="absolute left-0 top-0 h-full w-[3px] bg-red-700" />
      {/* ── Top scan line ── */}
      <div className="absolute top-0 left-0 right-0 h-px overflow-hidden bg-white/[.06]">
        <div className="ft-scan h-full w-1/3 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
      </div>

      {/* ══════════════════════════════════════════
          CTA BLOCK — top of footer, high-intent
      ══════════════════════════════════════════ */}
      <div className="relative z-10 border-b border-white/[.07] bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900">
        
      </div>

      {/* ══════════════════════════════════════════
          MAIN FOOTER — brand + links
      ══════════════════════════════════════════ */}
      <div className="relative z-10 mx-auto max-w-[1760px] px-5 py-14 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr_1fr]">

          {/* ── Brand column ── */}
          <div>
            {/* Logo text */}
            <Link to="/" aria-label="Velrox Industries home" className="inline-flex items-center gap-0">
              <img src="/logo.png" alt="Velrox Industries"
                className="h-12 w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <span className="FST text-[34px] leading-none tracking-wider text-white">VELROX</span>
              <span className="FST text-[34px] leading-none tracking-wider text-red-600">INDUSTRIES</span>
            </Link>

            <p className="FMT mt-5 text-[14px] leading-8 text-zinc-400 max-w-sm">
              OEM & private-label manufacturer in Sialkot, Pakistan.
              Gloves, jackets, sportswear and PVC patches for
              brands, importers and bulk buyers worldwide.
            </p>

            {/* Contact info block */}
            <div className="ft-border mt-7 border border-white/[.07] bg-white/[.03] p-5">
              <p className="FBT text-[10px] uppercase tracking-[.24em] text-red-400 mb-4">Direct Contact</p>

              <a href="https://wa.me/923194194612"
                className="FBT flex items-center gap-3 text-sm text-white mb-3 transition hover:text-green-400">
                <span className="ft-pulse h-2 w-2 rounded-full bg-green-500 shrink-0" />
                WhatsApp: +92 319 4194612
              </a>

              <a href="mailto:info@Velroxindustries.com"
                className="FBT flex items-center gap-3 text-sm text-zinc-400 mb-3 transition hover:text-red-400">
                <span className="h-2 w-2 border border-red-600 shrink-0" />
                info@Velroxindustries.com
              </a>

              <p className="FBT flex items-center gap-3 text-sm text-zinc-500">
                <span className="h-2 w-2 bg-zinc-600 shrink-0" />
                Sialkot, Punjab, Pakistan
              </p>
            </div>
          </div>

          {/* ── Products column ── */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-6 bg-red-700" />
              <p className="FBT text-[10px] uppercase tracking-[.28em] text-red-400">Products</p>
            </div>
            <nav aria-label="Product links" className="grid gap-0.5">
              {productLinks.map((l) => (
                <Link key={l.label} to={l.href} className="ft-link">{l.label}</Link>
              ))}
            </nav>
          </div>

          {/* ── Company column ── */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-6 bg-red-700" />
              <p className="FBT text-[10px] uppercase tracking-[.28em] text-red-400">Company</p>
            </div>
            <nav aria-label="Company links" className="grid gap-0.5 mb-10">
              {companyLinks.map((l) => (
                <Link key={l.label} to={l.href} className="ft-link">{l.label}</Link>
              ))}
            </nav>

            {/* Mini floating CTA card */}
            <div className="ft-float border border-red-700/30 bg-red-700/[.06] p-5">
              <span className="absolute inset-y-0 left-0 w-[3px] bg-red-700 hidden" />
              <p className="FBT text-[10px] uppercase tracking-[.22em] text-red-400 mb-2">Need a sample first?</p>
              <p className="FMT text-sm leading-7 text-zinc-300 mb-4">
                Try a sample before bulk. Low MOQ available on selected products.
              </p>
              <Link to="/contact"
                className="FBT inline-flex items-center gap-2 bg-red-700 px-5 py-3 text-[11px] uppercase tracking-wider text-white transition hover:bg-white hover:text-black">
                Request a Sample →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          SEO MARQUEE — search terms
      ══════════════════════════════════════════ */}
      <div className="relative border-y border-white/[.06] bg-zinc-900/60 py-3 overflow-hidden">
        <div className="ft-marq flex w-[200%] gap-10 whitespace-nowrap">
          {[
            "Gloves Manufacturer Pakistan",
            "Custom Jackets OEM Sialkot",
            "Private Label Sportswear",
            "PVC Patches Manufacturer B2B",
            "Custom Teamwear Supplier",
            "Motorcycle Gloves Export",
            "Low MOQ Gear Production",
            "OEM Apparel Manufacturer",
            "Gloves Manufacturer Pakistan",
            "Custom Jackets OEM Sialkot",
            "Private Label Sportswear",
            "PVC Patches Manufacturer B2B",
            "Custom Teamwear Supplier",
            "Motorcycle Gloves Export",
            "Low MOQ Gear Production",
            "OEM Apparel Manufacturer",
          ].map((t, i) => (
            <span key={i} className="FBT flex items-center gap-10 text-[10px] uppercase tracking-[.2em] text-zinc-600">
              {t}
              <span className="h-1.5 w-1.5 bg-red-900 shrink-0" />
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          BOTTOM BAR — legal + copyright
      ══════════════════════════════════════════ */}
      <div className="relative z-10 mx-auto max-w-[1760px] px-5 py-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <a key={l.label} href={l.href}
                className="FBT text-[10px] uppercase tracking-[.14em] text-zinc-600 transition hover:text-red-500">
                {l.label}
              </a>
            ))}
          </div>
          <p className="FBT text-[10px] uppercase tracking-[.14em] text-zinc-600">
            © 2026 Velrox Industries. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}