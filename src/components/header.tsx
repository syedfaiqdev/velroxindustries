import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// ─── DATA ───────────────────────────────────────────────────────────────────

const productMenus = [
  {
    id: "sportswear",
    label: "Sportswear & Team Wear",
    href: "/sportswear",
    note: "Sportswear, gym wear, teamwear, tracksuits, uniforms and custom apparel.",
    products: ["Sportswear", "Teamwear", "Gym Wear", "Tracksuits"],
  },
  {
    id: "gloves",
    label: "Gloves",
    href: "/gloves",
    note: "Motorcycle gloves, MMA gloves, boxing gloves and certified leather safety gloves.",
    products: ["Motorcycle Gloves", "MMA Gloves", "Boxing Gloves", "Safety Gloves"],
  },
  {
    id: "jackets",
    label: "Jackets",
    href: "/jackets",
    note: "Motorcycle jackets, leather jackets and textile riding jackets.",
    products: ["Motorcycle Jackets", "Leather Jackets", "Textile Jackets", "Riding Jackets"],
  },
  {
    id: "pvc-patches",
    label: "PVC Patches",
    href: "/pvc-patches",
    note: "Custom PVC patches, rubber patches and morale patches for uniforms and gear.",
    products: ["Velcro Patches", "Rubber Patches", "Morale Patches", "Custom Shape Patches"],
  },
];

