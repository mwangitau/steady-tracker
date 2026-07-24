# Steady — Sobriety & Habit Tracker

A calm, private day-counter and check-in app: live streak counter, a milestone
trail (1 day → 1 year), daily mood/urge logging, and money/time saved
metrics. Built with React + Vite + Tailwind, backed by Supabase (auth +
database), and deployable as a static site to GitHub Pages, Vercel, or
Netlify.

## 1. Create your Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free project.
2. In the SQL Editor, run the contents of `supabase/schema.sql`. This creates
   `profiles` and `checkins` tables with row-level security, so each signed-in
   user can only see their own data.
3. In **Authentication → Providers**, make sure **Email** is enabled. This
   app uses passwordless magic-link sign-in (`signInWithOtp`) — no extra
   provider setup is needed.
4. In **Authentication → URL Configuration**, add the URL you'll deploy to
   (e.g. `https://your-app.vercel.app` or your GitHub Pages URL) to
   **Redirect URLs**, so the magic-link email sends people back to the right
   place.
5. Grab your **Project URL** and **anon public key** from
   **Project Settings → API**.

## 2. Local development

```bash
npm install
cp .env.example .env
# edit .env and paste in your Supabase URL + anon key
npm run dev
```

## 3. Deploy

### Vercel
Import the repo at [vercel.com/new](https://vercel.com/new) — it auto-detects
Vite. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under
**Settings → Environment Variables**, then deploy.

### Netlify
Import the repo at [app.netlify.com](https://app.netlify.com) — `netlify.toml`
is already set up (build command `npm run build`, publish dir `dist`). Add the
two `VITE_*` env vars under **Site settings → Environment variables**.

### GitHub Pages
A ready-made workflow lives at `.github/workflows/deploy.yml`:

1. Push this repo to GitHub.
2. In **Settings → Pages**, set **Source** to "GitHub Actions".
3. In **Settings → Secrets and variables → Actions**, add secrets
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. If your repo is a *project* site (`username.github.io/repo-name`), also
   add a repo **variable** named `VITE_BASE_PATH` set to `/repo-name/`.
   If it's a user/org site or you're using a custom domain, leave it unset.
5. Push to `main` — the workflow builds and publishes automatically.

You can also deploy manually instead of using the Action:
```bash
npm install -g gh-pages   # or use the local devDependency already included
VITE_BASE_PATH=/repo-name/ npm run build
npm run deploy:gh-pages
```

## Project structure

```
src/
  components/
    Auth.jsx          # email magic-link sign-in
    Dashboard.jsx      # main authenticated view, wires Supabase to the UI
    MilestoneTrail.jsx # the day 1 → 1 year SVG trail
    CheckIn.jsx        # daily mood/urge/note form
    Metrics.jsx        # streak / money saved / time reclaimed cards
    History.jsx        # last 7 days strip
    Settings.jsx        # start date, currency, cost/time per day
  lib/
    supabase.js        # Supabase client, reads VITE_* env vars
    dates.js            # streak math + milestone list
supabase/
  schema.sql            # tables + row-level security policies
```

## Notes

- Data is private per user — row-level security means nobody can read another
  user's check-ins, even with the anon key.
- To change milestones (e.g. add 9 months, 2 years), edit the `MILESTONES`
  array in `src/lib/dates.js`.
- Colors and fonts live in `tailwind.config.js` if you want to restyle it.
