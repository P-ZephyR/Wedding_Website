This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Live guest photo gallery

The `/gallery` page lets guests upload photos and shows new uploads to everyone
within a few seconds. It uses Cloudflare R2 for the photo files and Cloudflare
D1 for the photo index.

### 1. Create the R2 bucket

In the Cloudflare dashboard, go to **R2 → Create bucket** (for example,
`wedding-gallery`). Then go to **R2 → Manage R2 API Tokens → Create API token**,
grant **Object Read & Write** scoped to that bucket, and copy the
**Access Key ID** and **Secret Access Key**.

The bucket can stay private — photos are served through the site's
`/api/gallery/image/...` route.

### 2. Create the D1 database

In **Workers & Pages → D1**, create a database (for example,
`wedding-gallery`) and copy its **Database ID**. Apply the schemas either in the
D1 console or with Wrangler:

```bash
npx wrangler d1 execute wedding-gallery --remote --file=lib/gallery-schema.sql
npx wrangler d1 execute wedding-gallery --remote --file=lib/rsvp-schema.sql
```

The same database also stores RSVP submissions in the `rsvps` table.

### 3. Create a Cloudflare API token

The app talks to D1 through Cloudflare's REST API, so create an API token with
**Account → D1 → Edit** permission. This token is only used on the server.

### 4. Add environment variables

Copy `.env.example` to `.env.local` for local development, and add the same
variables in the Cloudflare dashboard under the project's
**Settings → Environment variables** (Production and Preview):

```bash
CLOUDFLARE_ACCOUNT_ID=       # Cloudflare account ID
CLOUDFLARE_D1_DATABASE_ID=   # D1 database ID
CLOUDFLARE_API_TOKEN=        # token with D1 Edit permission
R2_ACCESS_KEY_ID=            # R2 API token access key
R2_SECRET_ACCESS_KEY=        # R2 API token secret
R2_BUCKET=                   # R2 bucket name
```

### How it works

- Uploads go to `POST /api/gallery`, which validates the photo (JPEG, PNG,
  WebP, GIF or AVIF, max 10 MB), stores it in R2, and records it in D1.
- The gallery fetches `GET /api/gallery` every 8 seconds while the tab is
  visible, so new photos appear without a reload.
- Photos are capped at 500 in the gallery listing.
- Uploads are open to anyone with the link. If you need stricter limits, add a
  Cloudflare WAF rate-limit rule for `/api/gallery`.
- iPhones usually convert HEIC photos to JPEG automatically when uploading via
  Safari. If a guest's HEIC file is rejected, ask them to share it as a JPEG.
- Each open tab polls every 8 seconds. If you expect a large crowd to keep the
  gallery open all night, check your Cloudflare Workers request allowance or
  increase `POLL_INTERVAL` in `components/GalleryLive.tsx`.

## RSVP submissions

The `/rsvp` page stores each person's RSVP as its own row in D1. Guests can add
as many people as they need on one submission; every row from the same
submission shares a `submission_id` so they can be grouped later.

Apply the RSVP schema to the same D1 database used by the gallery (see step 2
above), then submit through the page:

- `POST /api/rsvp` accepts `{ "responses": [...] }` and inserts one `rsvps` row
  per person.
- First name, last name and attendance are required and validated again on the
  server. Email is optional and is only used for a reminder closer to the date.
- The same Cloudflare environment variables from the gallery setup are used.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
