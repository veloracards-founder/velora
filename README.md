# 🏠 Velora — Fractional Real Estate Investment Platform

> Invest in RERA-verified premium properties starting at ₹10,000. SPV-backed fractional ownership with live portfolio tracking.

---

## ✨ Features

### Investor Portal
- 📱 **Smooth Onboarding** — Login via phone or email, or explore as a guest
- 🏘️ **Discovery Baskets** — Smallcase-style thematic property collections
- 📈 **Live Portfolio Console** — Real-time P&L, rental yield tracking, TDS breakdown
- 💸 **SIP Engine** — Set up monthly automated property investments from ₹10,000
- 🔍 **Trust Graphs** — Nearby area price appreciation + builder track record charts
- 📋 **Document Trust Portal** — RERA certificates, MCA SPV filings, Title reports

### Admin Panel
- 🏗️ **Property Onboarding** — Add new properties with RERA & SPV details
- 📊 **Live Index Updates** — Push real-time price/yield/appreciation changes
- 💰 **Payout Engine** — Trigger rental distributions to investor wallets
- 📝 **Audit Ledger** — Full event log of all platform actions

---

## 🗂️ Project Structure

```
velora/
├── frontend/          # Next.js 16 App Router (main investor-facing UI)
│   ├── src/app/
│   │   ├── page.tsx           # Landing page
│   │   ├── login/             # Investor login (email/phone/guest)
│   │   ├── discovery/         # Property discovery + SIP engine
│   │   ├── console/           # Portfolio dashboard
│   │   ├── property/[id]/     # Property detail + trust graphs
│   │   ├── kyc/               # KYC verification flow
│   │   └── admin/             # Admin panel (route-guarded)
│   └── src/components/
│       ├── checkout-drawer.tsx
│       ├── area-appreciation-chart.tsx    # 3yr nearby price trend
│       └── builder-track-record-chart.tsx # Builder CAGR history
│
└── api/               # Express.js backend (mock data & endpoints)
    └── src/index.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### 1. Start the Backend API
```bash
cd api
npm install
npm run dev
# Runs on http://localhost:3001
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

### 3. Open the app
| Route | Description |
|---|---|
| `http://localhost:3000` | Landing page |
| `http://localhost:3000/login` | Investor login |
| `http://localhost:3000/discovery` | Browse properties |
| `http://localhost:3000/console` | Portfolio dashboard |
| `http://localhost:3000/admin/login` | Admin portal |

**Admin test credentials:** Employee ID: `ADM-789` · PIN: `7890` · 2FA: `999999`

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16.2 (App Router, Turbopack) |
| Styling | Tailwind CSS + shadcn/ui |
| Charts | Recharts |
| Animations | Framer Motion |
| Backend | Express.js + TypeScript |
| Mock DB | JSON flat file |

---

## 🌐 Deploy on Vercel

1. Fork this repo
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import this repo
3. Set **Root Directory** to `frontend`
4. Click **Deploy**

For the API: deploy the `api/` folder separately on Railway, Render, or any Node.js host.

---

## 📄 License
MIT — Built by Velora
