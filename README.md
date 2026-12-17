# GOAT — goatwatch.app

**A live crypto-risk information platform for Global users, with real payments, AI chat, and WhatsApp/Telegram bots.**

🌐 Live: [goatwatch.app](https://goatwatch.app) · Built and run by **GOATWATCH TECHNOLOGIES** (Rivers State, Nigeria)

---

## What it does

GOAT helps everyday users look before they leap. Users paste a coin or token and get a plain-language risk check, follow new coins on a live radar, and ask an AI assistant questions — on the web, on WhatsApp, or on Telegram, in their own language.

GOAT gives information only. It is not financial advice.

## Features

| Area | What's built |
|---|---|
| **Payments** | Paystack checkout, server-side verification, and a webhook that checks the HMAC-SHA512 signature before trusting any payment |
| **Plans** | Weekly and monthly passes; paying users see their active plan, days left, and an upgrade offer |
| **AI assistant** | Chat on the site with usage limits per plan |
| **Token check ("Vet")** | Plain-language risk signals for a token, with clear "information only" wording |
| **Radar** | Feed of newly listed coins with daily summaries |
| **WhatsApp bot** | Meta WhatsApp Cloud API webhook: users check coins by chat |
| **Telegram bot** | Token checks and a scheduled daily summary (Vercel Cron) |
| **Community** | Posts, moderation rules, notifications |
| **Languages** | Interface and bot replies in 10 languages |
| **Legal pages** | Terms, privacy, and refund policy |

## Tech stack

- **Next.js 16** (App Router) and **React 19**
- **Supabase** (Postgres, auth, row-level data access)
- **Tailwind CSS 4**
- **Paystack** for payments
- **Vercel** for hosting and cron jobs
- WhatsApp Cloud API, Telegram Bot API

## How payments are handled

1. `POST /api/pay/init` starts a Paystack transaction on the server.
2. The user pays on Paystack's hosted checkout.
3. `POST /api/paystack/webhook` receives `charge.success`, verifies the `x-paystack-signature` header with HMAC-SHA512 and a timing-safe compare, then records the payment.
4. `GET /api/pay/verify` double-checks the transaction with Paystack before unlocking the plan.

Secret keys live only in server environment variables. They are never sent to the browser and never committed to this repository.

## Project structure

```
src/
  app/            pages and API routes (App Router)
    api/pay/      payment start, status, verify
    api/paystack/ signed webhook
    api/whatsapp/ WhatsApp bot webhook
    api/telegram/ Telegram bot + daily summary
    api/ai/       AI chat
  lib/            Supabase clients, Paystack helpers, plans, bot logic, i18n
public/           icons and static assets
```

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in your own keys
npm run dev
```

Open http://localhost:3000.

## Author

**Nkasiobi (Precious) Ukaegbu**, full-stack developer and QA tester.
I build Next.js + Supabase apps with real payments, and I test them before customers see them.

- Website: [goatwatch.app](https://goatwatch.app)
- GitHub: [@Nkasiob1](https://github.com/Nkasiob1)
- LinkedIn: [nkasiobi-ukaegbu](https://linkedin.com/in/nkasiobi-ukaegbu)
- Email: support@goatwatch.app
