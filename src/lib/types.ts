export type Photo = {
  id: string;
  storage_path: string;
  caption: string;
  sort_order: number;
  width: number | null;
  height: number | null;
  created_at: string;
  public_url: string;
};

export type PhotoRow = {
  id: string;
  storage_path: string;
  caption: string;
  sort_order: number;
  width: number | null;
  height: number | null;
  created_at: string;
};
