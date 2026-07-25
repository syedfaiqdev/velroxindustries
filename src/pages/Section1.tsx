import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async"; // npm i react-helmet-async
import { supabase } from "../lib/Supabaseclient";

/* ============================================================
   1. TYPES (match Supabase table columns)
   ============================================================ */

type HeroSlide = {
  id: number;
  image: string;
  eyebrow: string;
  index: string;
  title: string;
  description: string;
  products: string[];
  primary_label: string;
  primary_link: string;
};

type Division = {
  id: number;
  number: string;
  title: string;
  href: string;
  image: string;
  description: string;
  items: string[];
};

type MotorcycleProduct = {
  id: number;
  sku: string;
  slug: string;
  image: string;
  title: string;
  tag: string;
  category: string;
  color: string;
  short_description: string;
};

/* ============================================================
   2. STATIC CONFIG / CONTENT (non-data UI copy — left as-is)
   ============================================================ */

const HERO_INTERVAL = 7200;
const SITE_URL = "https://www.Velroxindustries.com"; // ⚠️ set to your real production domain

const TRUST_POINTS = [
  "Custom Logo & Labels",
  "Sampling Before Bulk",
  "Low MOQ Options",
  "Export-Ready Packing",
  "OEM Private Label",
  "Sialkot Manufacturer",
];

const BUYER_VALUES = [
  {
    title: "OEM Production",
    text: "Repeat private-label manufacturing for buyers who need stable bulk supply.",
  },
  {
    title: "Custom Branding",
    text: "Logo, labels, colors, materials, sizing and packaging prepared for your order.",
  },
  {
    title: "Export Support",
    text: "Clear B2B communication from sampling to production and packing.",
  },
];

const STATS = [
  { value: "4", label: "Core Divisions" },
  { value: "OEM", label: "Private Label" },
  { value: "B2B", label: "Bulk Buyers" },
  { value: "USA / EU", label: "Export Focus" },
];

const PROCESS_STEPS = [
  { n: "01", text: "Send specs or sample" },
  { n: "02", text: "Confirm materials and branding" },
  { n: "03", text: "Approve sample details" },
  { n: "04", text: "Start bulk production" },
];

// Matches your real product categories across jackets/gloves/sportswear tables
const FEATURED_CATEGORIES = ["Jackets", "Gloves", "Sportswear", "Teamwear"];

/* ============================================================
   3. DATA FETCH HOOKS
   ============================================================ */

function useHeroSlides() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await supabase
        .from("hero_slides")
        .select("*")
        .order("id", { ascending: true });
      if (active) {
        if (error) console.error("hero_slides fetch error:", error);
        setSlides(data ?? []);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { slides, loading };
}

