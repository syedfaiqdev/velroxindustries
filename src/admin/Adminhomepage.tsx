import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/Supabaseclient";
import AdminAuthGate from "./Adminauthgate";
import ImageUploadField from "./Imageuploadfield";

/* ============================================================
   TYPES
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

type Tab = "hero" | "divisions" | "products";

/* ============================================================
   SHARED UI BITS
   ============================================================ */

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-wide text-zinc-400">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full rounded border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-red-600"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-red-600"
        />
      )}
    </label>
  );
}

function ListField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-wide text-zinc-400">
        {label} <span className="text-zinc-500">(comma separated)</span>
      </span>
      <input
        value={value.join(", ")}
        onChange={(e) =>
          onChange(
            e.target.value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          )
        }
        className="w-full rounded border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-red-600"
      />
    </label>
  );
}

function SaveBar({ onCancel, saving }: { onCancel: () => void; saving: boolean }) {
  return (
    <div className="mt-4 flex gap-3">
      <button
        type="submit"
        disabled={saving}
        className="rounded bg-red-700 px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-red-600 disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save"}
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="rounded border border-white/15 px-5 py-2 text-sm text-zinc-300 transition hover:border-white/30"
      >
        Cancel
      </button>
    </div>
  );
}

/* ============================================================
   HERO SLIDES TAB
   ============================================================ */

