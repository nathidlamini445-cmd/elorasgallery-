"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  onSuccess: () => void;
};

export function LoginForm({ onSuccess }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    onSuccess();
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-sm space-y-6">
      <div>
        <label
          htmlFor="email"
          className="mb-2 block font-sans text-[11px] tracking-[0.2em] uppercase text-museum-mist"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-museum-bone/15 bg-museum-void px-4 py-3 font-sans text-sm text-museum-bone outline-none transition focus:border-museum-brass/50"
        />
      </div>
      <div>
        <label
          htmlFor="password"
          className="mb-2 block font-sans text-[11px] tracking-[0.2em] uppercase text-museum-mist"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-museum-bone/15 bg-museum-void px-4 py-3 font-sans text-sm text-museum-bone outline-none transition focus:border-museum-brass/50"
        />
      </div>
      {error ? (
        <p className="font-sans text-sm text-red-300/90" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full border border-museum-brass/40 bg-museum-brass/10 py-3 font-sans text-[11px] tracking-[0.28em] uppercase text-museum-bone transition hover:bg-museum-brass/20 disabled:opacity-50"
      >
        {loading ? "Opening…" : "Enter"}
      </button>
    </form>
  );
}