function useDivisions() {
  const [divisions, setDivisions] = useState<Division[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await supabase
        .from("divisions")
        .select("*")
        .order("number", { ascending: true });
      if (active) {
        if (error) console.error("divisions fetch error:", error);
        setDivisions(data ?? []);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { divisions, loading };
}

function useMotorcycleProducts() {
  const [products, setProducts] = useState<MotorcycleProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await supabase.from("motorcycle_products").select("*");
      if (active) {
        if (error) console.error("motorcycle_products fetch error:", error);
        setProducts(data ?? []);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { products, loading };
}

/* ============================================================
   4. SEO HEAD (title / meta / canonical / JSON-LD)
   ============================================================ */

function HomeSEO({ divisions }: { divisions: Division[] }) {
  const title = "Velroxindustries — OEM Sportswear, Gloves, Jackets & PVC Patches Manufacturer | Sialkot Export";
  const description =
    "Velroxindustries is a Sialkot-based OEM manufacturer producing private-label sportswear, teamwear, gloves, jackets and PVC patches for B2B importers and bulk buyers across the USA and EU. Custom branding, low MOQ, export-ready packing.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Velroxindustries",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sialkot",
      addressCountry: "PK",
    },
    makesOffer: divisions.map((division) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: division.title,
        description: division.description,
      },
    })),
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={SITE_URL} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={SITE_URL} />
      {divisions[0]?.image && <meta property="og:image" content={divisions[0].image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}

/* ============================================================
   5. GLOBAL STYLES
   ============================================================ */

const GlobalStyles = () => (
  <style>{`
    .F  { font-family:'Saira Condensed',sans-serif; font-weight:900; }
    .FS { font-family:'Saira Condensed',sans-serif; font-weight:700; }
    .FB { font-family:'Rajdhani',sans-serif; font-weight:700; }
    .FM { font-family:'Rajdhani',sans-serif; font-weight:600; }

    @keyframes heroPan { from{transform:scale(1.02)} to{transform:scale(1.12)} }
    @keyframes rise { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
    @keyframes progress { from{transform:scaleX(0)} to{transform:scaleX(1)} }
    @keyframes scanLine { 0%{transform:translateX(-120%) skewX(-14deg)} 100%{transform:translateX(240%) skewX(-14deg)} }
    @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
    @keyframes spinRing { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes borderGlow{ 0%,100%{border-color:rgba(220,38,38,.18)} 50%{border-color:rgba(220,38,38,.55)} }
    @keyframes lineGrow { from{width:0} to{width:100%} }

    .a-pan{animation:heroPan 7.2s ease-out forwards}
    .a-rise{animation:rise 700ms cubic-bezier(.18,.88,.26,1) both}
    .a-rise-b{animation:rise 700ms cubic-bezier(.18,.88,.26,1) 110ms both}
    .a-rise-c{animation:rise 700ms cubic-bezier(.18,.88,.26,1) 230ms both}
    .a-rise-d{animation:rise 700ms cubic-bezier(.18,.88,.26,1) 350ms both}
    .a-progress{transform-origin:left;animation:progress 7.2s linear forwards}
    .a-scan{animation:scanLine 5.5s ease-in-out infinite}
    .a-marquee{animation:marquee 38s linear infinite}
    .a-spin{animation:spinRing 24s linear infinite}
    .a-spin-r{animation:spinRing 18s linear infinite reverse}
    .a-float{animation:floatUp 6s ease-in-out infinite}
    .a-border{animation:borderGlow 4.5s ease-in-out infinite}
    .d1{animation-delay:80ms}.d2{animation-delay:160ms}.d3{animation-delay:240ms}.d4{animation-delay:320ms}

    .shimmer-red{background:linear-gradient(90deg,#DC2626 0%,#ff6060 40%,#DC2626 60%,#991B1B 100%);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}
    .noise::after{content:'';position:absolute;inset:0;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");opacity:.35}
    .dots{background-image:radial-gradient(circle,rgba(255,255,255,.12) 1px,transparent 1px);background-size:32px 32px}
    .redline{height:3px;background:#DC2626;animation:lineGrow 1s cubic-bezier(.2,.8,.2,1) both}

    .card-dark{border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);transition:transform .35s ease,border-color .35s,box-shadow .35s,background .35s}
    .card-dark:hover{transform:translateY(-6px);border-color:rgba(220,38,38,.45);background:rgba(220,38,38,.06);box-shadow:0 26px 62px -28px rgba(220,38,38,.28)}
    .card-light{border:1px solid rgba(0,0,0,.09);background:#fff;box-shadow:0 4px 24px -8px rgba(0,0,0,.1);transition:transform .35s ease,border-color .35s,box-shadow .35s}
    .card-light:hover{transform:translateY(-7px);border-color:#DC2626;box-shadow:0 28px 64px -22px rgba(185,28,28,.2)}
    .card-light img,.product-card img{transition:transform .7s ease,opacity .35s}
    .card-light:hover img{transform:scale(1.06);opacity:.92}
    .product-card{background:#0d0d0f;border:1px solid rgba(255,255,255,.08);transition:transform .35s ease,border-color .35s,box-shadow .35s}
    .product-card:hover{transform:translateY(-6px);border-color:rgba(220,38,38,.55);box-shadow:0 28px 60px -22px rgba(220,38,38,.24),0 8px 24px -8px rgba(0,0,0,.8)}
    .product-card:hover img{transform:scale(1.07);opacity:.92}
    .product-card:hover .product-action{background:#fff;color:#000}
    .step-item{border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);transition:background .3s,border-color .3s,transform .3s}
    .step-item:hover{background:rgba(220,38,38,.08);border-color:rgba(220,38,38,.45);transform:translateX(8px)}
    .nav-btn{transition:background .25s,border-color .25s,transform .2s}.nav-btn:hover,.nav-btn:focus-visible{background:#DC2626;border-color:#DC2626;transform:scale(1.08)}

    a:focus-visible, button:focus-visible { outline: 2px solid #DC2626; outline-offset: 3px; }

    @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
  `}</style>
);

/* ============================================================
   6. HERO SECTION
   ============================================================ */

function useHeroCarousel(slidesLength: number) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => setActive(index), []);
  const next = useCallback(
    () => setActive((current) => (slidesLength ? (current + 1) % slidesLength : 0)),
    [slidesLength]
  );
  const prev = useCallback(
    () =>
      setActive((current) =>
        slidesLength ? (current - 1 + slidesLength) % slidesLength : 0
      ),
    [slidesLength]
  );

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (!isPaused && slidesLength > 1) {
      intervalRef.current = setInterval(next, HERO_INTERVAL);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, next, slidesLength]);

  const pause = useCallback(() => setIsPaused(true), []);
  const resume = useCallback(() => setIsPaused(false), []);

  return { active, goTo, next, prev, pause, resume };
}

