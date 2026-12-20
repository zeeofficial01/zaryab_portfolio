# Muhammad Zaryab Khan — Portfolio

A premium, responsive one-page portfolio for **Muhammad Zaryab Khan**, a BS Computer Science (Artificial Intelligence) student at Abdul Wali Khan University Mardan, Pakistan.

Built with plain **HTML5, CSS3, and vanilla JavaScript** — no frameworks, no build step, and no third-party runtime requests. Fonts, icons, artwork, and the CV are all served locally.

## Highlights

- Dark navy/black design with cyan and violet glow accents
- Sections: Home, About Me, Skills, Projects, Research, Education, Certifications, Contact
- Animated hero with a real photograph, particle canvas, and a transparent cutout portrait
- Four project case studies in accessible `<dialog>` modals, each with custom inline SVG artwork
- Photo lightbox, scroll progress bar, scroll-spy navigation, reveal-on-scroll animations
- Mobile navigation with backdrop, focus handling, and scroll lock
- Contact via `mailto:` plus a copy-email button (no fake form submission)
- Honors `prefers-reduced-motion` and includes print styles

## Project Structure

```
zaryab-portfolio/
├── index.html                  # All page content, inline SVG sprite, modals
├── css/
│   └── style.css               # Design tokens, layout, components, responsive rules
├── js/
│   └── script.js               # Navigation, reveals, modals, lightbox, copy email
├── assets/
│   ├── Muhammad-Zaryab-Khan-CV.pdf
│   └── fonts/                  # Self-hosted Space Grotesk WOFF2 (Regular/Medium/Bold)
├── images/
│   ├── profile.jpeg            # Original photograph (kept untouched)
│   └── profile-cutout.webp     # Optimized transparent portrait derived from the original
├── .nojekyll                   # Tells GitHub Pages to serve files as-is
└── README.md
```

## Deploying to GitHub Pages (free)

The site is a static one-page build with no backend, build step, paid API, or third-party runtime service. Every path is relative, so it works from a repository subpath (`https://<user>.github.io/<repo>/`) as well as a custom domain.

1. Create a public GitHub repository and push the contents of this folder (`index.html` must stay at the repository root).
2. In the repository, open **Settings → Pages**, set **Source** to **Deploy from a branch**, and choose `main` / `(root)`.
3. Save; GitHub Pages publishes the site at `https://<user>.github.io/<repo>/` after a minute or two.

Before or right after the first publish:

- Update `og:image` and `twitter:image` in `index.html` from the relative `images/profile.jpeg` to the full absolute URL (for example `https://<user>.github.io/<repo>/images/profile.jpeg`), and add matching `og:url` and `<link rel="canonical">` tags. Social crawlers require absolute image URLs; the final Pages URL is not known until the repository is created.
- No `CNAME` file is included. Add one only if you later use a custom domain.

The `.nojekyll` file is already included so GitHub Pages serves the files without Jekyll processing. Nothing has been deployed or published yet.

## Run Locally

The site works when opened directly (`file://`), but a local server is recommended so fonts and PDFs behave consistently:

```bash
cd zaryab-portfolio
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

Any static server works — for example `npx serve .` or the Live Server extension in VS Code.

## Editing Content

- **Text and sections:** edit `index.html`. Each section is wrapped in `<section id="...">` and linked from the header navigation.
- **Project modals:** each card button uses `data-project="vsr|waste|smartstore|insightforge"`; the matching `<dialog>` has `id="project-<name>"`. Keep the two in sync if you add a project.
- **Colors, spacing, typography:** all design tokens live at the top of `css/style.css` under `2. Design tokens`.
- **Navigation and links:** GitHub, LinkedIn, and email are used in the hero, contact section, and footer. Update them in `index.html` if they change.
- **CV:** replace `assets/Muhammad-Zaryab-Khan-CV.pdf` with an updated PDF of the same name. The hero's **Download CV** button already points there.

### Certifications

The Certifications section intentionally shows an honest empty state. Add entries only when a certification has genuinely been completed and can be verified. No placeholder or invented credentials are included.

### Photograph

`images/profile.jpeg` is the original photograph and is kept untouched as the `<picture>` fallback for the hero. `images/profile-cutout.webp` is an optimized transparent cutout derived from it (1022 × 1024, lossy WebP with alpha) and is used for the hero portrait and the lightbox. If the photo changes, regenerate the cutout and keep the original file intact.

## Contact

- Email: [zaryabkh132611@gmail.com](mailto:zaryabkh132611@gmail.com)
- GitHub: [github.com/zeeofficial01](https://github.com/zeeofficial01)
- LinkedIn: [linkedin.com/in/muhammad-zaryab-khan-a577b3418](https://www.linkedin.com/in/muhammad-zaryab-khan-a577b3418/)

## Notes

- No analytics, trackers, external CDNs, paid services, or third-party runtime requests are used.
- Space Grotesk is self-hosted as subset WOFF2 (Regular/Medium/Bold, SIL Open Font License); the unused Light weight was removed.
- Icons are inline SVG; project illustrations are hand-written SVG.
- The site is a single page with no routing, so it can be hosted on GitHub Pages, Netlify, or any static host as-is.
