# The Gallery

A premium mini digital museum — dark marble CSS, gold Greek-key borders, Doric column silhouettes, Cinzel headings, and Unsplash high-res photography.

## Stack

- Next.js 14 (App Router) + Tailwind CSS
- Framer Motion
- Supabase (Auth, Storage, Postgres)

## Setup

```bash
npm install
cp .env.local.example .env.local
```

Fill Supabase URL + anon key, run `supabase/schema.sql`, create one Auth user, then:

```bash
npm run dev
```

- Exhibit: http://localhost:3000
- Admin: http://localhost:3000/admin

## Imagery

Configured in `src/lib/museum-images.ts`. Drop local high-res JPGs in `public/` and point those entries at `/your-file.jpg` if you prefer offline assets.