function HeroSection() {
  const { slides, loading } = useHeroSlides();
  const { active, goTo, next, prev, pause, resume } = useHeroCarousel(slides.length);

  if (loading) {
    return (
      <section className="relative flex min-h-screen items-center justify-center bg-zinc-950 text-white" aria-busy="true">
        <p className="FM sr-only">Loading Velroxindustries homepage content…</p>
      </section>
    );
  }

  if (!slides.length) {
    return (
      <section className="relative flex min-h-[40vh] items-center justify-center bg-zinc-950 text-white">
        <p className="FM text-sm text-zinc-400">No hero slides found. Add rows to the "hero_slides" table.</p>
      </section>
    );
  }

  const slide = slides[active];

  return (
    <section
      className="relative isolate min-h-screen overflow-hidden bg-zinc-950 text-white noise"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onFocus={pause}
      onBlur={resume}
      aria-label="Velroxindustries hero"
    >
      {/* Background slide images */}
      <div className="absolute inset-0">
        {slides.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              active === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={item.image}
              alt=""
              aria-hidden="true"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              decoding={index === 0 ? "sync" : "async"}
              className={`h-full w-full object-cover object-center ${
                active === index ? "a-pan" : "scale-105"
              }`}
            />
          </div>
        ))}
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(9,9,11,.98)_0%,rgba(9,9,11,.9)_44%,rgba(9,9,11,.45)_70%,rgba(9,9,11,.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,9,11,.92)_0%,transparent_44%)]" />
      <div className="absolute inset-0 dots opacity-[.14]" />
      <div className="absolute left-0 top-0 h-full w-[3px] bg-red-700" />
      <div className="a-spin absolute -right-32 -top-32 hidden h-[600px] w-[600px] rounded-full border border-red-700/10 border-t-red-700/35 xl:block" />
      <div className="a-spin-r absolute -right-20 -top-20 hidden h-[420px] w-[420px] rounded-full border border-red-700/10 border-b-red-700/20 xl:block" />
      <div className="absolute left-0 right-0 top-0 h-px overflow-hidden bg-white/[.06]">
        <div className="a-scan h-full w-1/4 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1760px] flex-col justify-between px-5 py-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <p className="FB text-[11px] uppercase tracking-[.28em] text-zinc-400">
            Velroxindustries — OEM Export Manufacturing
          </p>
          <p className="FB hidden text-[11px] uppercase tracking-[.22em] text-zinc-500 sm:block">
            {slide.index} / 0{slides.length}
          </p>
        </div>

        {/* Main copy + preview panel */}
        <div className="flex flex-1 flex-col justify-center py-12 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[1fr_450px] lg:items-center xl:grid-cols-[1fr_490px]">
            <div key={`copy-${active}`}>
              <div className="a-rise mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-red-600" />
                <span className="FB text-[11px] uppercase tracking-[.32em] text-red-400">
                  {slide.eyebrow}
                </span>
              </div>

              <h1
                className="F a-rise-b whitespace-pre-line uppercase leading-[.84] text-white"
                style={{ fontSize: "clamp(52px,8vw,124px)" }}
              >
                {slide.title}
              </h1>

              <p className="FM a-rise-c mt-7 max-w-xl text-base leading-relaxed text-white/70">
                {slide.description}
              </p>

              <div className="a-rise-d mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="FB inline-flex min-h-[54px] items-center gap-3 bg-red-700 px-9 py-3 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:gap-5 hover:bg-white hover:text-black"
                >
                  Request Quote <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to={slide.primary_link}
                  className="FB inline-flex min-h-[54px] items-center justify-center border border-white/20 bg-white/5 px-8 py-3 text-sm uppercase tracking-widest text-white backdrop-blur transition hover:border-red-700 hover:bg-red-700"
                >
                  {slide.primary_label}
                </Link>
              </div>
            </div>

            <aside key={`panel-${active}`} className="a-rise-b hidden lg:block">
              <div className="a-border relative overflow-hidden border border-white/10 bg-white/[.02]">
                <div className="relative h-[300px] overflow-hidden bg-black">
                  <img
                    src={slide.image}
                    alt={`${slide.eyebrow} manufacturing preview`}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  <span
                    className="FS pointer-events-none absolute right-4 top-2 select-none text-white/[.05]"
                    aria-hidden="true"
                    style={{ fontSize: "7rem", lineHeight: 1 }}
                  >
                    {slide.index}
                  </span>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="FB text-[10px] uppercase tracking-[.28em] text-red-400">
                      Manufacturing Division
                    </p>
                    <p className="F mt-1 text-3xl uppercase text-white">{slide.eyebrow}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-white/10 bg-white/[.02] p-3">
                  {slide.products.map((product) => (
                    <Link
                      key={product}
                      to={slide.primary_link}
                      className="card-dark FB px-4 py-3 text-[11px] uppercase tracking-[.18em] text-zinc-300"
                    >
                      {product}
                    </Link>
                  ))}
                </div>

                <div className="flex items-center gap-4 border-t border-white/10 bg-white/[.03] p-4">
                  <div className="border-r border-white/10 pr-4">
                    <p className="FS text-3xl text-red-500">OEM</p>
                    <p className="FB text-[10px] uppercase tracking-wider text-zinc-500">Private Label</p>
                  </div>
                  <p className="FM text-[13px] leading-relaxed text-white/55">
                    Send logo, materials, colors and quantity. We prepare your custom production.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Trust points + carousel nav */}
        <div className="grid gap-5 border-t border-white/10 pt-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="flex flex-wrap gap-2">
            {TRUST_POINTS.map((item) => (
              <span
                key={item}
                className="FB border border-white/10 bg-black/30 px-4 py-2 text-[10px] uppercase tracking-[.2em] text-zinc-300 backdrop-blur"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="nav-btn FB flex h-11 w-11 items-center justify-center border border-white/15 bg-black/40 text-sm text-white backdrop-blur"
            >
              ‹
            </button>

            <div className="flex gap-2">
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-pressed={active === index}
                  aria-label={`Show ${item.eyebrow} slide`}
                  className={`relative overflow-hidden border px-4 py-2 text-left transition-all duration-300 ${
                    active === index
                      ? "border-red-600 bg-red-700/10"
                      : "border-white/10 bg-white/[.04] hover:border-white/25"
                  }`}
                >
                  <span className="FB block text-[10px] uppercase tracking-[.2em] text-red-400">
                    {item.index}
                  </span>
                  <span className="F block text-sm uppercase leading-none text-white">
                    {item.eyebrow}
                  </span>
                  {active === index && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                      <span key={active} className="a-progress block h-full bg-red-600" />
                    </span>
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="nav-btn FB flex h-11 w-11 items-center justify-center border border-white/15 bg-black/40 text-sm text-white backdrop-blur"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   7. TRUST MARQUEE
   ============================================================ */

function TrustMarquee() {
  const loopedItems = [...TRUST_POINTS, ...TRUST_POINTS, ...TRUST_POINTS, ...TRUST_POINTS];

  return (
    <div className="relative overflow-hidden border-y border-red-900/40 bg-red-700 py-4">
      <div className="a-marquee flex w-[200%] gap-10 whitespace-nowrap" aria-hidden="true">
        {loopedItems.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="FB flex items-center gap-10 text-sm uppercase tracking-[.22em] text-white"
          >
            {item} <span className="h-2 w-2 shrink-0 bg-white/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   8. ABOUT SECTION
   ============================================================ */

function AboutSection({ divisions }: { divisions: Division[] }) {
  const showcaseImage = divisions[0]?.image;

  return (
    <div className="relative z-10 mx-auto grid max-w-[1760px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center xl:gap-24">
      <div className="relative">
        <div className="relative overflow-hidden bg-zinc-950 shadow-2xl shadow-black/20">
          {showcaseImage && (
            <img
              src={showcaseImage}
              alt={`${divisions[0]?.title ?? "Velroxindustries"} manufacturing showcase`}
              loading="lazy"
              className="h-[460px] w-full object-cover opacity-85 transition duration-700 hover:scale-105 sm:h-[580px]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
          <div className="absolute left-5 top-5 border border-white/15 bg-black/65 px-4 py-3 backdrop-blur-md sm:left-7 sm:top-7">
            <p className="FB mb-1 text-[10px] uppercase tracking-[.22em] text-red-400">
              B2B Manufacturer
            </p>
            <p className="F text-2xl uppercase text-white">Export Supply</p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <p className="FB mb-2 text-[10px] uppercase tracking-[.26em] text-red-400">
              About Velroxindustries
            </p>
            <h2 className="F uppercase leading-[.9] text-white" style={{ fontSize: "clamp(32px,4vw,56px)" }}>
              OEM manufacturing for serious product buyers
            </h2>
          </div>
        </div>

        <div className="a-float absolute -bottom-6 right-4 hidden max-w-[260px] border border-black/10 bg-white p-5 shadow-2xl shadow-black/20 sm:block">
          <p className="FB mb-2 text-[10px] uppercase tracking-[.22em] text-zinc-400">Main Focus</p>
          <p className="F text-2xl uppercase leading-tight text-black">
            Sportswear, Teamwear, Gloves, Jackets & PVC Patches
          </p>
        </div>
      </div>

      <div className="lg:pl-4">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-red-700" />
          <p className="FB text-[11px] uppercase tracking-[.32em] text-red-700">Manufacturing Partner</p>
        </div>
        <h2 className="F uppercase leading-[.88] text-black" style={{ fontSize: "clamp(42px,5vw,74px)" }}>
          Built for brands, <span className="shimmer-red">importers</span>
          <br />and bulk buyers
        </h2>
        <div className="redline mt-7 max-w-[80px]" />
        <p className="FM mt-6 max-w-2xl text-base leading-relaxed text-zinc-700">
          Velroxindustries manufactures private-label products for buyers who need reliable production,
          custom branding and export-ready order support.
        </p>
        <p className="FM mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-500">
          Four clear divisions — sportswear & teamwear, gloves, jackets, and PVC patches — keep
          sourcing simple and help buyers move faster from idea to sample and bulk production.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {BUYER_VALUES.map((item, index) => (
            <article key={item.title} className={`card-light a-rise p-5 d${index + 1}`}>
              <div className="mb-4 h-[3px] w-8 bg-red-700" />
              <h3 className="F text-2xl uppercase leading-none text-black">{item.title}</h3>
              <p className="FM mt-3 text-[13px] leading-relaxed text-zinc-600">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 border-y border-black/10 py-7 sm:grid-cols-4">
          {STATS.map((item, index) => (
            <div key={item.label} className={`a-rise d${index + 1}`}>
              <p className="FS text-4xl text-red-700">{item.value}</p>
              <p className="FB mt-1 text-[10px] uppercase tracking-widest text-zinc-500">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-9">
          <a
            href="#products"
            className="FB inline-flex min-h-[54px] items-center gap-3 bg-red-700 px-9 py-4 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:gap-5 hover:bg-black"
          >
            View Product Divisions <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   9. PRODUCT DIVISIONS
   ============================================================ */

function DivisionsSection({ divisions, loading }: { divisions: Division[]; loading: boolean }) {
  if (loading) return null;

  return (
    <div id="products" className="relative z-10 mx-auto mt-28 max-w-[1760px] border-t border-black/10 pt-16">
      <div className="mb-12 grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-red-700" />
            <p className="FB text-[11px] uppercase tracking-[.32em] text-red-700">Product Divisions</p>
          </div>
          <h2 className="F uppercase leading-[.88] text-black" style={{ fontSize: "clamp(36px,4.5vw,66px)" }}>
            Choose the category
            <br />you want to source
          </h2>
        </div>
        <p className="FM max-w-2xl border-l-4 border-red-700 pl-5 text-[15px] leading-relaxed text-zinc-600">
          Each division has a clear product path so buyers can quickly send specifications,
          references and branding details without confusion.
        </p>
      </div>

      {!divisions.length ? (
        <p className="FM text-sm text-zinc-500">No divisions found. Add rows to the "divisions" table.</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {divisions.map((division, index) => (
            <article key={division.id} className={`card-light a-rise overflow-hidden d${index + 1}`}>
              <Link to={division.href} className="block">
                <div className="relative h-64 overflow-hidden bg-black">
                  <img
                    src={division.image}
                    alt={`${division.title} manufacturing division`}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="F absolute left-4 top-4 bg-red-700 px-3 py-2 text-sm uppercase tracking-[.18em] text-white">
                    {division.number}
                  </span>
                  <h3
                    className="F absolute bottom-4 left-5 right-5 uppercase leading-[.9] text-white"
                    style={{ fontSize: "clamp(24px,2.6vw,34px)" }}
                  >
                    {division.title}
                  </h3>
                </div>
              </Link>
              <div className="p-6">
                <p className="FM text-[14px] leading-relaxed text-zinc-600">{division.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {division.items.map((item) => (
                    <span
                      key={item}
                      className="FB border border-black/10 bg-zinc-50 px-3 py-[6px] text-[11px] uppercase tracking-wide text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <Link
                  to={division.href}
                  className="FB mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-wide text-red-700 transition hover:gap-3 hover:text-black"
                >
                  View Category <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-10 grid gap-6 bg-zinc-950 p-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:p-8">
        <div>
          <p className="FB mb-3 text-[10px] uppercase tracking-[.24em] text-red-400">Custom OEM Orders</p>
          <h3 className="F uppercase leading-[.9] text-white" style={{ fontSize: "clamp(28px,3vw,46px)" }}>
            Send specs, sample photos, logo, materials and target quantity.
          </h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {PROCESS_STEPS.map((step) => (
            <div key={step.n} className="step-item flex items-center gap-4 px-4 py-4">
              <span className="FS shrink-0 text-2xl text-red-500" aria-hidden="true">{step.n}</span>
              <span className="FB text-[11px] uppercase tracking-wide text-white">{step.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   10. FEATURED PRODUCTS
   ============================================================ */

function useFeaturedProducts(products: MotorcycleProduct[]) {
  return useMemo(() => {
    const chosen = FEATURED_CATEGORIES.flatMap((category) =>
      products.filter((product) => product.category === category).slice(0, 2)
    );
    return chosen.length ? chosen.slice(0, 8) : products.slice(0, 8);
  }, [products]);
}

function FeaturedProductsSection() {
  const { products, loading } = useMotorcycleProducts();
  const featuredProducts = useFeaturedProducts(products);

  if (loading) {
    return (
      <section className="relative overflow-hidden bg-[#080809] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32 xl:px-16" aria-busy="true">
        <p className="FM sr-only">Loading featured products…</p>
      </section>
    );
  }

  return (
    <section
      id="featured-products"
      className="relative overflow-hidden bg-[#080809] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32 xl:px-16"
    >
      <div className="absolute inset-0 dots opacity-[.08]" />
      <div className="absolute left-0 top-0 h-[2px] w-full overflow-hidden bg-white/[.05]">
        <div className="a-scan h-full w-1/4 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1760px]">
        {/* Section header */}
        <div className="relative mb-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="FS pointer-events-none absolute -top-4 right-0 select-none text-white/[.025]"
            style={{ fontSize: "clamp(70px,12vw,180px)", lineHeight: 1 }}
          >
            PRODUCTS
          </div>

          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-red-500" />
                <p className="FB text-[11px] uppercase tracking-[.32em] text-red-400">Featured Products</p>
              </div>
              <h2 className="F uppercase leading-[.88]" style={{ fontSize: "clamp(40px,5.5vw,80px)" }}>
                Ready to <span className="shimmer-red">Customize</span>
                <br />and Ship in Bulk
              </h2>
              <p className="FM mt-5 max-w-xl text-[15px] leading-relaxed text-white/65">
                Browse real production-ready designs. Each product opens its own detail page with
                photos, specifications and a direct inquiry form.
              </p>
            </div>

            <Link
              to="/jackets"
              className="FB inline-flex min-h-[54px] items-center justify-center gap-3 whitespace-nowrap bg-red-700 px-8 py-4 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:gap-5 hover:bg-white hover:text-black"
            >
              View Full Catalogue <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Product grid */}
        {!featuredProducts.length ? (
          <p className="FM text-sm text-white/50">
            No products found. Add rows to the "motorcycle_products" table.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <article key={product.sku} className={`product-card a-rise d${(index % 4) + 1} overflow-hidden`}>
                <Link to={`/motorcycle-gear/product/${product.slug}`} className="group block">
                  <div className="relative h-64 overflow-hidden bg-black">
                    <img
                      src={product.image}
                      alt={`${product.title} — ${product.category} in ${product.color}`}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,#0d0d0f_0%,rgba(0,0,0,.18)_48%,transparent_100%)]" />
                    <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-3">
                      <span className="FB border border-white/10 bg-black/70 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/70 backdrop-blur">
                        {product.sku}
                      </span>
                      <span className="FB border border-red-700/20 bg-red-700/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-red-400 backdrop-blur">
                        {product.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="FB mb-1 text-[10px] uppercase tracking-[.24em] text-red-400">
                        {product.category} / {product.color}
                      </p>
                      <h3 className="F text-3xl uppercase leading-[.9] text-white">{product.title}</h3>
                    </div>
                  </div>

                  <div className="h-[2px] bg-white/[.04]">
                    <span className="block h-full w-1/3 bg-red-700 transition-all duration-500 group-hover:w-full" />
                  </div>

                  <div className="relative p-5">
                    <span
                      className="FS pointer-events-none absolute bottom-0 right-2 select-none text-white/[.03]"
                      aria-hidden="true"
                      style={{ fontSize: "5.5rem", lineHeight: 1 }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="FM relative z-10 line-clamp-2 min-h-[44px] text-[13px] leading-[1.7] text-white/60">
                      {product.short_description}
                    </p>
                    <div className="relative z-10 mt-4 flex flex-wrap gap-1.5">
                      {[product.category, "OEM", product.color].map((item) => (
                        <span
                          key={item}
                          className="FB border border-white/10 bg-white/[.04] px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/65"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="relative z-10 mt-5 border-t border-white/10 pt-4">
                      <span className="product-action FB inline-flex w-full items-center justify-center gap-2 bg-red-700 px-3 py-3 text-[11px] uppercase tracking-wider text-white transition">
                        View Product <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA banner */}
        <div className="a-border relative mt-12 grid gap-6 overflow-hidden border border-red-700/20 bg-red-700/[.04] p-6 lg:grid-cols-[1fr_auto] lg:items-center lg:p-8">
          <span className="absolute inset-y-0 left-0 w-[3px] bg-red-700" />
          <div>
            <p className="FB mb-2 text-[11px] uppercase tracking-[.3em] text-red-400">
              Need a custom product?
            </p>
            <h3 className="F uppercase leading-[.9]" style={{ fontSize: "clamp(28px,3.2vw,46px)" }}>
              Open a product first, then request it with exact requirements.
            </h3>
          </div>
          <Link
            to="/jackets"
            className="FB inline-flex min-h-[54px] items-center justify-center gap-3 whitespace-nowrap bg-red-700 px-9 py-3.5 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:gap-5 hover:bg-white hover:text-black"
          >
            Browse Catalogue <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   11. PAGE ASSEMBLY
   ============================================================ */

export default function HomeSections() {
  const { divisions, loading: divisionsLoading } = useDivisions();

  return (
    <main className="w-full overflow-hidden bg-white text-black">
      <HomeSEO divisions={divisions} />
      <GlobalStyles />

      <HeroSection />
      <TrustMarquee />

      <section
        id="about"
        className="relative overflow-hidden bg-white px-5 py-24 text-black sm:px-8 lg:px-12 lg:py-32 xl:px-16"
      >
        <div className="absolute left-0 top-0 hidden h-full w-[30%] bg-zinc-100 lg:block" />
        <AboutSection divisions={divisions} />
        <DivisionsSection divisions={divisions} loading={divisionsLoading} />
      </section>

      <FeaturedProductsSection />
    </main>
  );
}