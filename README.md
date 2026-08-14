# Effort Leather Company

Next.js (App Router) site for Effort Leather Company, with a small admin
panel for managing the product catalog.

## Development

```bash
npm install
npm run dev
```

Site: http://localhost:3000
Admin: http://localhost:3000/admin

## Admin panel

Copy `.env.example` to `.env.local` and set your own values:

```
ADMIN_PASSWORD=change-me
SESSION_SECRET=change-me-to-a-long-random-string
```

Log in at `/admin/login` with `ADMIN_PASSWORD`. From `/admin` you can add,
edit, and delete products — either by uploading an image (saved to
`public/images`) or by pointing to an existing image path.

Product data is stored in `data/products.json` and read/written directly
on the server (no external database). This is simple and fine for a
single-server / VPS deployment, but won't persist writes on serverless
platforms with a read-only filesystem (e.g. Vercel) — use a real database
there instead.

## Build

```bash
npm run build
npm start
```
