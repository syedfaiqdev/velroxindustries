import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "../lib/Supabaseclient";
import Seo from "../components/Seo";

type Product = {
  id: number;
  title: string;
  category: string;
  color: string;
  tag: string;
  image: string;
  slug: string;
};

const CATS = [
  "All",
  "Velcro Patches",
  "Rubber Patches",
  "Morale Patches",
  "Custom Shape Patches",
  "Glow in the Dark Patches",
  "Reflective Patches",
  "3D Raised Patches",
  "Iron-On Patches",
  "Sew-On Patches",
  "PVC Keychains",
];
const COLORS = ["All", "Black", "Red", "Blue", "White", "Grey", "Green", "Multicolor"];
const TAGS = ["All", "Best Seller", "OEM Ready", "Custom Label"];
const PER_PAGE = 16;


const TAG_META: Record<string, { bg: string; text: string }> = {
  "Best Seller": { bg: "#DC2626", text: "#fff" },
  "OEM Ready": { bg: "#1d4ed8", text: "#fff" },
  "Custom Label": { bg: "#15803d", text: "#fff" },
};

const COLOR_DOT: Record<string, string> = {
  Black: "#111111",
  Red: "#DC2626",
  Blue: "#1d4ed8",
  White: "#f8fafc",
  Grey: "#71717a",
  Green: "#15803d",
  Multicolor: "conic-gradient(#DC2626,#1d4ed8,#15803d,#eab308,#DC2626)",
};

function usePvcPatchesProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await supabase
        .from("pvc_patches_products")
        .select("*")
        .order("id", { ascending: true });
      if (active) {
        if (error) console.error("pvc_patches_products fetch error:", error);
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

function Card({ p }: { p: Product }) {
  const tm = TAG_META[p.tag] ?? { bg: "#DC2626", text: "#fff" };
  const isGradient = p.color === "Multicolor";

  return (
    <article className="group overflow-hidden border border-black/10 bg-white transition duration-200 hover:border-red-600/60 hover:shadow-md">
      <div className="relative h-60 overflow-hidden bg-zinc-950">
        <img
          src={p.image}
          alt={`${p.title} — custom ${p.category.toLowerCase()} in ${p.color.toLowerCase()}`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        <span
          className="absolute left-3 top-3 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em]"
          style={{ background: tm.bg, color: tm.text }}
        >
          {p.tag}
        </span>

        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-black/55 px-3 py-3">
          <span className="font-ui text-[10px] font-black uppercase tracking-[0.18em] text-white/80">
            {p.category}
          </span>
          <span className="font-ui flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-white/60">
            <span
              className="h-2 w-2 rounded-full border border-white/40"
              style={isGradient ? { background: COLOR_DOT[p.color] } : { backgroundColor: COLOR_DOT[p.color] ?? "#999" }}
            />
            {p.color}
          </span>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 opacity-0 transition duration-200 group-hover:opacity-100">
          <a href="/contact" className="font-ui bg-red-600 px-7 py-3 text-xs font-black uppercase tracking-[0.2em] text-white transition hover:bg-red-700">
            Request Quote
          </a>
          <a href={`/pvc-patches/product/${p.slug}`} className="font-ui border border-white/30 px-7 py-3 text-xs font-black uppercase tracking-[0.2em] text-white/80 transition hover:border-white hover:text-white">
            View Details
          </a>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-head text-2xl font-black uppercase leading-[0.92] tracking-wide text-zinc-950">
          {p.title}
        </h3>
        <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-4">
          <span className="font-ui text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500">
            OEM / Private Label
          </span>
          <a href="/contact" className="font-ui text-[10px] font-black uppercase tracking-[0.18em] text-red-700">
            RFQ -&gt;
          </a>
        </div>
      </div>
    </article>
  );
}

export default function PvcPatchesPage() {
  const { products: PRODUCTS, loading } = usePvcPatchesProducts();

  const [cat, setCat] = useState("All");
  const [colorF, setColorF] = useState("All");
  const [tagF, setTagF] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      return (
        (cat === "All" || p.category === cat) &&
        (colorF === "All" || p.color === colorF) &&
        (tagF === "All" || p.tag === tagF) &&
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [PRODUCTS, cat, colorF, tagF, search]);

  useEffect(() => {
    setPage(1);
  }, [cat, colorF, tagF, search]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const resetAll = () => {
    setCat("All");
    setColorF("All");
    setTagF("All");
    setSearch("");
  };

  const activeFilters =
    [cat, colorF, tagF].filter((value) => value !== "All").length + (search ? 1 : 0);

  return (
    <>
      <Seo
        title="Custom PVC Patches Manufacturer — Velcro, Rubber & Morale Patches | Velroxindustries"
        description="Velroxindustries manufactures custom PVC patches, rubber patches, morale patches and Velcro-backed badges for brands, military, law enforcement and bulk buyers. OEM production, low MOQ, export-ready packing from Sialkot, Pakistan."
        path="/pvc-patches"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "Custom PVC Patches Catalogue",
              url: "https://www.Velroxindustries.com/pvc-patches",
              numberOfItems: PRODUCTS.length,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.Velroxindustries.com/" },
                { "@type": "ListItem", position: 2, name: "PVC Patches", item: "https://www.Velroxindustries.com/pvc-patches" },
              ],
            },
          ],
        }}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800;900&family=Rajdhani:wght@500;600;700&display=swap');

        .font-head { font-family:'Saira Condensed', sans-serif; }
        .font-ui { font-family:'Rajdhani', sans-serif; }

        @media(prefers-reduced-motion:reduce){
          *,*::before,*::after{ animation:none !important; transition:none !important; }
        }
      `}</style>

      <nav className="bg-red-600" aria-label="Breadcrumb">
        <div className="mx-auto flex max-w-[1760px] items-center gap-3 px-5 py-2 sm:px-8 lg:px-12 xl:px-16">
          <a href="/" className="font-ui text-[11px] font-black uppercase tracking-[0.22em] text-white/70 hover:text-white">
            Home
          </a>
          <span className="text-white/40">/</span>
          <span className="font-ui text-[11px] font-black uppercase tracking-[0.22em] text-white">
            PVC Patches
          </span>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-[#0d0d10] text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=2400&q=90"
            alt=""
            aria-hidden="true"
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-center brightness-[0.32]"
          />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(13,13,16,0.96)_0%,rgba(13,13,16,0.85)_45%,rgba(13,13,16,0.5)_75%,rgba(13,13,16,0.2)_100%)]" />
        <div className="absolute left-0 top-0 h-full w-[3px] bg-red-600" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1760px] flex-col px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10 xl:px-16">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <p className="font-ui text-[10px] font-black uppercase tracking-[0.2em] text-white/40 sm:text-[11px] sm:tracking-[0.24em]">
              Velroxindustries — OEM Export
            </p>
            <p className="font-ui hidden text-[11px] font-black uppercase tracking-[0.22em] text-white/30 sm:block">
              Sialkot, Pakistan
            </p>
          </div>

          <div className="grid gap-8 py-8 lg:grid-cols-[1fr_360px] lg:items-end lg:gap-6 lg:py-6">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-9 bg-red-600" />
                <span className="font-ui text-[10px] font-black uppercase tracking-[0.24em] text-red-400 sm:text-[11px] sm:tracking-[0.3em]">
                  PVC Patches Manufacturing
                </span>
              </div>

              <h1
                className="font-head max-w-5xl font-black uppercase leading-[0.94] text-white sm:leading-[0.9]"
                style={{ fontSize: "clamp(28px,4.6vw,58px)" }}
              >
                Custom PVC Patches, Badges & Morale Patches for Your Brand
              </h1>

              <p className="font-ui mt-4 max-w-2xl text-[13px] font-semibold leading-6 text-white/50 sm:text-[14px]">
                Velcro-backed patches, rubber patches, morale patches, glow-in-the-dark and
                reflective designs manufactured with your logo, colors and backing type for
                brands, military, law enforcement and bulk buyers.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#products" className="font-ui inline-flex min-h-[46px] flex-1 items-center justify-center bg-red-600 px-6 text-xs font-black uppercase tracking-[0.16em] text-white transition hover:bg-red-700 sm:flex-none sm:px-7 sm:tracking-[0.18em]">
                  Browse Products -&gt;
                </a>
                <a href="/contact" className="font-ui inline-flex min-h-[46px] flex-1 items-center justify-center border border-white/20 px-6 text-xs font-black uppercase tracking-[0.16em] text-white transition hover:border-white/50 sm:flex-none sm:px-7 sm:tracking-[0.18em]">
                  Request OEM Quote
                </a>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="grid grid-cols-2 gap-[2px]">
                {[
                  ["Velcro", "Hook & loop backing"],
                  ["Rubber", "PVC molded detail"],
                  ["Morale", "Tactical & novelty"],
                  ["Private Label", "Logo & packaging"],
                ].map(([value, label]) => (
                  <div key={value} className="border border-white/10 bg-white/[0.03] p-4">
                    <span className="font-head block text-2xl font-black uppercase leading-none text-red-500">
                      {value}
                    </span>
                    <span className="font-ui mt-1 block text-[10px] font-black uppercase tracking-[0.18em] text-white/40">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="products" className="bg-[#f2f2f0] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto max-w-[1760px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-red-600" />
              <span className="font-ui text-[11px] font-black uppercase tracking-[0.3em] text-red-600">
                PVC Patches Catalogue
              </span>
            </div>

            <div className="font-ui text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500">
              <span className="text-red-600">{filtered.length}</span> products
              {cat !== "All" && <> — <span className="text-red-600">{cat}</span></>}
              {colorF !== "All" && <> — <span className="text-red-600">{colorF}</span></>}
              {tagF !== "All" && <> — <span className="text-red-600">{tagF}</span></>}
            </div>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-3 border border-black/10 bg-white p-4 sm:p-5 lg:grid-cols-[repeat(3,1fr)_1.3fr_auto] lg:items-center lg:gap-4">
            <select
              value={cat}
              onChange={(event) => setCat(event.target.value)}
              className="font-ui col-span-1 border border-zinc-300 bg-zinc-50 px-3 py-3 text-xs font-bold uppercase tracking-[0.08em] text-zinc-800 outline-none transition focus:border-red-600"
              aria-label="Filter by category"
            >
              {CATS.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Categories" : item}
                </option>
              ))}
            </select>

            <select
              value={colorF}
              onChange={(event) => setColorF(event.target.value)}
              className="font-ui col-span-1 border border-zinc-300 bg-zinc-50 px-3 py-3 text-xs font-bold uppercase tracking-[0.08em] text-zinc-800 outline-none transition focus:border-red-600"
              aria-label="Filter by color"
            >
              {COLORS.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Colors" : item}
                </option>
              ))}
            </select>

            <select
              value={tagF}
              onChange={(event) => setTagF(event.target.value)}
              className="font-ui col-span-1 border border-zinc-300 bg-zinc-50 px-3 py-3 text-xs font-bold uppercase tracking-[0.08em] text-zinc-800 outline-none transition focus:border-red-600"
              aria-label="Filter by type"
            >
              {TAGS.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Types" : item}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="font-ui col-span-2 border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm font-bold text-zinc-950 outline-none transition focus:border-red-600 focus:bg-white lg:col-span-1"
              aria-label="Search products"
            />

            {activeFilters > 0 && (
              <button
                type="button"
                className="font-ui col-span-2 border border-red-600 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-red-600 transition hover:bg-red-600 hover:text-white lg:col-span-1 lg:border-0 lg:py-0 lg:text-left lg:hover:bg-transparent lg:hover:text-red-700"
                onClick={resetAll}
              >
                Clear ({activeFilters})
              </button>
            )}
          </div>

          <div ref={gridRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {loading ? (
              <div className="col-span-full py-20 text-center">
                <p className="font-ui text-xs font-black uppercase tracking-[0.18em] text-zinc-400">
                  Loading products...
                </p>
              </div>
            ) : visible.length > 0 ? (
              visible.map((product) => <Card key={product.id} p={product} />)
            ) : (
              <div className="col-span-full py-20 text-center">
                <p className="font-head text-4xl font-black uppercase text-zinc-500">No products found</p>
                <p className="font-ui mt-2 text-xs font-black uppercase tracking-[0.18em] text-zinc-400">
                  Try adjusting your filters or search term
                </p>
                <button type="button" className="font-ui mt-6 border border-red-600 bg-red-600 px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-white" onClick={resetAll}>
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                <button
                  key={number}
                  type="button"
                  className={`font-ui h-10 w-10 border text-xs font-black transition ${
                    page === number
                      ? "border-red-600 bg-red-600 text-white"
                      : "border-zinc-300 text-zinc-600 hover:border-red-600 hover:text-red-600"
                  }`}
                  onClick={() => {
                    setPage(number);
                    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  aria-current={page === number ? "page" : undefined}
                >
                  {number}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#0d0d10] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto grid max-w-[1760px] gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-9 bg-red-600" />
              <span className="font-ui text-[11px] font-black uppercase tracking-[0.3em] text-red-400">
                Custom Patch Orders
              </span>
            </div>

            <h2 className="font-head font-black uppercase leading-[0.9] text-white" style={{ fontSize: "clamp(32px,4vw,52px)" }}>
              How Custom Orders Work
            </h2>

            <p className="font-ui mt-5 max-w-lg text-[15px] font-semibold leading-7 text-white/50">
              Send your logo or artwork, preferred size, colors and backing type
              (Velcro, iron-on, sew-on, or adhesive). We prepare digital proofs,
              sampling, bulk production and export packing.
            </p>

            <a href="/contact" className="font-ui mt-7 inline-flex min-h-[50px] items-center bg-red-600 px-8 text-xs font-black uppercase tracking-[0.2em] text-white transition hover:bg-red-700">
              Start Your Patch Order -&gt;
            </a>
          </div>

          <div className="grid grid-cols-1 gap-[2px] sm:grid-cols-2">
            {[
              ["01", "Send logo, artwork or reference design"],
              ["02", "Confirm size, colors and backing type"],
              ["03", "Approve digital proof and sample"],
              ["04", "Start bulk production and export"],
            ].map(([num, text]) => (
              <div key={num} className="flex gap-4 border border-white/10 bg-white/[0.02] p-5">
                <span className="font-head text-3xl font-black leading-none text-red-500">{num}</span>
                <span className="font-ui pt-1 text-xs font-black uppercase leading-6 tracking-[0.14em] text-white/60">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}