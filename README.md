# AK Technology (Next.js)

Modern Next.js fullstack website (products + admin dashboard + lead form) using Google Sheets as the database.

## Setup

1) Install deps

```bash
npm install
```

2) Configure env

```bash
cp .env.example .env
```

3) Run

```bash
npm run dev
```

## Admin

- Visit `/admin/login`
- Set `ADMIN_PASSWORD` in `.env`

## Google Sheets DB

- Create a Google Sheet with two tabs:
  - `Products` header row: `id,slug,name,shortDescription,description,imageUrl,category,createdAt,updatedAt`
  - `Leads` header row: `id,productId,productSlug,productName,name,email,phone,company,message,createdAt,status`
- Optional contact form tab:
  - `Contacts` header row: `id,name,email,phone,message,createdAt`
- Share the sheet with your Service Account email.
- Set `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` in `.env`.
# AK-TECHNOLOGY
# AK-TECHNOLOGY
