# Marco Kidwell Portfolio

A deploy-ready Next.js portfolio project built to position Marco as an executive-level commercial growth and marketing leader.

## What is already built
- First-person portfolio voice
- Homepage with headshot, positioning, featured work, leadership, credentials, and contact sections
- Three featured case studies:
  - La Casa de los Famosos México
  - ViX Micro
  - QELM / AI-led campaign work
- Separate case study pages at `/work/[id]`
- Quick-preview modals on the homepage
- Google Drive-based asset links already wired in for the current preview build
- Resume, LinkedIn, and email CTAs
- Source-material links for each case study

## Important note about images
This version points to image URLs generated from Google Drive. That is good enough for previewing and internal review.

For the most stable production version, replace those URLs with local files in `/public`.

Recommended local filenames:
- `/public/marco-headshot.jpg`
- `/public/lcdlf-hero.jpg`
- `/public/vix-micro-hero.jpg`
- `/public/qelm-hero.jpg`

Then update the values in `data/portfolio.ts`.

## Main files
- `app/page.tsx` — homepage route
- `app/work/[id]/page.tsx` — individual case study pages
- `components/PortfolioPage.tsx` — homepage UI
- `components/CaseStudyDetail.tsx` — case study page template
- `data/portfolio.ts` — all editable content, links, and image references
- `app/globals.css` — global styles

## Run locally
```bash
npm install
npm run dev
```

## Build for production
```bash
npm install
npm run build
npm run start
```

## Deploy on Vercel
1. Create a GitHub repository.
2. Upload this project.
3. Import the repo into Vercel.
4. Let Vercel detect Next.js automatically.
5. Deploy.
6. Connect the custom domain.

## Recommended final pass before production
- Replace Drive image URLs with local optimized assets in `/public`
- Replace the current resume link with the final PDF version
- Add final social/contact links
- Swap in the exact visuals you want for the LCDLF, ViX Micro, and QELM case studies
- Review mobile spacing once real images are in place
