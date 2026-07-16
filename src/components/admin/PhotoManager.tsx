"use client";

import Image from "next/image";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Photo } from "@/lib/types";

type Props = {
  photos: Photo[];
  onChange: () => void;
};

export function PhotoManager({ photos, onChange }: Props) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function remove(photo: Photo) {
    if (!confirm(`Remove “${photo.caption || "untitled"}” from the exhibit?`)) {
      return;
    }

    setBusyId(photo.id);
    setError(null);
    const supabase = createClient();

    const { error: dbError } = await supabase
      .from("photos")
      .delete()
      .eq("id", photo.id);

    if (dbError) {
      setBusyId(null);
      setError(dbError.message);
      return;
    }

    const { error: storageError } = await supabase.storage
      .from("gallery")
      .remove([photo.storage_path]);

    setBusyId(null);

    if (storageError) {
      setError(`Removed from gallery, but storage cleanup failed: ${storageError.message}`);
    }

    onChange();
  }

  async function move(photo: Photo, direction: -1 | 1) {
    const index = photos.findIndex((p) => p.id === photo.id);
    const swapWith = photos[index + direction];
    if (!swapWith) return;

    setBusyId(photo.id);
    setError(null);
    const supabase = createClient();

    const a = photo.sort_order;
    const b = swapWith.sort_order;

    // Temporary unique order to avoid unique constraint collisions if any
    const { error: e1 } = await supabase
      .from("photos")
      .update({ sort_order: b })
      .eq("id", photo.id);
    const { error: e2 } = await supabase
      .from("photos")
      .update({ sort_order: a })
      .eq("id", swapWith.id);

    setBusyId(null);

    if (e1 || e2) {
      setError(e1?.message || e2?.message || "Reorder failed");
      return;
    }

    onChange();
  }

  async function saveCaption(photo: Photo, caption: string) {
    setBusyId(photo.id);
    setError(null);
    const supabase = createClient();
    const { error: updateError } = await supabase
      .from("photos")
      .update({ caption })
      .eq("id", photo.id);
    setBusyId(null);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    onChange();
  }

  if (photos.length === 0) {
    return (
      <p className="font-sans text-sm text-museum-mist">
        No photographs on the wall yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-display text-2xl text-museum-bone">Collection</h3>
      {error ? (
        <p className="font-sans text-sm text-red-300/90" role="alert">
          {error}
        </p>
      ) : null}
      <ul className="space-y-3">
        {photos.map((photo, index) => (
          <li
            key={photo.id}
            className="flex flex-col gap-4 border border-museum-bone/10 bg-museum-charcoal/40 p-3 sm:flex-row sm:items-center"
          >
            <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-museum-void sm:h-24 sm:w-20">
              <Image
                src={photo.public_url}
                alt={photo.caption || "Photograph"}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <input
                defaultValue={photo.caption}
                onBlur={(e) => {
                  const next = e.target.value.trim();
                  if (next !== photo.caption) {
                    void saveCaption(photo, next);
                  }
                }}
                placeholder="Caption"
                className="w-full border border-museum-bone/10 bg-museum-void px-3 py-2 font-sans text-sm text-museum-bone outline-none focus:border-museum-brass/40"
              />
              <p className="font-sans text-[10px] tracking-wider text-museum-mist/60">
                Order {photo.sort_order} · {photo.storage_path}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:flex-col">
              <button
                type="button"
                disabled={busyId === photo.id || index === 0}
                onClick={() => void move(photo, -1)}
                className="border border-museum-bone/15 px-3 py-1.5 font-sans text-[10px] tracking-wider uppercase text-museum-mist disabled:opacity-30"
              >
                Up
              </button>
              <button
                type="button"
                disabled={busyId === photo.id || index === photos.length - 1}
                onClick={() => void move(photo, 1)}
                className="border border-museum-bone/15 px-3 py-1.5 font-sans text-[10px] tracking-wider uppercase text-museum-mist disabled:opacity-30"
              >
                Down
              </button>
              <button
                type="button"
                disabled={busyId === photo.id}
                onClick={() => void remove(photo)}
                className="border border-red-400/30 px-3 py-1.5 font-sans text-[10px] tracking-wider uppercase text-red-300/80 disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
