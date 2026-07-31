# Setting Up Cloud Sync

TrackStar's Cloud Sync is built on [Supabase](https://supabase.com) (a free, hosted
Postgres + Auth + Realtime backend). It's fully optional — without this setup, the app
works exactly as before, fully offline, in `localStorage`.

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free account + new project.
2. Wait ~2 minutes for it to provision.

## 2. Run the schema

1. In your project, open **SQL Editor** → **New query**.
2. Paste the contents of [`supabase/schema.sql`](./supabase/schema.sql) and run it.
   This creates the `user_sync_data` table, locks it down with Row Level Security
   (each user can only ever read/write their own rows), and turns on Realtime so
   changes on one device show up on another.

## 3. Turn on email auth

Supabase projects have email/password auth on by default. If you want to skip email
confirmation while testing (so signup logs you straight in instead of waiting on a
confirmation email), go to **Authentication → Providers → Email** and toggle off
**"Confirm email"**. You can turn it back on later for production use.

## 4. Get your API keys

In **Project Settings → API**, copy:
- **Project URL**
- **anon public** key

## 5. Set environment variables

Copy `.env.example` to `.env.local` in the project root and fill in the two values:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Restart `npm run dev` after adding/changing this file — Vite only reads `.env.local`
at startup.

## 6. Try it

1. Open the app → **Settings → Cloud Sync**.
2. Create an account, log in.
3. Make a change (toggle a habit, log a meal) — it pushes up automatically within
   ~1 second.
4. Open the app on a second device/browser, log into the same account, and it'll
   pull everything down.

## How it works (and its one real limitation)

Each store (habits, workouts, calories, goals, profile) gets one row in
`user_sync_data`, holding the whole store as a JSON blob plus an `updated_at`
timestamp. On sign-in, and on every local change, TrackStar compares timestamps and
keeps whichever copy — local or cloud — is newer, then pushes/pulls accordingly. A
Realtime subscription means a second open device hears about a push almost
immediately, without needing to refresh.

This is **last-write-wins per store**, not a field-by-field merge. It's a great fit
for "log on your phone, check on your laptop later" — the way you'd actually use a
personal tracker. It is **not** built for editing the same store on two devices in
the same second; whichever write lands last will win, and the other will be
discarded. For a single-user fitness tracker that's a perfectly reasonable trade-off,
but it's worth knowing about if you ever extend this to multiple people sharing one
account.

## Deploying

If you deploy TrackStar somewhere (Vercel, Netlify, Cloudflare Pages, etc.), set the
same two env vars in that platform's dashboard rather than relying on `.env.local`
(which never gets committed to git).
