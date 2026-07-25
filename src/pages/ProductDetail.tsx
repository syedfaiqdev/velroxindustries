import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../lib/Supabaseclient";
import Seo from "../components/Seo";

type Product = {
  id: number;
  slug: string;
  sku: string;
  title: string;
  category: string;
  color: string;
  tag: string;
  image: string;
  gallery: string[];
  short_description: string;
  moq: string;
  lead_time: string;
  materials: string[];
  features: string[];
};

// Maps the URL's category segment to its Supabase table.
// Add an entry here whenever you add a new category page.
const CATEGORY_TABLE: Record<string, string> = {
  gloves: "gloves_products",
  jackets: "jackets_products",
  sportswear: "sportswear_products",
  "pvc-patches": "pvc_patches_products",
  "motorcycle-gear": "motorcycle_products",
};

type ProductDetailProps = {
  category: keyof typeof CATEGORY_TABLE | string;
};

export default function ProductDetail({ category }: ProductDetailProps) {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    let active = true;
    const table = CATEGORY_TABLE[category];

    if (!table || !slug) {
      setLoading(false);
      return;
    }

    setLoading(true);
    (async () => {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (active) {
        if (error) console.error(`${table} fetch error:`, error);
        setProduct(data ?? null);
        setActiveImage(data?.image ?? "");
        setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [category, slug]);

  if (loading) {
    return (
      <main className="bg-white px-5 py-24 text-center text-black sm:px-8 lg:px-12" aria-busy="true">
        <p className="sr-only">Loading product…</p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="bg-white px-5 py-24 text-center text-black sm:px-8 lg:px-12">
        <Seo
          title="Product Not Found | Velroxindustries"
          description="The product you opened does not exist or the link is wrong."
          path={`/${category}/product/${slug ?? ""}`}
          noindex
        />
        <h1 className="text-4xl font-black uppercase">Product not found</h1>
        <p className="mt-4 text-zinc-600">The product you opened does not exist or the link is wrong.</p>
        <Link
          to={`/${category}`}
          className="mt-8 inline-flex bg-red-700 px-8 py-4 text-sm font-black uppercase tracking-wide text-white hover:bg-black"
        >
          Back to {category}
        </Link>
      </main>
    );
  }

  const gallery = [product.image, ...(product.gallery ?? [])].filter(
    (img, index, arr) => img && arr.indexOf(img) === index
  );
  const imageToShow = activeImage || product.image;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.title,
        sku: product.sku,
        image: gallery,
        description: product.short_description,
        category: product.category,
        brand: { "@type": "Brand", name: "Velroxindustries" },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "USD",
          url: `https://www.Velroxindustries.com/${category}/product/${product.slug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.Velroxindustries.com/" },
          {
            "@type": "ListItem",
            position: 2,
            name: category,
            item: `https://www.Velroxindustries.com/${category}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.title,
            item: `https://www.Velroxindustries.com/${category}/product/${product.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-white text-black">
      <Seo
        title={`${product.title} (${product.sku}) — OEM ${product.category} | Velroxindustries`}
        description={product.short_description || `${product.title} — private-label ${product.category} manufacturing, MOQ ${product.moq}.`}
        path={`/${category}/product/${product.slug}`}
        image={product.image}
        type="product"
        jsonLd={productJsonLd}
      />

      <section className="bg-zinc-950 px-5 py-8 text-white sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.18em] text-zinc-400">
          <Link to="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link to={`/${category}`} className="hover:text-white capitalize">{category}</Link>
          <span>/</span>
          <span className="text-red-400">{product.title}</span>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[1.08fr_0.92fr] xl:gap-14">
          <div>
            <div className="overflow-hidden bg-zinc-100">
              <img src={imageToShow} alt={product.title} className="h-[420px] w-full object-cover sm:h-[560px]" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {gallery.map((image) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(image)}
                  className={`h-28 overflow-hidden border transition ${
                    imageToShow === image ? "border-red-700" : "border-black/10 hover:border-red-700"
                  }`}
                >
                  <img src={image} alt={product.title} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-black/10 bg-white p-6 shadow-xl shadow-black/5 sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-red-700">{product.sku}</p>
              <h1 className="mt-3 text-4xl font-black uppercase leading-none md:text-5xl">{product.title}</h1>

              <div className="mt-5 flex flex-wrap gap-2">
                {[product.category, product.color, product.tag, "OEM / Private Label"].map((item) => (
                  <span key={item} className="border border-black/10 bg-zinc-50 px-3 py-2 text-xs font-black uppercase tracking-wide text-zinc-600">
                    {item}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-base leading-8 text-zinc-600">{product.short_description}</p>

              <div className="mt-7 grid gap-4 border-y border-black/10 py-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">MOQ</p>
                  <p className="mt-2 text-sm font-bold leading-6 text-black">{product.moq}</p>
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Lead Time</p>
                  <p className="mt-2 text-sm font-bold leading-6 text-black">{product.lead_time}</p>
                </div>
              </div>

              <a href="#product-inquiry" className="mt-7 flex min-h-14 items-center justify-center bg-red-700 px-8 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-black">
                Request This Product
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-zinc-100 px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-3">
          <div className="border border-black/10 bg-white p-6">
            <h2 className="text-2xl font-black uppercase">Materials</h2>
            <ul className="mt-5 grid gap-3">
              {(product.materials ?? []).map((item) => (
                <li key={item} className="flex gap-3 text-sm font-bold leading-6 text-zinc-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-red-700" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-black/10 bg-white p-6">
            <h2 className="text-2xl font-black uppercase">Product Features</h2>
            <ul className="mt-5 grid gap-3">
              {(product.features ?? []).map((item) => (
                <li key={item} className="flex gap-3 text-sm font-bold leading-6 text-zinc-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-red-700" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-black/10 bg-zinc-950 p-6 text-white">
            <h2 className="text-2xl font-black uppercase">Customization</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-300">
              Send your logo, label artwork, color direction, material reference, size range, packaging style and target quantity. This product can be adjusted for your brand.
            </p>
          </div>
        </div>
      </section>

      <section id="product-inquiry" className="bg-zinc-950 px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-red-400">Product Inquiry</p>
            <h2 className="mt-3 text-4xl font-black uppercase leading-tight md:text-5xl">Request quote for this product</h2>
            <p className="mt-5 text-base leading-8 text-zinc-400">
              This form includes the product SKU automatically, so you know exactly which product the buyer wants.
            </p>
            <div className="mt-6 border border-white/10 bg-white/[0.06] p-5">
              <p className="text-sm font-black uppercase tracking-wide text-white">{product.title}</p>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.18em] text-red-400">{product.sku}</p>
            </div>
          </div>

          <form className="grid gap-4 bg-white p-5 text-black sm:p-7 md:grid-cols-2">
            <input type="hidden" name="productSku" value={product.sku} />
            <input type="hidden" name="productTitle" value={product.title} />

            <input name="name" placeholder="Your Name" className="min-h-12 border border-black/10 px-4 text-sm font-bold outline-none focus:border-red-700" />
            <input name="company" placeholder="Company Name" className="min-h-12 border border-black/10 px-4 text-sm font-bold outline-none focus:border-red-700" />
            <input name="email" type="email" placeholder="Email Address" className="min-h-12 border border-black/10 px-4 text-sm font-bold outline-none focus:border-red-700" />
            <input name="whatsapp" placeholder="WhatsApp Number" className="min-h-12 border border-black/10 px-4 text-sm font-bold outline-none focus:border-red-700" />
            <input name="budget" placeholder="Budget" className="min-h-12 border border-black/10 px-4 text-sm font-bold outline-none focus:border-red-700" />
            <input name="quantity" placeholder="How many pieces?" className="min-h-12 border border-black/10 px-4 text-sm font-bold outline-none focus:border-red-700" />
            <textarea name="message" rows={5} placeholder="Comments, logo details, material, size range, target country..." className="border border-black/10 px-4 py-3 text-sm font-bold outline-none focus:border-red-700 md:col-span-2" />

            <button type="submit" className="min-h-14 bg-red-700 px-8 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-black md:col-span-2">
              Send Product Inquiry
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}