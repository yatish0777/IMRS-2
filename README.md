# IMRS — Intelligent Medical Report Summarizer

Upload a lab report or prescription (PDF/JPG/PNG). It's OCR'd with OCR.Space, summarized in
plain language by Gemini 2.5 Flash Lite, and placed on a timeline by the date on the report —
not the date you uploaded it.

## How sign-in works

There's no password or OTP. You register with a mobile number and get back a unique
**Medical ID** (e.g. `IMRS-4F9K2A`). Log in later with either the mobile number or the ID.
See the note in `supabase/schema.sql` about what this trade-off means for security.

## 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Project Settings → API → copy the **Project URL** and **anon / publishable key**.
3. SQL Editor → paste and run everything in `supabase/schema.sql`. This creates the
   `profiles` and `documents` tables and the `medical-documents` storage bucket.

## 2. Get your other API keys

- **OCR.Space**: free key at [ocr.space/ocrapi](https://ocr.space/ocrapi).
- **Gemini**: key from [Google AI Studio](https://aistudio.google.com/apikey).

## 3. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000, click the gear icon (top right), and paste in all four values:
Supabase URL, Supabase anon key, OCR.Space key, Gemini key. They're stored in your browser's
localStorage — nothing is committed to the repo.

Alternatively, copy `.env.example` to `.env.local` and fill it in — the app falls back to
these whenever nothing's been entered in Settings yet.

## 4. Deploy to Vercel

```bash
vercel
```

In the Vercel dashboard, add these environment variables (Project Settings → Environment
Variables):

| Variable | Where it's used |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Client + server (optional default) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client + server (optional default) |
| `OCR_SPACE_API_KEY` | Server only — keep this unset if you'd rather everyone pastes their own key in Settings |
| `GEMINI_API_KEY` | Server only, same as above |

If you set `OCR_SPACE_API_KEY` / `GEMINI_API_KEY` as env vars, the Settings drawer fields for
them become optional — the server route falls back to the env vars whenever a request doesn't
include a key from the browser.

## Project structure

```
app/
  login/page.tsx         mobile-number register/login
  dashboard/page.tsx      upload, search, filters, timeline
  api/process-document/   OCR.Space → Gemini → save results
components/
  SettingsDrawer.tsx      the Settings tab (Supabase + OCR + Gemini keys)
  ReportCard.tsx          one timeline entry
  TopBar.tsx, Toast.tsx, EcgStrip.tsx
lib/
  config.ts               reads/writes Settings (localStorage + env fallback)
  session.ts               the mobile/ID "session" (localStorage)
  supabaseClient.ts, types.ts
supabase/schema.sql         run this once in the Supabase SQL editor
```

## Known limitations (by design, for a solo/demo build)

- No password or OTP — knowing a mobile number or Medical ID is enough to log in.
- Supabase RLS policies are open behind the anon key; the app filters by `profile_id` in
  application code instead of the database enforcing it per signed-in user.
- OCR.Space and Gemini keys pasted into Settings are sent from the browser to your own
  `/api/process-document` route on every upload. Use the environment variables instead for
  anything beyond personal testing.

Upgrading to real Supabase Auth (phone OTP) later is a moderate change, not a rewrite:
swap `profiles.id` references for `auth.users.id`, replace the login/register page with
`supabase.auth.signInWithOtp({ phone })`, and tighten the RLS policies to `auth.uid() = profile_id`.
