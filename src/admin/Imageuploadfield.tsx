import { useRef, useState } from "react";
import { supabase } from "../lib/Supabaseclient";

const BUCKET = "product-images";

function slugifyFilename(name: string) {
  const dot = name.lastIndexOf(".");
  const ext = dot !== -1 ? name.slice(dot) : "";
  const base = dot !== -1 ? name.slice(0, dot) : name;
  const cleanBase = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${Date.now()}-${cleanBase}${ext}`;
}

export default function ImageUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  async function handleFile(file: File) {
    setError("");
    setUploading(true);

    const path = slugifyFilename(file.name);
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { cacheControl: "3600", upsert: false });

    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    onChange(data.publicUrl);
    setUploading(false);
  }

  return (
    <div>
      <span className="mb-1 block text-xs uppercase tracking-wide text-zinc-400">{label}</span>

      <div className="flex items-center gap-3">
        {value ? (
          <img src={value} alt="" className="h-16 w-16 rounded border border-white/10 object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded border border-dashed border-white/20 text-[10px] text-zinc-500">
            No image
          </div>
        )}

        <div className="flex-1">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="rounded border border-white/15 px-3 py-2 text-xs uppercase tracking-wide text-zinc-300 transition hover:border-red-600 hover:text-white disabled:opacity-50"
          >
            {uploading ? "Uploading..." : value ? "Replace Image" : "Upload Image"}
          </button>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="or paste an image URL"
            className="mt-2 w-full rounded border border-white/10 bg-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-red-600"
          />
        </div>
      </div>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}