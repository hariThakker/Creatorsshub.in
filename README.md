# creatorsshub.in

Portfolio and freelance site of Harivadan Thakker, plus the Solidify product page.

| Page | What it is |
| --- | --- |
| `/` | Portfolio for freelance clients: work, services, about, contact form |
| `/solidify` | Product page for Solidify, with an interactive demo and a waitlist |
| `/admin` | Edit the site's content in the browser (not linked anywhere, not indexed) |

Built with Vite, React 19, TypeScript, Tailwind CSS 3, Framer Motion and React Router.
Fonts are bundled with the site (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono), so there are no Google Fonts requests.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks and builds into dist/
```

## Where the content lives

Every piece of text, every project and every service comes from one file: `src/content/site.json`.
Edit it by hand, or use the admin panel, which edits the same file for you.

The Solidify page's long-form copy is in `src/pages/Solidify.tsx`. Its status line, waitlist switch and questions are in `site.json`.

## The admin panel

The admin saves your changes by committing them to this GitHub repository. Vercel sees the commit and redeploys,
so the live site updates a minute or two later. There is no database or server to run.

**One-time setup: create a GitHub token**

1. Go to GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.
2. Repository access: **Only select repositories** → `hariThakker/Creatorsshub.in`.
3. Permissions → Repository permissions → **Contents: Read and write**. Nothing else.
4. Pick an expiry date and copy the token.

**Using it**

1. Open `https://creatorsshub.in/admin` and paste the token. Tick "Remember on this device" only on your own computer.
2. Edit projects, services, your profile, the About section or the Solidify page.
3. **Preview** opens the site with your unsaved changes in a new tab.
4. **Publish** commits the changes. Uploaded images are committed right away to `public/uploads/`, resized to WebP.

The token is stored only in your browser, never in the code. Anyone who finds `/admin` without a token can't change anything.
If a token leaks, delete it on GitHub and make a new one.

## Contact and waitlist forms

Both forms post to Formspree (form ID in `site.json` → `profile.formspreeId`). Messages arrive in the Formspree inbox and by email.
Waitlist sign-ups have the subject "Solidify waitlist sign-up".

## Deploying

`vercel.json` sends every path to `index.html`, so `/solidify` and `/admin` work when opened directly.
On another host, add the equivalent "single-page app" rewrite.

## Design notes

- **creatorsshub** borrows its look from a circuit board: solder-mask green, copper traces, gold pads, silkscreen white.
  The hero board is the one big animated piece. Its four parts link to the matching services.
- **Solidify** follows the product itself: a white lid, a black tray, the seam between them as a divider, and a teal LED colour for "unlocked".
- Motion respects the visitor's "reduce motion" setting.