const mainLinks = [
  { label: "About", href: "/about" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
];

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function Header() {
  const [open, setOpen]               = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled]       = useState(false);
const [activeMenu, setActiveMenu] = useState<string | null>(null); // which product card is hovered
  const headerRef = useRef<HTMLElement | null>(null);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Click-outside + Escape to close
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
  if (!headerRef.current?.contains(e.target as Node)) {
    setProductsOpen(false);
    setOpen(false);
  }
};
const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") { setProductsOpen(false); setOpen(false); }
};
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const closeAll = () => { setOpen(false); setProductsOpen(false); };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full"
      style={{ transition: "box-shadow .3s ease" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800;900&family=Bebas+Neue&family=Rajdhani:wght@600;700&display=swap');

        /* ── Font roles ── */
        .HF  { font-family:'Saira Condensed',sans-serif; font-weight:900; }
        .HS  { font-family:'Bebas Neue',sans-serif; }
        .HB  { font-family:'Rajdhani',sans-serif; font-weight:700; }
        .HM  { font-family:'Rajdhani',sans-serif; font-weight:600; }

        /* ── Top bar ── */
        .h-topbar {
          background:#09090b;
          border-bottom:1px solid rgba(255,255,255,.06);
        }

        /* ── Main nav bar ── */
        .h-nav {
          background:#fff;
          border-bottom:1px solid rgba(0,0,0,.08);
          transition:box-shadow .3s ease, background .3s ease;
        }
        .h-nav.scrolled {
          box-shadow:0 8px 40px -20px rgba(0,0,0,.35);
        }

        /* ── Left red accent bar ── */
        .h-accent {
          position:absolute;
          left:0; top:0; bottom:0;
          width:3px;
          background:#DC2626;
        }

        /* ── Nav links ── */
        .h-link {
          position:relative;
          font-family:'Rajdhani',sans-serif;
          font-weight:700;
          font-size:12px;
          text-transform:uppercase;
          letter-spacing:.1em;
          color:#3f3f46;
          padding:8px 12px;
          transition:color .2s ease;
          white-space:nowrap;
        }
        .h-link:hover, .h-link.active { color:#DC2626; }
        .h-link::after {
          content:'';
          position:absolute;
          left:12px; right:12px; bottom:4px;
          height:2px;
          background:#DC2626;
          transform:scaleX(0);
          transform-origin:left;
          transition:transform .22s ease;
        }
        .h-link:hover::after, .h-link.active::after { transform:scaleX(1); }

        /* ── Products button ── */
        .h-products-btn {
          display:inline-flex;
          align-items:center;
          gap:5px;
          font-family:'Rajdhani',sans-serif;
          font-weight:700;
          font-size:12px;
          text-transform:uppercase;
          letter-spacing:.1em;
          color:#3f3f46;
          padding:8px 12px;
          background:transparent;
          border:none;
          cursor:pointer;
          transition:color .2s ease;
          white-space:nowrap;
          position:relative;
        }
        .h-products-btn:hover, .h-products-btn.active { color:#DC2626; }
        .h-products-btn::after {
          content:'';
          position:absolute;
          left:12px; right:12px; bottom:4px;
          height:2px;
          background:#DC2626;
          transform:scaleX(0);
          transform-origin:left;
          transition:transform .22s ease;
        }
        .h-products-btn:hover::after, .h-products-btn.active::after { transform:scaleX(1); }

        .h-chevron {
          display:inline-block;
          font-size:9px;
          transition:transform .22s ease;
        }
        .h-chevron.up { transform:rotate(180deg); }

        /* ── Dropdown ── */
        @keyframes hDrop {
          from { opacity:0; transform:translateY(-6px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .h-dropdown {
          animation:hDrop 200ms cubic-bezier(.2,.8,.2,1) both;
          position:absolute;
          left:0; top:100%;
          width:100%;
          background:#fff;
          border-top:2px solid #DC2626;
          border-bottom:1px solid rgba(0,0,0,.08);
          box-shadow:0 28px 60px -28px rgba(0,0,0,.45);
          z-index:99;
        }

        /* ── Dropdown product cards ── */
        .h-prod-card {
          border:1px solid rgba(0,0,0,.08);
          background:#fff;
          transition:transform .25s ease, border-color .25s ease, box-shadow .25s ease;
          position:relative;
          overflow:hidden;
        }
        .h-prod-card::before {
          content:'';
          position:absolute;
          left:0; top:0; bottom:0;
          width:3px;
          background:#DC2626;
          transform:scaleY(0);
          transform-origin:top;
          transition:transform .25s ease;
        }
        .h-prod-card:hover::before { transform:scaleY(1); }
        .h-prod-card:hover {
          transform:translateY(-4px);
          border-color:rgba(220,38,38,.4);
          box-shadow:0 20px 48px -24px rgba(220,38,38,.3);
        }

        /* ── Chip tags ── */
        .h-chip {
          font-family:'Rajdhani',sans-serif;
          font-weight:700;
          font-size:10px;
          text-transform:uppercase;
          letter-spacing:.08em;
          color:#52525b;
          border:1px solid rgba(0,0,0,.09);
          background:#f4f4f5;
          padding:3px 8px;
          transition:background .2s, border-color .2s, color .2s;
        }
        .h-prod-card:hover .h-chip {
          background:#fee2e2;
          border-color:rgba(220,38,38,.25);
          color:#991B1B;
        }

        /* ── CTA buttons ── */
        .h-btn-red {
          font-family:'Rajdhani',sans-serif;
          font-weight:700;
          font-size:11px;
          text-transform:uppercase;
          letter-spacing:.1em;
          background:#DC2626;
          color:#fff;
          padding:0 18px;
          min-height:38px;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          transition:background .2s ease, transform .15s ease;
          white-space:nowrap;
        }
        .h-btn-red:hover { background:#000; transform:translateY(-1px); }

        .h-btn-outline {
          font-family:'Rajdhani',sans-serif;
          font-weight:700;
          font-size:11px;
          text-transform:uppercase;
          letter-spacing:.1em;
          border:1px solid rgba(0,0,0,.18);
          color:#18181b;
          padding:0 16px;
          min-height:38px;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          transition:border-color .2s ease, color .2s ease, transform .15s ease;
          white-space:nowrap;
        }
        .h-btn-outline:hover { border-color:#DC2626; color:#DC2626; transform:translateY(-1px); }

        /* ── Hamburger bars ── */
        .h-bar {
          display:block;
          width:22px;
          height:2px;
          background:#18181b;
          transition:transform .25s ease, opacity .25s ease;
        }

        /* ── Mobile drawer ── */
        @keyframes hSlide {
          from { opacity:0; transform:translateY(-4px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .h-mobile {
          animation:hSlide 200ms cubic-bezier(.2,.8,.2,1) both;
          border-top:2px solid #DC2626;
          background:#fff;
        }

        .h-mob-link {
          font-family:'Rajdhani',sans-serif;
          font-weight:700;
          font-size:13px;
          text-transform:uppercase;
          letter-spacing:.1em;
          color:#18181b;
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:14px 16px;
          border-bottom:1px solid rgba(0,0,0,.07);
          transition:color .2s, background .2s;
        }
        .h-mob-link:hover { color:#DC2626; background:#fef2f2; }

        .h-mob-prod {
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:14px 16px;
          margin:8px 12px;
          background:#fff;
          border:1px solid rgba(0,0,0,.12);
          border-radius:4px;
          box-shadow:0 1px 2px rgba(0,0,0,.04);
          transition:background .2s, border-color .2s, transform .15s;
        }
        .h-mob-prod:active { transform:scale(0.97); }
        .h-mob-prod:hover { background:#fef2f2; border-color:rgba(220,38,38,.35); }

        /* ── Scan line on top of header ── */
        @keyframes hScan {
          0%   { transform:translateX(-100%) skewX(-14deg); opacity:0; }
          10%  { opacity:1; }
          90%  { opacity:1; }
          100% { transform:translateX(200%) skewX(-14deg); opacity:0; }
        }
        .h-scan { animation:hScan 6s ease-in-out infinite; }

        /* ── Whatsapp pulse dot ── */
        @keyframes hPulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.5)} }
        .h-dot { animation:hPulse 2s ease-in-out infinite; }

        @media (prefers-reduced-motion:reduce) {
          *,*::before,*::after { animation:none !important; transition:none !important; }
        }
      `}</style>

      {/* ── TOP BAR (dark strip) ── */}
      <div className="h-topbar hidden sm:block">
        <div className="mx-auto flex max-w-[1760px] items-center justify-between gap-6 px-5 py-2 sm:px-8 lg:px-12 xl:px-16">
          <p className="HB text-[10px] uppercase tracking-[.2em] text-zinc-400">
            Velrox Industries — OEM Manufacturer · Sialkot, Pakistan
          </p>
          <div className="flex items-center gap-5">
            <a href="https://wa.me/923194194612"
              className="HB flex items-center gap-2 text-[10px] uppercase tracking-[.12em] text-zinc-400 transition hover:text-green-400">
              <span className="h-dot h-1.5 w-1.5 rounded-full bg-green-500" />
              WhatsApp: +92 319 4194612
            </a>
            <span className="h-px w-px bg-white/20 self-stretch" />
            <a href="mailto:info@Velroxindustries.com"
              className="HB text-[10px] uppercase tracking-[.12em] text-zinc-400 transition hover:text-red-400">
              info@Velroxindustries.com
            </a>
          </div>
        </div>
      </div>

      {/* ── MAIN NAV BAR ── */}
      <nav className={`h-nav relative ${scrolled ? "scrolled" : ""}`}>
        {/* Left red accent bar */}
        <div className="h-accent" />

        {/* Scan line on top edge */}
        <div className="absolute top-0 left-0 right-0 h-px overflow-hidden bg-black/5">
          <div className="h-scan h-full w-1/3 bg-gradient-to-r from-transparent via-red-600/60 to-transparent" />
        </div>

        <div className="mx-auto flex min-h-[70px] max-w-[1760px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12 xl:px-16">

          {/* Logo */}
          <Link to="/" onClick={closeAll} aria-label="Velrox Industries home"
            className="flex shrink-0 items-center gap-3">
            {/* Fallback text logo if /logo.png missing */}
            <img src="/logo.png" alt="Velrox Industries"
              className="h-11 w-auto object-contain"
              onError={(e) => { e.currentTarget.style.display = "none"; }} />
            {/* Always render text logo as backup */}
            <div className="flex items-center gap-0">
              <span className="HS text-3xl leading-none text-black tracking-wider">VELROX</span>
              <span className="HS text-3xl leading-none text-red-700 tracking-wider">INDUSTRIES</span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden items-center lg:flex">
            <Link to="/" onClick={closeAll} className="h-link">Home</Link>

            <button
              type="button"
              onClick={() => { setProductsOpen((v) => !v); setOpen(false); }}
              aria-haspopup="true"
              aria-expanded={productsOpen}
              className={`h-products-btn ${productsOpen ? "active" : ""}`}
            >
              Products
              <span className={`h-chevron ${productsOpen ? "up" : ""}`}>▾</span>
            </button>

            {mainLinks.map((l) => (
              <Link key={l.label} to={l.href} onClick={closeAll} className="h-link">{l.label}</Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a href="https://wa.me/923194194612" onClick={closeAll} className="h-btn-outline">
              WhatsApp
            </a>
            <Link to="/contact" onClick={closeAll} className="h-btn-red">
              Request RFQ →
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => { setOpen((v) => !v); setProductsOpen(false); }}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-black/10 bg-white lg:hidden"
          >
            <span className="h-bar" style={open ? { transform: "translateY(7px) rotate(45deg)" } : {}} />
            <span className="h-bar" style={open ? { opacity: 0 } : {}} />
            <span className="h-bar" style={open ? { transform: "translateY(-7px) rotate(-45deg)" } : {}} />
          </button>
        </div>
      </nav>

      {/* ── DESKTOP PRODUCTS DROPDOWN ── */}
      {productsOpen && (
        <div className="h-dropdown">
          <div className="mx-auto max-w-[1760px] px-5 py-7 sm:px-8 lg:px-12 xl:px-16">

            {/* Dropdown header */}
            <div className="mb-6 flex items-end justify-between gap-6">
              <div>
                <p className="HB text-[10px] uppercase tracking-[.24em] text-red-700 mb-1">
                  Product Divisions
                </p>
                <h2 className="HF text-4xl uppercase leading-none text-black">
                  Choose What You Want to Source
                </h2>
              </div>
              <Link to="/contact" onClick={closeAll}
                className="HB hidden text-[11px] uppercase tracking-[.1em] text-red-700 transition hover:text-black xl:inline-flex items-center gap-2">
                Need custom production? <span>→</span>
              </Link>
            </div>

            {/* Division cards */}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {productMenus.map((m, i) => (
                <Link key={m.id} to={m.href} onClick={closeAll}
                  className="h-prod-card block p-5"
                  onMouseEnter={() => setActiveMenu(m.id)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  {/* Number + title row */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="HF text-2xl uppercase leading-tight text-black">{m.label}</h3>
                    <span className="HS text-2xl text-red-700/30 shrink-0">
                      0{i + 1}
                    </span>
                  </div>

                  <p className="HM text-[13px] leading-relaxed text-zinc-600 mb-4">{m.note}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {m.products.map((p) => (
                      <span key={p} className="h-chip">{p}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 HB text-[11px] uppercase tracking-[.1em] text-red-700">
                    View Category
                    <span className="transition-transform duration-200" style={activeMenu === m.id ? { transform: "translateX(4px)" } : {}}>→</span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Bottom strip inside dropdown */}
            <div className="mt-5 flex items-center justify-between gap-6 border-t border-black/8 pt-5">
              <div className="flex items-center gap-6">
                <div>
                  <p className="HS text-2xl text-black leading-none">OEM</p>
                  <p className="HB text-[9px] uppercase tracking-widest text-zinc-400">Private Label</p>
                </div>
                <div className="h-8 w-px bg-black/10" />
                <div>
                  <p className="HS text-2xl text-black leading-none">B2B</p>
                  <p className="HB text-[9px] uppercase tracking-widest text-zinc-400">Bulk Buyers</p>
                </div>
                <div className="h-8 w-px bg-black/10" />
                <div>
                  <p className="HS text-2xl text-black leading-none">10+</p>
                  <p className="HB text-[9px] uppercase tracking-widest text-zinc-400">Low MOQ</p>
                </div>
              </div>
              <Link to="/contact" onClick={closeAll} className="h-btn-red">
                Request Manufacturing Quote →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── MOBILE DRAWER ── */}
      {open && (
        <div className="h-mobile lg:hidden">
          <div className="mx-auto max-w-[1760px] px-4 pb-5 pt-2">

            {/* Main links */}
            <Link to="/" onClick={closeAll} className="h-mob-link">
              <span>Home</span>
              <span className="HB text-[10px] text-zinc-400">→</span>
            </Link>
            {mainLinks.map((l) => (
              <Link key={l.label} to={l.href} onClick={closeAll} className="h-mob-link">
                <span>{l.label}</span>
                <span className="HB text-[10px] text-zinc-400">→</span>
              </Link>
            ))}

            {/* Products section — names only, no details/chips */}
            <div className="mt-4 border border-black/8">
              <div className="flex items-center gap-3 border-b border-black/8 bg-zinc-950 px-4 py-3">
                <span className="h-1.5 w-1.5 bg-red-600 rounded-full" />
                <p className="HB text-[10px] uppercase tracking-[.22em] text-zinc-300">
                  Product Divisions
                </p>
              </div>
              {productMenus.map((m, i) => (
                <Link key={m.id} to={m.href} onClick={closeAll} className="h-mob-prod">
                  <span className="flex items-center gap-3">
                    <span className="HS text-base text-red-700/60 shrink-0">0{i + 1}</span>
                    <span className="HF text-xl uppercase leading-tight text-black">{m.label}</span>
                  </span>
                  <span className="HB text-red-700 text-sm shrink-0">→</span>
                </Link>
              ))}
            </div>

            {/* Mobile CTAs */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a href="https://wa.me/923194194612" onClick={closeAll}
                className="h-btn-outline">
                WhatsApp
              </a>
              <Link to="/contact" onClick={closeAll} className="h-btn-red">
                Request RFQ
              </Link>
            </div>

            {/* Bottom info strip */}
            <div className="mt-4 border border-black/8 bg-zinc-50 px-4 py-3">
              <p className="HB text-[10px] uppercase tracking-[.16em] text-zinc-400">
                OEM Manufacturer · Sialkot, Pakistan · Low MOQ · Samples Available
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}