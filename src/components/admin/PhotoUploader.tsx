"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  onUploaded: () => void;
};

export function PhotoUploader({ onUploaded }: Props) {
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!file) {
      setStatus("Choose an image first.");
      return;
    }

    setBusy(true);
    setStatus("Uploading…");

    const supabase = createClient();
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("gallery")
      .upload(path, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      setBusy(false);
      setStatus(uploadError.message);
      return;
    }

    // Read natural dimensions in the browser
    const dims = await readImageSize(file);

    const { data: existing } = await supabase
      .from("photos")
      .select("sort_order")
      .order("sort_order", { ascending: false })
      .limit(1);

    const nextOrder =
      existing && existing.length > 0 ? existing[0].sort_order + 1 : 0;

    const { error: insertError } = await supabase.from("photos").insert({
      storage_path: path,
      caption: caption.trim(),
      sort_order: nextOrder,
      width: dims?.width ?? null,
      height: dims?.height ?? null,
    });

    setBusy(false);

    if (insertError) {
      await supabase.storage.from("gallery").remove([path]);
      setStatus(insertError.message);
      return;
    }

    setCaption("");
    setFile(null);
    setStatus("Hung on the wall.");
    onUploaded();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 border border-museum-bone/10 bg-museum-charcoal/50 p-6"
    >
      <h3 className="font-display text-2xl text-museum-bone">Hang a new piece</h3>
      <div>
        <label className="mb-2 block font-sans text-[11px] tracking-[0.2em] uppercase text-museum-mist">
          Image
        </label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="w-full font-sans text-sm text-museum-mist file:mr-4 file:border file:border-museum-bone/20 file:bg-museum-slate file:px-3 file:py-2 file:text-xs file:tracking-wider file:uppercase file:text-museum-bone"
        />
      </div>
      <div>
        <label
          htmlFor="caption"
          className="mb-2 block font-sans text-[11px] tracking-[0.2em] uppercase text-museum-mist"
        >
          Caption
        </label>
        <input
          id="caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Optional title or note"
          className="w-full border border-museum-bone/15 bg-museum-void px-4 py-3 font-sans text-sm text-museum-bone outline-none transition focus:border-museum-brass/50"
        />
      </div>
      {status ? (
        <p className="font-sans text-sm text-museum-mist">{status}</p>
      ) : null}
      <button
        type="submit"
        disabled={busy}
        className="border border-museum-brass/40 bg-museum-brass/10 px-6 py-3 font-sans text-[11px] tracking-[0.28em] uppercase text-museum-bone transition hover:bg-museum-brass/20 disabled:opacity-50"
      >
        {busy ? "Uploading…" : "Upload"}
      </button>
    </form>
  );
}

function readImageSize(file: File): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
}
