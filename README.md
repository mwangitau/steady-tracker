# Steady — Sobriety & Habit Tracker

A calm, private day-counter and check-in app: live streak counter, a milestone
trail (1 day → 1 year), daily mood/urge logging, and money/time saved
metrics. Built with React + Vite + Tailwind, backed by Firebase (Auth +
Firestore), and deployable as a static site to GitHub Pages, Vercel, or
Netlify.

## 1. Create your Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
   and create a new project (Google Analytics is optional, skip it if you
   don't need it).
2. **Add a web app**: on the project overview page, click the `</>` icon,
   register an app (any nickname), and Firebase will show you a config
   object — you'll need those values in step 4.
3. **Enable Email Link sign-in**: go to **Build → Authentication → Sign-in
   method**, enable **Email/Password**, then toggle on **Email link
   (passwordless sign-in)** underneath it.
4. **Add authorized domains**: still in Authentication settings, under
   **Settings → Authorized domains**, add the domain you'll deploy to (e.g.
   `your-app.vercel.app`). `localhost` is already authorized by default for
   local testing.
5. **Create a Firestore database**: go to **Build → Firestore Database →
   Create database**. Start in production mode (the rules below lock it down
   properly).
6. **Publish the security rules**: open `firestore.rules` in this project,
   copy its contents, paste them into **Firestore Database → Rules** in the
   console, and click **Publish**.

## 2. Local development

```bash
npm install
cp .env.example .env
# edit .env and paste in your Firebase web app config
npm run dev
```

## 3. Deploy

### Vercel
Import the repo at [vercel.com/new](https://vercel.com/new) — it auto-detects
Vite. Add all six `VITE_FIREBASE_*` variables under **Settings →
Environment Variables**, then deploy. Once deployed, add the resulting URL
to Firebase's Authorized domains (step 4 above).

### Netlify
Import the repo at [app.netlify.com](https://app.netlify.com) — `netlify.toml`
is already set up (build command `npm run build`, publish dir `dist`). Add
the same six env vars under **Site settings → Environment variables**, then
add the Netlify URL to Firebase's Authorized domains.

### GitHub Pages
A ready-made workflow lives at `.github/workflows/deploy.yml`:

1. Push this repo to GitHub.
2. In **Settings → Pages**, set **Source** to "GitHub Actions".
3. In **Settings → Secrets and variables → Actions**, add all six
   `VITE_FIREBASE_*` values as secrets.
4. If your repo is a *project* site (`username.github.io/repo-name`), also
   add a repo **variable** named `VITE_BASE_PATH` set to `/repo-name/`.
5. Push to `main` — the workflow builds and publishes automatically. Once
   you have the live URL, add it to Firebase's Authorized domains.

## Project structure

```
src/
  components/
    Auth.jsx          # email link sign-in
    Dashboard.jsx      # main authenticated view, wires Firestore to the UI
    MilestoneTrail.jsx # the day 1 → 1 year SVG trail
    CheckIn.jsx        # daily mood/urge/note form
    Metrics.jsx        # streak / money saved / time reclaimed cards
    History.jsx        # last 7 days strip
    Settings.jsx        # start date, currency, cost/time per day
  lib/
    firebase.js        # Firebase app/auth/Firestore init, reads VITE_* env vars
    dates.js            # streak math + milestone list
firestore.rules          # security rules — copy into the Firebase console
```

## Data model

- `profiles/{uid}` — one doc per user: `start_date`, `currency`,
  `cost_per_day`, `minutes_per_day`
- `users/{uid}/checkins/{date}` — one doc per user per day (doc id is the
  date, e.g. `2026-07-25`): `mood`, `urge`, `note`
- `users/{uid}/notes/{noteId}` — a free-form journal, separate from the daily
  check-in: as many entries as you want, whenever you want, each with
  `text` and `createdAt`

Path-based security means each user can only ever read or write their own
documents — there's no way to query into someone else's data even with the
public Firebase config exposed in the deployed JS bundle.

## Notes

- To change milestones (e.g. add 9 months, 2 years), edit the `MILESTONES`
  array in `src/lib/dates.js`.
- Colors and fonts live in `tailwind.config.js` if you want to restyle it.
- Firebase's free Spark plan covers generous auth and Firestore usage for a
  personal project like this — you won't need to upgrade to Blaze unless
  usage grows a lot.
