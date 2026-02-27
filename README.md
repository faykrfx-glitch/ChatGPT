# SwiftScribe

SwiftScribe is a production-oriented SaaS starter for turning content into summaries, notes, flashcards, quizzes, cram sheets, and study plans.

## Chosen stack decisions

- **Framework:** Next.js 14 App Router + TypeScript.
- **Auth:** NextAuth Credentials + Prisma Adapter for full self-hosted auth control.
- **Database:** PostgreSQL with Prisma ORM.
- **Storage:** S3-compatible storage via a signed-upload abstraction (`lib/storage/s3.ts`).
- **Background jobs:** Async processing abstraction in `lib/jobs/document-jobs.ts` with queue-ready interface.
- **Payments:** Stripe Checkout + Billing Portal + webhook sync.
- **AI:** OpenAI Chat Completions with guarded prompts, chunking, JSON outputs, and usage metering.

## Folder structure

```txt
app/
  api/
  app/
  dashboard/
  login/ signup/ pricing/
  privacy/ terms/ refund/
components/
lib/
  ai/ auth/ billing/ db/ exports/ jobs/ limits/ storage/
prisma/
scripts/
tests/
public/
```

## Local setup

1. Copy env file:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create database and push schema:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```
4. Run app:
   ```bash
   npm run dev
   ```

## Stripe setup

1. Create a Stripe Product and recurring Price at **$3.99/month**.
2. Set `STRIPE_PRICE_ID` in `.env`.
3. Start webhook forwarding:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```
4. Copy webhook secret to `STRIPE_WEBHOOK_SECRET`.

### Test cards

- `4242 4242 4242 4242` (success)
- `4000 0000 0000 0341` (declined)

## Deploy (Vercel)

1. Push repo to GitHub.
2. Import into Vercel.
3. Add env vars from `.env.example`.
4. Configure Postgres (Neon/Supabase), run Prisma migrate/push.
5. Configure Stripe live keys + live webhook endpoint.

## Production checklist

- [ ] All env vars set in Vercel.
- [ ] Stripe webhook secret configured.
- [ ] Postgres backups enabled.
- [ ] S3 bucket CORS + signed upload flow configured.
- [ ] Rate limiting enabled for public APIs.
- [ ] Error logging connected.
- [ ] Legal pages reviewed by counsel.
