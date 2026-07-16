"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { withPublicUrl } from "@/lib/photo-utils";
import type { Photo, PhotoRow } from "@/lib/types";
import { LoginForm } from "@/components/admin/LoginForm";
import { PhotoUploader } from "@/components/admin/PhotoUploader";
import { PhotoManager } from "@/components/admin/PhotoManager";

export function AdminPanel() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [configError, setConfigError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!url || url.includes("your-project")) {
      setConfigError(
        "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local"
      );
      return;
    }

    const supabase = createClient();
    const { data } = await supabase
      .from("photos")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    setPhotos(data ? (data as PhotoRow[]).map(withPublicUrl) : []);
  }, []);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!url || url.includes("your-project")) {
      setConfigError(
        "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local"
      );
      setReady(true);
      return;
    }

    const supabase = createClient();

    void (async () => {
      const { data } = await supabase.auth.getUser();
      setAuthed(!!data.user);
      if (data.user) await refresh();
      setReady(true);
    })();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(!!session?.user);
      if (session?.user) void refresh();
    });

    return () => subscription.unsubscribe();
  }, [refresh]);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setAuthed(false);
    setPhotos([]);
  }

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center museum-atmosphere">
        <p className="font-sans text-xs tracking-[0.25em] uppercase text-museum-mist">
          Opening…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen museum-atmosphere px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-sans text-[11px] tracking-[0.35em] uppercase text-museum-brass/80">
              The Gallery
            </p>
            <h1 className="font-display text-4xl text-museum-bone sm:text-5xl">
              Admin
            </h1>
          </div>
          <div className="flex gap-4">
            <Link
              href="/"
              className="font-sans text-[11px] tracking-[0.2em] uppercase text-museum-mist transition hover:text-museum-bone"
            >
              View exhibit
            </Link>
            {authed ? (
              <button
                type="button"
                onClick={() => void signOut()}
                className="font-sans text-[11px] tracking-[0.2em] uppercase text-museum-mist transition hover:text-museum-bone"
              >
                Sign out
              </button>
            ) : null}
          </div>
        </div>

        {configError ? (
          <div className="border border-museum-brass/30 bg-museum-charcoal/60 p-6">
            <p className="font-display text-xl text-museum-bone">Setup required</p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-museum-mist">
              {configError}. Then run <code className="text-museum-brass">supabase/schema.sql</code>{" "}
              in the SQL editor and create an Auth user.
            </p>
          </div>
        ) : !authed ? (
          <div className="border border-museum-bone/10 bg-museum-charcoal/40 p-8 sm:p-10">
            <p className="mb-8 text-center font-sans text-sm text-museum-mist">
              Sign in to hang or remove photographs.
            </p>
            <LoginForm
              onSuccess={() => {
                setAuthed(true);
                void refresh();
              }}
            />
          </div>
        ) : (
          <div className="space-y-12">
            <PhotoUploader onUploaded={() => void refresh()} />
            <PhotoManager photos={photos} onChange={() => void refresh()} />
          </div>
        )}
      </div>
    </div>
  );
}
