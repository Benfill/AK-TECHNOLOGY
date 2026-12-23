# AK Technology

Product and service catalogue for an IT equipment business, in French and English, with quote requests and an admin area. Google Sheets is used as the database, so the content can also be read in a spreadsheet.

Live site: <https://ak-technology.vercel.app>

## Features

- Catalogue of products and services, by category
- Quote request form on each product, and a contact form
- Admin area to manage products, services, categories and users, and to follow requests and messages
- Admin login with Firebase or with a password
- French and English, light and dark theme, sitemap

A quote request is saved for the business to answer. The site does not calculate prices and does not take payments.

## Tech stack

Next.js 14 (App Router), TypeScript, Tailwind CSS, Zod, Google Sheets API, Firebase Authentication.

## Getting started

You need Node.js 18.17 or later and [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/Benfill/AK-TECHNOLOGY.git
cd AK-TECHNOLOGY
pnpm install
cp .env.example .env
pnpm dev
```

Open <http://localhost:3000>. The catalogue stays empty until Google Sheets is set up as described below. Never commit the `.env` file.

Checks: `pnpm typecheck` and `pnpm build`. There are no automated tests yet.

## Admin

- Visit `/admin/login`
- For Firebase auth, set `AUTH_MODE="firebase"` and the `FIREBASE_*` + `NEXT_PUBLIC_FIREBASE_*` vars in `.env`.
- For password auth (fallback), set `AUTH_MODE="password"` and `ADMIN_PASSWORD` + `COOKIE_SECRET`.

## Google Sheets DB

- Create a Google Sheet with two tabs:
  - `Products` header row: `id,slug,name,shortDescription,description,imageUrl,category,createdAt,updatedAt`
  - `Leads` header row: `id,productId,productSlug,productName,name,email,phone,company,message,createdAt,status`
- Optional contact form tab:
  - `Contacts` header row: `id,name,email,phone,message,createdAt`
- Optional catalog tabs:
  - `Services` header row: `id,slug,name,shortDescription,description,imageUrl,category,createdAt,updatedAt`
  - `Categories` header row: `id,slug,name,kind,description,createdAt,updatedAt`
- Share the sheet with your Service Account email.
- Set `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` in `.env`.

## Seed demo data

- Make sure Google Sheets API is enabled for your Google Cloud project and the sheet is shared with the Service Account.
- Go to `/admin/dashboard` and click `Seed demo data`. This only **adds missing** categories/products/services (it does not delete existing rows).
