import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/Supabaseclient";
import AdminAuthGate from "./Adminauthgate";
import ImageUploadField from "./Imageuploadfield";

type JacketsProduct = {
  id: number;
  title: string;
  category: string;
  color: string;
  tag: string;
  image: string;
  slug: string;
  sku: string;
  short_description: string;
  moq: string;
  lead_time: string;
  materials: string[];
  features: string[];
  gallery: string[];
};

const CATEGORY_OPTIONS = [
  "Motorcycle Jackets",
  "Leather Jackets",
  "Varsity Jackets",
  "Bomber Jackets",
  "Puffer Jackets",
  "Windbreaker Jackets",
  "Softshell Jackets",
  "Fleece Jackets",
  "Denim Jackets",
  "Rain Jackets",
  "Safety Jackets",
  "Coach Jackets",
  "Field Jackets",
  "Parka Jackets",
];

const COLOR_OPTIONS = ["Black", "Red", "Blue", "White", "Grey", "Brown", "Yellow", "Green", "Orange"];
const TAG_OPTIONS = ["Best Seller", "OEM Ready", "Custom Label"];

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-wide text-zinc-400">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-red-600"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-wide text-zinc-400">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full rounded border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-red-600"
      />
    </label>
  );
}

function ListField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  hint?: string;
}) {
  const textValue = (value ?? []).join(", ");

  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-wide text-zinc-400">{label}</span>
      {hint && <span className="mb-1 block text-[11px] text-zinc-500">{hint}</span>}
      <textarea
        value={textValue}
        onChange={(e) =>
          onChange(
            e.target.value
              .split(",")
              .map((item) => item.trim())
              .filter((item) => item.length > 0)
          )
        }
        rows={3}
        placeholder="Item one, Item two, Item three"
        className="w-full rounded border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-red-600"
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-wide text-zinc-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-red-600"
      >
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

function JacketsAdminContent() {
  const [products, setProducts] = useState<JacketsProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<Partial<JacketsProduct>>({});
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("jackets_products").select("*").order("id");
    if (error) console.error(error);
    setProducts(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setForm({
      title: "",
      category: CATEGORY_OPTIONS[0],
      color: COLOR_OPTIONS[0],
      tag: TAG_OPTIONS[0],
      image: "",
      slug: "",
      sku: "",
      short_description: "",
      moq: "",
      lead_time: "",
      materials: [],
      features: [],
      gallery: [],
    });
    setSlugTouched(false);
    setEditingId("new");
  }

  function startEdit(product: JacketsProduct) {
    setForm(product);
    setSlugTouched(true); // don't auto-overwrite an existing slug while editing
    setEditingId(product.id);
  }

  function handleTitleChange(value: string) {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: slugTouched ? prev.slug : slugify(value),
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!form.slug || !form.slug.trim()) {
      alert("Slug is required (used in the product URL). Please fill it in.");
      return;
    }

    setSaving(true);
    if (editingId === "new") {
      const { error } = await supabase.from("jackets_products").insert([form]);
      if (error) alert(error.message);
    } else {
      const { id, ...rest } = form;
      const { error } = await supabase.from("jackets_products").update(rest).eq("id", editingId);
      if (error) alert(error.message);
    }
    setSaving(false);
    setEditingId(null);
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("jackets_products").delete().eq("id", id);
    if (error) alert(error.message);
    load();
  }

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <Link to="/adminpages/dashboard" className="text-sm text-zinc-400 hover:text-white">
            ← Back to Dashboard
          </Link>
          <h1 className="mt-3 text-3xl font-bold">Jackets Listing</h1>
        </div>

        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white">Products ({products.length})</h2>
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
            <ImageUploadField label="Image" value={form.image ?? ""} onChange={(v) => setForm({ ...form, image: v })} />

            <Field label="Title" value={form.title ?? ""} onChange={handleTitleChange} />

            <Field
              label="Slug (used in URL, e.g. /gloves/product/your-slug)"
              value={form.slug ?? ""}
              onChange={(v) => {
                setSlugTouched(true);
                setForm({ ...form, slug: slugify(v) });
              }}
            />

            <Field label="SKU" value={form.sku ?? ""} onChange={(v) => setForm({ ...form, sku: v })} />

            <SelectField
              label="Category"
              value={form.category ?? ""}
              options={CATEGORY_OPTIONS}
              onChange={(v) => setForm({ ...form, category: v })}
            />
            <SelectField
              label="Color"
              value={form.color ?? ""}
              options={COLOR_OPTIONS}
              onChange={(v) => setForm({ ...form, color: v })}
            />
            <SelectField
              label="Tag"
              value={form.tag ?? ""}
              options={TAG_OPTIONS}
              onChange={(v) => setForm({ ...form, tag: v })}
            />

            <TextAreaField
              label="Short Description"
              value={form.short_description ?? ""}
              onChange={(v) => setForm({ ...form, short_description: v })}
            />

            <Field label="MOQ (e.g. 500 pairs)" value={form.moq ?? ""} onChange={(v) => setForm({ ...form, moq: v })} />
            <Field label="Lead Time (e.g. 15-20 days)" value={form.lead_time ?? ""} onChange={(v) => setForm({ ...form, lead_time: v })} />

            <ListField
              label="Materials"
              value={form.materials ?? []}
              onChange={(v) => setForm({ ...form, materials: v })}
              hint="Comma-separated, e.g. Genuine Leather, Reinforced Palm, Foam Padding"
            />

            <ListField
              label="Features"
              value={form.features ?? []}
              onChange={(v) => setForm({ ...form, features: v })}
              hint="Comma-separated, e.g. Breathable Lining, Adjustable Wrist Strap"
            />

            <ListField
              label="Gallery Images (URLs)"
              value={form.gallery ?? []}
              onChange={(v) => setForm({ ...form, gallery: v })}
              hint="Comma-separated image URLs, shown as thumbnails on the product page"
            />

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
                onClick={() => setEditingId(null)}
                className="rounded border border-white/15 px-5 py-2 text-sm text-zinc-300 transition hover:border-white/30"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mb-5 w-full max-w-sm rounded border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-red-600"
            />

            {loading ? (
              <p className="text-zinc-400">Loading...</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {filtered.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between border border-white/10 bg-white/[.03] p-4"
                  >
                    <div className="flex items-center gap-4">
                      <img src={product.image} alt="" className="h-14 w-14 rounded object-cover" />
                      <div>
                        <p className="font-semibold text-white">{product.title}</p>
                        <p className="text-xs text-zinc-400">
                          {product.category} · {product.color} · {product.tag}
                        </p>
                        {!product.slug && (
                          <p className="mt-1 text-[11px] font-semibold text-amber-400">Missing slug — detail page won't work</p>
                        )}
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
                {!filtered.length && <p className="text-zinc-500">No products found.</p>}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function AdminJackets() {
  return (
    <AdminAuthGate>
      <JacketsAdminContent />
    </AdminAuthGate>
  );
}