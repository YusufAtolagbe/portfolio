# Yusuf Atolagbe, portfolio website

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase (login, database, file storage), hosted on Vercel's free plan.

**To publish it, follow `SETUP-GUIDE.md`.** No coding needed. It replaces the placeholder `index.html` currently live at https://yusufatolagbe.vercel.app, so the Vercel project's Framework Preset must be changed from Other to Next.js (covered in the guide).

## How it works

- **Public site** (`src/app/(site)`): one main page plus `/projects/<name>` pages. Pages are cached by Vercel, so they stay up while the database wakes. Saving in the admin area refreshes the cache instantly.
- **Admin** (`/admin`): email and password login (Supabase Auth, sign up disabled). Protected in three places: `src/middleware.ts`, each page, and each server action. Database rules (`supabase/schema.sql`) let the public read visible content only and let only a signed-in user write.
- **Data**: two tables. `settings` holds one row (name, tagline, contact, CV link, section switches). `items` holds every list entry with a `collection`, `sort_order`, `visible` flag and a `data` JSON blob.
- **Files**: one public storage bucket named `media`. Images are resized in the browser (1600 px, WebP/JPEG) before upload. Videos and PDFs are capped at 50 MB.
- **Keep alive**: `vercel.json` calls `/api/keep-alive` daily so the free Supabase project never pauses.
- **Starter content**: `src/lib/starter.ts`. The dashboard button copies it into the database. Starter images are in `public/starter`.

## Folder map

```
src/app/(site)/         public pages
src/app/admin/          admin pages and server actions (actions.ts)
src/components/public/  page sections, gallery, navbar
src/components/admin/   forms, upload helpers, lists
src/lib/admin-config.ts every admin screen and field (add a field here)
src/lib/starter.ts      starter text and images
supabase/schema.sql     run once in Supabase SQL Editor
```

## Environment variables (set in Vercel)

| Name | Meaning |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project address |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | The public (anon / publishable) key. Safe for browsers because database rules protect the data |
| `NEXT_PUBLIC_SITE_URL` | Your live address, used for link previews and the sitemap |

No secret key is used anywhere in this project.
