import type { Photo } from "@/lib/types";

/**
 * Local wall pieces from /public — shown when Supabase has no uploads yet,
 * or merged as the default exhibit collection.
 */
export const localExhibit: Photo[] = [
  {
    id: "local-december-16",
    storage_path: "local/december-16.png",
    caption: "December 16",
    sort_order: 0,
    width: 1200,
    height: 1600,
    created_at: "2025-12-16T00:00:00.000Z",
    public_url: "/december-16.png",
  },
  {
    id: "local-december-23",
    storage_path: "local/december-23.png",
    caption: "December 23",
    sort_order: 1,
    width: 1600,
    height: 1200,
    created_at: "2025-12-23T00:00:00.000Z",
    public_url: "/december-23.png",
  },
  {
    id: "local-january-20",
    storage_path: "local/january-20.png",
    caption: "January 20",
    sort_order: 2,
    width: 1600,
    height: 1200,
    created_at: "2026-01-20T00:00:00.000Z",
    public_url: "/january-20.png",
  },
  {
    id: "local-january-22",
    storage_path: "local/january-22.png",
    caption: "January 22",
    sort_order: 3,
    width: 1600,
    height: 1200,
    created_at: "2026-01-22T00:00:00.000Z",
    public_url: "/january-22.png",
  },
];
