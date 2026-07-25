import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.velroxgear.com"; // ⚠️ set to your real production domain
const DEFAULT_IMAGE = `${SITE_URL}/og-default.jpg`; // put a real 1200x630 image at this path

type SeoProps = {
  title: string;
  description: string;
  path: string; // e.g. "/gloves" or "/product/mx-race-glove-01"
  image?: string;
  type?: "website" | "product" | "article";
  jsonLd?: Record<string, unknown>;
  noindex?: boolean;
};

/**
 * Drop this at the top of every page component (Home, About, Gloves,
 * Jackets, Sportswear, ProductDetail, etc.) with page-specific copy.
 * Each page gets its own title/description/canonical instead of the
 * whole site sharing one <title>.
 */
export default function Seo({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = "website",
  jsonLd,
  noindex = false,
}: SeoProps) {
  const url = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />

      <meta property="og:type" content={type === "product" ? "product" : "website"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}