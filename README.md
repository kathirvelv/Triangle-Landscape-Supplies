# Triangle Landscape Supplies

Modern multi-page React web application for **Triangle Landscape Supplies** serving Raleigh, Durham, Garner, and Apex, NC.

## Features
- **Multi-Page Navigation (React Router)**:
  - `/` — Home (Retail/Wholesale split landing, Yard Safety Notice badges, Featured Materials, Regional Yard Snapshot)
  - `/locations` — Multi-Location Yard Directory (Raleigh, Durham, Garner, Apex with Standard Operating Hours)
  - `/shop` — Shop Bulk Materials (Category filters, yard availability, Retail vs Wholesale toggle, Load List drawer)
  - `/calculator` — Interactive Material Volume Estimator (Cubic-yard sizing & direct Load List integration)
  - `/contractor-hub` — Contractor Wholesale Hub (Wholesale application with Business License / Tax ID & Portal Login)
- **Custom Brand Logo & Responsive Layout**: Geometric SVG brand mark (`public/logo.svg`, `public/favicon.svg`) and responsive single-row desktop navbar with mobile drawer.
- **Vercel Ready**: Includes `vercel.json` with SPA route rewrites for direct multi-page URL support.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## GitHub Push & Vercel Deployment
1. Push to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/triangle-landscape-supplies.git
   git branch -M main
   git push -u origin main
   ```
2. Deploy to Vercel:
   - Import the GitHub repository at [vercel.com/new](https://vercel.com/new) (Vercel auto-detects Vite + `vercel.json`), **or**
   - Deploy via CLI: `npx vercel --prod`
