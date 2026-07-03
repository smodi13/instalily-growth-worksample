# InstaLILY Growth Work Sample Website

This is a Vercel-ready Next.js site for the InstaLILY Growth and Business Analyst work sample.

## What is included

- Dark institutional hero section
- Sticky navigation
- Scroll progress bar
- Animated market-style score card
- Moving factor ticker tape
- Professional company cards
- Investment framework section
- AI analyst module with a server-side API route
- Download buttons for completed Excel, starter Excel, PDF memo, and deck
- Responsive mobile layout

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your OpenAI API key to `.env.local`:

```bash
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4.1-mini
```

## Deploy on Vercel

1. Push this folder to GitHub.
2. Import the GitHub repo in Vercel.
3. Add `OPENAI_API_KEY` and optional `OPENAI_MODEL` in Vercel project environment variables.
4. Deploy.

The API key is only read inside `app/api/analyze/route.ts`, so it is not exposed to the browser.
