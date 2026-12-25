# Jayant Nishad — Portfolio Website

A clean, minimal portfolio for a Java / Spring Boot backend engineer.
Built with pure HTML, CSS, and light vanilla JavaScript — no frameworks, no build step.

**Content is populated from Jayant's resume:** SmartStream Technologies experience, Code Shield,
Project Dashboard, Smart Fees, Case Manager, CDAC & GEC Raipur education, certifications, and
contact details (GitHub, LinkedIn, email, phone).

## Structure

```
PF/
├── index.html                     # Single-page site (Hero, About, Skills, Experience, Projects, Contact)
├── style.css                      # Design tokens + section modules + responsive + reduced-motion
├── main.js                        # Small modules: nav, typing, scroll reveal, active nav, misc
├── assets/
│   └── resume.pdf                 # ← add your resume PDF here (used by "Download Resume")
├── Plan.md                        # Implementation plan
└── README.md
```

## Run locally

No build step needed — just open `index.html` in a browser. For an experience closest to
GitHub Pages (and so fonts/CDN scripts load normally), you can serve the folder:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

## Still to do

- [ ] Add `assets/resume.pdf` (linked from the "Download Resume" button)
- [ ] Project cards currently link their GitHub icon to `https://github.com/JayantNishad`; swap in individual repo URLs whenever the projects are public
- [ ] Colours live in `:root` custom properties at the top of `style.css` (`--color-accent` etc.)

Live URL: https://jayantnishad.github.io/Protfolio/

## Features

- Sticky navigation with active-section highlighting, hover underline, and mobile hamburger menu
- Hero typing effect via Typed.js (CDN, with static fallback if it fails to load)
- Scroll-entrance animations with `IntersectionObserver` (fades/slides in, staggered)
- Categorized skill tags grouped by area — no percentages or proficiency ratings
- Alternating timeline on desktop, single-column on mobile
- Responsive project card grid with hover lift, shadow, and accent top bar
- Inline SVG social icons with colour-fill hover animation
- Respects `prefers-reduced-motion`; skip link, focus styles, and semantic landmarks

## Deploy to GitHub Pages

1. `git init`, commit all files.
2. Create a GitHub repository and push to `main`.
3. Repo **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.
4. Your site will be live at `https://<username>.github.io/<repo>/` — add that URL to the
   README and to the `og:url` meta tag.

> Tip: name the repo `<username>.github.io` if you want the site at `https://<username>.github.io/`.
