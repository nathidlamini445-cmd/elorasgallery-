import type { Photo, PhotoRow } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";
import { withPublicUrl } from "@/lib/photo-utils";
import { localExhibit } from "@/lib/local-exhibit";

export async function fetchPhotos(): Promise<Photo[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url.includes("your-project")) {
    return localExhibit;
  }

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("photos")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data) {
      console.error("Failed to fetch photos:", error?.message);
      return localExhibit;
    }

    if (data.length === 0) {
      return localExhibit;
    }

    return (data as PhotoRow[]).map(withPublicUrl);
  } catch (err) {
    console.error("Failed to fetch photos:", err);
    return localExhibit;
  }
}
