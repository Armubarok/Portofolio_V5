# Dani Almustofa — Visual Designer Portfolio

A React + Vite + Tailwind CSS portfolio website adapted from [EkiZR/Portofolio_V5](https://github.com/EkiZR/Portofolio_V5) for **Dani Almustofa**, showcasing social media design, campaign posters, large-format print banners, and documentary video covers sourced from Google Drive.

## Featured Portfolio Works

- **Cocombee Social Media & AI Video** — Multi-slide educational carousels, social feed layouts, and AI video covers.
- **Rafflesia.sg Umrah Feed** — Informative hajj and umrah Instagram feed designs.
- **Sahabat Iman Peduli Campaigns** — Humanitarian and charity campaign visuals.
- **SMC National Days & Events** — Hari Pahlawan 2025, Hari Santri Nasional 2025, Safari Dakwah Surabaya 2025, and event banners.
- **USWATI Da'wah Visual Series** — Event flyers and program teaser visuals.
- **YSAJ Safari Dakwah & Print** — Large-format print banner (`150x250cm`) and event poster branding.
- **Video Dokumenter** — YouTube documentary cover, Reels vertical cover, vertical poster, and trailer preview (linked to Google Drive).

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** + **MUI**
- **Framer Motion** + **AOS**
- **Optional Supabase Integration** — Works out of the box with local curated data (`src/data/daniPortfolio.js`), and supports live Projects, Certificates, Comments, and Admin Dashboard when Supabase credentials are configured.

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

To build for production:

```bash
npm run build
```

## Optional Supabase Setup

Create a `.env` file if you want to connect live comments and the admin dashboard:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Credits

- Base template adapted from [EkiZR/Portofolio_V5](https://github.com/EkiZR/Portofolio_V5).
- Portfolio media and project briefs belong to **Dani Almustofa**.
