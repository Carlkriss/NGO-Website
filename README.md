# NGO Website Starter — Next.js + Sanity + Tailwind (Firebase-ready)

This starter gives you:
- Next.js (App Router, TypeScript)
- Tailwind CSS
- Sanity CMS with an embedded Studio at `/studio`
- Simple content models: Home (singleton), Program, Team
- GROQ queries with `next-sanity`
- Image helper via `@sanity/image-url`
- Ready to deploy on Firebase Hosting (use the Firebase CLI to initialize Hosting for Next.js)

## 1) Setup

```bash
# 1) Install dependencies
npm install

# 2) Copy env and fill in your values
cp .env.local.example .env.local
# Fill NEXT_PUBLIC_SANITY_* with your Sanity project details

# 3) Start dev server
npm run dev
# Visit http://localhost:3000 and http://localhost:3000/studio
```

### Create a Sanity project
- Create (or use) a project and dataset at https://sanity.io/manage
- Add your `projectId` and `dataset` to `.env.local` (see example file).
- Publish the default content types and create documents:
  - **Home**: one document only (use it to fill the hero content).
  - **Program**: add a few records.
  - **Team**: add your team members.

> If your dataset is **private**, you’ll need a read token with **Viewer** permissions, then set `SANITY_API_READ_TOKEN` in `.env.local`. If the dataset is **public**, you can omit the token.

## 2) Firebase Hosting (SSR)

Use the Firebase CLI’s web frameworks integration (detects Next.js automatically):

```bash
npm run build # first local build is optional but helpful

# Install Firebase CLI if needed
npm install -g firebase-tools
firebase login

# Initialize Hosting for a Next.js app
firebase init hosting

# When prompted:
# - Use an existing project or create a new one
# - "Set up a new site" (optional) if you want a custom site ID
# - "Yes" to use a framework -> choose "Next.js"
# - Accept defaults to generate proper firebase.json
# - (Optional) Set up GitHub Actions deploys

# Finally, deploy:
firebase deploy
```

This creates a Hosting config that deploys SSR pages using a managed backend. You **do not** need to hand-write `firebase.json`; the CLI will produce the correct configuration.

## 3) Project Structure

```
app/
  components/
    Container.tsx
    Footer.tsx
    Navbar.tsx
    ProgramCard.tsx
    SectionHeading.tsx
  studio/[[...index]]/page.tsx     # Embedded Sanity Studio
  globals.css
  layout.tsx
  page.tsx                         # Home page
lib/
  image.ts
  sanity.client.ts
  sanity.queries.ts
schemas/
  home.ts
  program.ts
  team.ts
sanity.config.ts                   # Studio configuration
tailwind.config.ts
postcss.config.js
next.config.ts
tsconfig.json
.env.local.example
package.json
```

## 4) Content Model (Sanity)

- **Home**: heroTitle, heroSubtitle, heroCtaText, heroImage
- **Program**: title, slug, excerpt, mainImage, body
- **Team**: name, role, photo, bio

## 5) Notes

- This starter uses `revalidate = 60` for ISR on the homepage.
- If you see type errors initially, run `npm run dev` once to generate `.next/types`.
- For icons or richer UI, add libraries like `lucide-react` or `@radix-ui/react-*` as needed.
