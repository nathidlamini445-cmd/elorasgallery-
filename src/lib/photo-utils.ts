import type { Photo, PhotoRow } from "@/lib/types";

export function getPublicUrl(storagePath: string) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return "";
  return `${base}/storage/v1/object/public/gallery/${storagePath}`;
}

export function withPublicUrl(row: PhotoRow): Photo {
  return {
    ...row,
    public_url: getPublicUrl(row.storage_path),
  };
}
