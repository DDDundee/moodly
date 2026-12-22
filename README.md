# moodly.

A web-first mood-to-discovery prototype. It now includes mood-specific pathways and a small server-side live-search layer.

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

## What changed in this version

- The landing question is centered, with the emotion bubbles arranged around it.
- The intention choices are specific to the selected mood. For example, Happy offers “Keep the good energy going”, “Celebrate or share it”, and “Find something playful”; it does not default to “Lift the mood”.
- Curated recommendations are scored against mood, intention and category, and weak matches are excluded.
- When the results page opens, Moodly also queries live public sources:
  - **Apple iTunes Search API** for music.
  - **Wikimedia Commons API** for visual discoveries.
  - **Wikipedia search API** for topics and articles.
- Live results are labelled with their source and link to the provider. Curated suggestions remain available if live services fail.

## Live data: current scope and limitations

The external search is real, but this is an early integration rather than a full recommendation platform. It does not yet provide live video search, event listings, nearby places, Spotify playback, or a persistent user profile. Results from Wikipedia and Wikimedia Commons are discovery starting points; they are not all editorially curated. Review source licences, attribution and API policies before public/commercial launch.

No API keys are required for the current three public endpoints. The requests are made from a Next.js server route (`app/api/recommendations/route.ts`) rather than directly from browser code. The route caches successful provider responses for one hour. If you later add services requiring credentials, store keys in `.env.local` and configure the same variables in Vercel Project Settings → Environment Variables. Never commit secrets to GitHub.

## Next integrations to consider

1. **Places and events:** a places provider such as Google Places or a community-data service such as OpenStreetMap/Overpass, with location permission requested only when needed.
2. **Video:** YouTube Data API or another licensed video catalogue; requires an API key and quota planning.
3. **Music:** keep iTunes search for catalogue discovery, then consider Spotify authorization if you need richer playlist features or playback handoff.
4. **Personalization:** add Supabase for accounts and saved preferences only after deciding what data is stored, for how long, and how users can delete it. Keep a user's chosen mood for the current moment separate from long-term interests.

## Deploy with GitHub + Vercel

1. Create a new empty GitHub repository named `moodly`.
2. Unzip this project and open a terminal in the `moodly` folder.
3. Run:

```bash
git init
git add .
git commit -m "Update Moodly mood-aware discovery"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/moodly.git
git push -u origin main
```

4. Sign in to Vercel with GitHub and import the `moodly` repository.
5. Keep the detected Next.js settings and deploy. Vercel will provide a public URL.

## Privacy and product principles

- The current feedback learning is in React memory only; it is not sent to a database and resets when the page reloads.
- The prototype does not create accounts or store a user's mood history.
- Moodly is a discovery experience, not a mental-health assessment or treatment service. It should offer options rather than assume an emotion needs to be changed.
