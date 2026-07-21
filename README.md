# GA4 Interactive Playground

A functional, modern workspace built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4** to practice implementing, debugging, and testing Google Analytics 4 (GA4) events. 

This repository includes a live visual event debugger console that intercepts and records analytics telemetry directly inside the user interface, ensuring complete offline verification.

---

## ⚙️ Getting Started

### 1. Configure the Environment
Copy the example environment variable template to create your local config:
```bash
cp .env.local.example .env.local
```

Open `.env.local` and input your Google Analytics 4 measurement ID:
```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```
> **Note**: If `NEXT_PUBLIC_GA_MEASUREMENT_ID` is not supplied, the app will run in offline sandbox mode. All events will still be fully intercepted and logged locally in the telemetry console.

### 2. Run the Development Server
Install dependencies and launch the server:
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 📂 Project Architecture

```text
├── app/
│   ├── _components/
│   │   ├── EventConsole.tsx      # Real-time event inspector overlay
│   │   └── EventLogContext.tsx   # React provider intercepting gtag telemetry
│   ├── about/
│   │   └── page.tsx              # Simple content route simulating pageviews
│   ├── checkout/
│   │   └── page.tsx              # Success page firing standard purchase conversions
│   ├── contact/
│   │   └── page.tsx              # Form sending standard generate_lead conversions
│   ├── features/
│   │   └── page.tsx              # Grid trigger cards dispatching feature_interaction
│   ├── favicon.ico
│   ├── globals.css               # Tailwind CSS v4 variables & custom styles
│   ├── layout.tsx                # Script integration & global navigation skeleton
│   └── page.tsx                  # Home Landing page with tracking triggers
├── utils/
│   └── gtag.ts                   # Core GA4 event wrapper definitions
├── .env.local.example            # Environment template config
├── tailwind.config.ts            # IDE custom class styling helper file
├── postcss.config.mjs            # PostCSS configuration loader
├── tsconfig.json                 # TypeScript rules & path mappings
└── package.json                  # Next.js, React, Tailwind, and Type dependencies
```

---

## 📈 GA4 Tracking Scenarios to Test

1. **Automatic Pageviews**: Move between links in the top header. Verify that the `page_view` telemetry records the new `/path` correctly.
2. **Call-To-Actions (CTAs)**: Click **Get Started Today** or **Learn More** on the home page. Observe `cta_click` logs inside the console.
3. **Outbound Click Tracking**: Click **Visit Google** or **Explore GitHub** in the outbound test section. Verify that `outbound_click` dispatches correctly before navigation.
4. **Custom Page Events**: Go to `/features` and interact with the cards. Verify custom `feature_interaction` events fire, containing custom parameters like `feature_name`.
5. **Lead Capture Conversions**: Fill out and submit the `/contact` form. Verify that the form captures input data and fires a standard `generate_lead` conversion event with inquiry variables before redirecting.
6. **E-commerce Conversions**: Upon loading `/checkout` (which acts as the Thank You page redirecting from the contact page), check the telemetry console to confirm that a standard `purchase` conversion event has run, listing item arrays, pricing, and currency indicators.

---

## 🚀 Deploying to Vercel

1. Create a repository on GitHub, GitLab, or Bitbucket and push the codebase.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. In the project setup panel, click **Environment Variables** and add:
   - **Key**: `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - **Value**: Your actual GA4 measurement ID (e.g. `G-XXXXXXXXXX`)
4. Click **Deploy**. Vercel will build, optimize, and serve your app globally.
