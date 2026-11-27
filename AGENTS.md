# AGENTS.md

## Stack & structure
- Next.js 14 App Router in JavaScript (`.js`/`.jsx`), not TypeScript. `@/*` maps to `./src/*` (`jsconfig.json`); `components.json` configures shadcn/ui for JSX + RSC. UI primitives live in `src/components/ui/` and use `cn()` from `src/lib/utils.js`.
- `src/app/layout.js` renders the fixed `Header` and a top spacer (`pt-[88px] xl:pt-[104px]`). Nav links target in-page section IDs on `/` (`#home`, `#resume`, `#projects`, `#services`, `#contact`), not routes.
- `/projects`, `/resume`, `/services`, `/contact` are standalone pages that duplicate home-page content. Data arrays are hard-coded in multiple files (notably `SinglePageContent.jsx` and the matching `src/app/*/page.jsx`; also `ResumeSection.jsx`, `ContactSection.jsx`). Search every copy before changing copy or data.
- Hero content (name, title, CV link, socials) comes from the local mock `fetchData()` in `src/app/page.js`, not an API.

## Assets & styling
- Images live in `src/public/` and are imported through the alias (`@/public/work/thumb1.png`), not served from root `public/`. Root `public/` contains only `resumeCV.pdf`, linked as `/resumeCV.pdf`.
- Metadata image URLs like `/work/thumb1.png`, `/resume/badge.svg`, `/public/images/...` have no matching files in root `public/`; treat them as unresolved placeholders.
- `src/app/fonts/*.woff` (Geist) are unused. The active font is `JetBrains_Mono` from `next/font/google` in `layout.js`, exposed as `--font-jet-Brains-mono` and consumed by Tailwind's `font-primary`; builds need Google Fonts network access.
- `tailwind.config.js` replaces the default `screens` (sm 640 / md 768 / lg 960 / xl 1200) and container padding (15px), and defines `primary` and `accent`/`accent-hover`. `.h1`, `.h2`, `.h3`, `.text-outline` are custom classes in `src/app/globals.css`, not Tailwind utilities.

## Commands & gotchas
- Scripts: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`. There are no test, typecheck, formatter, codegen, or migration scripts.
- Verify with `npm run lint && npm run build`. The build succeeds but emits known metadata warnings (`viewport` declared inside `metadata`, missing `metadataBase`) — don't chase them as regressions.
- Each page defines its own `generateMetadata()` and overrides the root layout metadata for that route; edit the page export when changing a route's title/description.
- `README.md` mentions Vite/Bootstrap and placeholder text; trust `package.json` and the config files for tooling.