function HeroSlidesTab() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<Partial<HeroSlide>>({});
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("hero_slides").select("*").order("id");
    if (error) console.error(error);
    setSlides(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setForm({
      image: "",
      eyebrow: "",
      index: String(slides.length + 1).padStart(2, "0"),
      title: "",
      description: "",
      products: [],
      primary_label: "",
      primary_link: "",
    });
    setEditingId("new");
  }

  function startEdit(slide: HeroSlide) {
    setForm(slide);
    setEditingId(slide.id);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    if (editingId === "new") {
      const { error } = await supabase.from("hero_slides").insert([form]);
      if (error) alert(error.message);
    } else {
      const { id, ...rest } = form;
      const { error } = await supabase.from("hero_slides").update(rest).eq("id", editingId);
      if (error) alert(error.message);
    }
    setSaving(false);
    setEditingId(null);
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this hero slide?")) return;
    const { error } = await supabase.from("hero_slides").delete().eq("id", id);
    if (error) alert(error.message);
    load();
  }

  if (loading) return <p className="text-zinc-400">Loading...</p>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Hero Slides</h2>
        {editingId === null && (
          <button
            onClick={startNew}
            className="rounded bg-red-700 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white hover:bg-red-600"
          >
            + Add Slide
          </button>
        )}
      </div>

      {editingId !== null ? (
        <form onSubmit={handleSubmit} className="max-w-xl space-y-4 border border-white/10 bg-white/[.03] p-6">
          <ImageUploadField label="Image" value={form.image ?? ""} onChange={(v) => setForm({ ...form, image: v })} />
          <Field label="Eyebrow" value={form.eyebrow ?? ""} onChange={(v) => setForm({ ...form, eyebrow: v })} />
          <Field label="Index (e.g. 01)" value={form.index ?? ""} onChange={(v) => setForm({ ...form, index: v })} />
          <Field
            label="Title (use line breaks for multi-line)"
            value={form.title ?? ""}
            onChange={(v) => setForm({ ...form, title: v })}
            textarea
          />
          <Field
            label="Description"
            value={form.description ?? ""}
            onChange={(v) => setForm({ ...form, description: v })}
            textarea
          />
          <ListField
            label="Products"
            value={form.products ?? []}
            onChange={(v) => setForm({ ...form, products: v })}
          />
          <Field
            label="Primary Button Label"
            value={form.primary_label ?? ""}
            onChange={(v) => setForm({ ...form, primary_label: v })}
          />
          <Field
            label="Primary Button Link"
            value={form.primary_link ?? ""}
            onChange={(v) => setForm({ ...form, primary_link: v })}
          />
          <SaveBar saving={saving} onCancel={() => setEditingId(null)} />
        </form>
      ) : (
        <div className="space-y-3">
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="flex items-center justify-between border border-white/10 bg-white/[.03] p-4"
            >
              <div className="flex items-center gap-4">
                <img src={slide.image} alt="" className="h-14 w-20 rounded object-cover" />
                <div>
                  <p className="font-semibold text-white">{slide.eyebrow}</p>
                  <p className="text-xs text-zinc-400">{slide.primary_link}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(slide)}
                  className="rounded border border-white/15 px-3 py-1.5 text-sm text-zinc-300 hover:border-red-600 hover:text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(slide.id)}
                  className="rounded border border-red-900/50 px-3 py-1.5 text-sm text-red-400 hover:bg-red-900/20"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {!slides.length && <p className="text-zinc-500">No hero slides yet.</p>}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   DIVISIONS TAB
   ============================================================ */

function DivisionsTab() {
  const [divisions, setDivisions] = useState<Division[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<Partial<Division>>({});
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("divisions").select("*").order("number");
    if (error) console.error(error);
    setDivisions(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setForm({
      number: String(divisions.length + 1).padStart(2, "0"),
      title: "",
      href: "",
      image: "",
      description: "",
      items: [],
    });
    setEditingId("new");
  }

  function startEdit(division: Division) {
    setForm(division);
    setEditingId(division.id);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    if (editingId === "new") {
      const { error } = await supabase.from("divisions").insert([form]);
      if (error) alert(error.message);
    } else {
      const { id, ...rest } = form;
      const { error } = await supabase.from("divisions").update(rest).eq("id", editingId);
      if (error) alert(error.message);
    }
    setSaving(false);
    setEditingId(null);
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this division?")) return;
    const { error } = await supabase.from("divisions").delete().eq("id", id);
    if (error) alert(error.message);
    load();
  }

  if (loading) return <p className="text-zinc-400">Loading...</p>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Product Divisions</h2>
        {editingId === null && (
          <button
            onClick={startNew}
            className="rounded bg-red-700 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white hover:bg-red-600"
          >
            + Add Division
          </button>
        )}
      </div>

      {editingId !== null ? (
        <form onSubmit={handleSubmit} className="max-w-xl space-y-4 border border-white/10 bg-white/[.03] p-6">
          <Field label="Number (e.g. 01)" value={form.number ?? ""} onChange={(v) => setForm({ ...form, number: v })} />
          <Field label="Title" value={form.title ?? ""} onChange={(v) => setForm({ ...form, title: v })} />
          <Field label="Link (href)" value={form.href ?? ""} onChange={(v) => setForm({ ...form, href: v })} />
          <ImageUploadField label="Image" value={form.image ?? ""} onChange={(v) => setForm({ ...form, image: v })} />
          <Field
            label="Description"
            value={form.description ?? ""}
            onChange={(v) => setForm({ ...form, description: v })}
            textarea
          />
          <ListField label="Items" value={form.items ?? []} onChange={(v) => setForm({ ...form, items: v })} />
          <SaveBar saving={saving} onCancel={() => setEditingId(null)} />
        </form>
      ) : (
        <div className="space-y-3">
          {divisions.map((division) => (
            <div
              key={division.id}
              className="flex items-center justify-between border border-white/10 bg-white/[.03] p-4"
            >
              <div className="flex items-center gap-4">
                <img src={division.image} alt="" className="h-14 w-20 rounded object-cover" />
                <div>
                  <p className="font-semibold text-white">{division.title}</p>
                  <p className="text-xs text-zinc-400">{division.href}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(division)}
                  className="rounded border border-white/15 px-3 py-1.5 text-sm text-zinc-300 hover:border-red-600 hover:text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(division.id)}
                  className="rounded border border-red-900/50 px-3 py-1.5 text-sm text-red-400 hover:bg-red-900/20"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {!divisions.length && <p className="text-zinc-500">No divisions yet.</p>}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   PRODUCTS TAB (motorcycle_products — shown on homepage as
   "Featured Products")
   ============================================================ */

function ProductsTab() {
  const [products, setProducts] = useState<MotorcycleProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<Partial<MotorcycleProduct>>({});
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("motorcycle_products").select("*").order("id");
    if (error) console.error(error);
    setProducts(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setForm({
      sku: "",
      slug: "",
      image: "",
      title: "",
      tag: "",
      category: "",
      color: "",
      short_description: "",
    });
    setEditingId("new");
  }

  function startEdit(product: MotorcycleProduct) {
    setForm(product);
    setEditingId(product.id);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    if (editingId === "new") {
      const { error } = await supabase.from("motorcycle_products").insert([form]);
      if (error) alert(error.message);
    } else {
      const { id, ...rest } = form;
      const { error } = await supabase.from("motorcycle_products").update(rest).eq("id", editingId);
      if (error) alert(error.message);
    }
    setSaving(false);
    setEditingId(null);
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("motorcycle_products").delete().eq("id", id);
    if (error) alert(error.message);
    load();
  }

  if (loading) return <p className="text-zinc-400">Loading...</p>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Featured Products</h2>
        {editingId === null && (
          <button
            onClick={startNew}
            className="rounded bg-red-700 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white hover:bg-red-600"
          >
            + Add Product
          </button>
        )}
      </div>

      {editingId !== null ? (
        <form onSubmit={handleSubmit} className="max-w-xl space-y-4 border border-white/10 bg-white/[.03] p-6">
          <Field label="SKU" value={form.sku ?? ""} onChange={(v) => setForm({ ...form, sku: v })} />
          <Field
            label="Slug (used in URL)"
            value={form.slug ?? ""}
            onChange={(v) => setForm({ ...form, slug: v })}
          />
          <ImageUploadField label="Image" value={form.image ?? ""} onChange={(v) => setForm({ ...form, image: v })} />
          <Field label="Title" value={form.title ?? ""} onChange={(v) => setForm({ ...form, title: v })} />
          <Field label="Tag" value={form.tag ?? ""} onChange={(v) => setForm({ ...form, tag: v })} />
          <Field
            label="Category (e.g. Jackets, Gloves, Suits, Pants)"
            value={form.category ?? ""}
            onChange={(v) => setForm({ ...form, category: v })}
          />
          <Field label="Color" value={form.color ?? ""} onChange={(v) => setForm({ ...form, color: v })} />
          <Field
            label="Short Description"
            value={form.short_description ?? ""}
            onChange={(v) => setForm({ ...form, short_description: v })}
            textarea
          />
          <SaveBar saving={saving} onCancel={() => setEditingId(null)} />
        </form>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between border border-white/10 bg-white/[.03] p-4"
            >
              <div className="flex items-center gap-4">
                <img src={product.image} alt="" className="h-14 w-14 rounded object-cover" />
                <div>
                  <p className="font-semibold text-white">{product.title}</p>
                  <p className="text-xs text-zinc-400">
                    {product.sku} · {product.category}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(product)}
                  className="rounded border border-white/15 px-3 py-1.5 text-sm text-zinc-300 hover:border-red-600 hover:text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="rounded border border-red-900/50 px-3 py-1.5 text-sm text-red-400 hover:bg-red-900/20"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {!products.length && <p className="text-zinc-500">No products yet.</p>}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   PAGE ASSEMBLY
   ============================================================ */

function HomepageAdminContent() {
  const [tab, setTab] = useState<Tab>("hero");

  const tabs: { id: Tab; label: string }[] = [
    { id: "hero", label: "Hero Slides" },
    { id: "divisions", label: "Divisions" },
    { id: "products", label: "Featured Products" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <Link to="/adminpages/dashboard" className="text-sm text-zinc-400 hover:text-white">
            ← Back to Dashboard
          </Link>
          <h1 className="mt-3 text-3xl font-bold">Homepage Content</h1>
        </div>

        <div className="mb-8 flex gap-2 border-b border-white/10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`border-b-2 px-4 py-3 text-sm font-semibold uppercase tracking-wide transition ${
                tab === t.id
                  ? "border-red-600 text-white"
                  : "border-transparent text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "hero" && <HeroSlidesTab />}
        {tab === "divisions" && <DivisionsTab />}
        {tab === "products" && <ProductsTab />}
      </div>
    </div>
  );
}

export default function AdminHomepage() {
  return (
    <AdminAuthGate>
      <HomepageAdminContent />
    </AdminAuthGate>
  );
}