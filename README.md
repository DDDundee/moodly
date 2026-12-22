# moodly.

A deployable, web-first Moodly MVP: a dreamy discovery experience that starts with a feeling and branches into tailored suggestions.

## Run locally

Requirements: Node.js 18.17+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Publish with GitHub + Vercel

1. Create a new **empty** GitHub repository named `moodly`.
2. Unzip this project and open a terminal in the `moodly` folder.
3. Run:

```bash
git init
git add .
git commit -m "Build Moodly MVP"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/moodly.git
git push -u origin main
```

4. Sign in to Vercel with GitHub and choose **Add New → Project**.
5. Import the `moodly` repository. Keep the detected Next.js settings and select **Deploy**.
6. Vercel will provide a public `*.vercel.app` URL. Every later push to `main` can trigger a new deployment.

## What's included

- Responsive landing page with floating, selectable mood bubbles.
- Three-step flow: feeling → what you want → discovery category.
- Sample recommendations with like, dislike, save and restart actions.
- Optional feedback learning toggle. Feedback ranking is held in React state for the current session only.
- No account, database, API key or environment variables required for this MVP.

## Important MVP limitations

This is a front-end MVP using curated sample suggestions. It does not yet fetch live videos, products, places or media; does not have user accounts; and does not save preferences between visits or devices. The feedback toggle controls whether feedback affects ranking during the current session. Before adding accounts or persistent learning, add a backend (for example Supabase), privacy controls, and clear consent. Moodly is a discovery experience, not a mental-health assessment or treatment service.

## Next development steps

1. Replace sample suggestions with curated content records and verified outbound links.
2. Add Supabase authentication and a database only when persistent profiles are needed.
3. Store explicit preference signals (likes, saves, skips) separately from the user's momentary mood.
4. Add moderation, reporting, accessibility testing and privacy/deletion controls.
5. Add analytics only with appropriate disclosure and consent.
