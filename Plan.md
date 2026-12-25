Implementation Plan - Modern Portfolio Website
Problem Statement
Build a clean, minimal, professional portfolio website for a Java/Spring Boot microservices developer that showcases skills, experience, and projects with rich animations, deployable for free via GitHub Pages.

Requirements
Sections: Hero, About, Skills, Experience, Projects, Contact
Stack: Pure HTML, CSS, and light JavaScript (no frameworks, no build tools)
Assets: Profile photo + downloadable resume PDF provided by user
Projects: 3–4 cards with title, description, tech tags, and GitHub link
Contact: Social links (GitHub, LinkedIn, email mailto)
Style: Clean/minimal, white/light base, accent color TBD (recommended: a sharp indigo/blue — professional yet modern for a backend dev)
Animations: Typing effect on hero, scroll-entrance animations, skill progress bars, mobile nav toggle
Deployment: GitHub Pages (free, no backend needed, suits static HTML/CSS/JS perfectly)
Background
GitHub Pages serves static files directly from a repo — zero config, free custom domain support via CNAME
Formspree is not needed since contact is social-links only
CSS custom properties (variables) will keep the color theme consistent and easy to tweak
Intersection Observer API (vanilla JS) handles scroll-entrance animations without any library
Typed.js (CDN, ~13kb) handles the hero typing effect cleanly
Google Fonts (CDN) for typography — Inter for body, a mono font for code-flavored accents
No npm, no bundler — just files the browser runs directly
Proposed Solution
A single-page application (index.html) with one CSS file (style.css) and one JS file (main.js), organized in a clean folder structure. Each section is a full-width block. A sticky top nav highlights the active section on scroll. The site is fully responsive down to mobile.

Folder structure:


PF/
├── index.html
├── style.css
├── main.js
├── assets/
│   ├── profile.jpg       ← user provides
│   └── resume.pdf        ← user provides
└── README.md
Color palette (recommended):

Background: #ffffff / #f8f9fa
Text: #1a1a2e
Accent: #4f46e5 (indigo) — sharp, modern, suits a backend engineer
Accent light: #eef2ff
Mono font accents: #6366f1
Architecture Diagram
mermaid

Task Breakdown
Task 1: Project scaffold and base styles

Create the folder structure: PF/, assets/, index.html, style.css, main.js, README.md
Set up CSS custom properties for the full color palette, typography scale, spacing, and breakpoints
Add a CSS reset and global base styles (box-sizing, font, smooth scroll)
Add a placeholder <main> with one dummy section to verify styles load correctly
Demo: Opening index.html in a browser shows a blank white page with correct font and no layout errors
Task 2: Sticky navigation bar

Build the <nav> with logo/name on the left and links (About, Skills, Experience, Projects, Contact) on the right
Style it: white background, subtle bottom border, links with hover underline animation using CSS
Add hamburger menu button (hidden on desktop, visible on mobile)
Wire JS: toggle mobile menu open/close on hamburger click, close on link click
Demo: Nav renders on desktop and collapses to a hamburger on mobile; menu opens/closes correctly
Task 3: Hero section

Build the Hero layout: left side has greeting, name, animated role title, tagline, two CTA buttons (GitHub, Download Resume); right side has profile photo in a styled frame
Integrate Typed.js via CDN to cycle through roles: "Java Developer", "Spring Boot Engineer", "Microservices Architect"
Add entrance animation (fade-in + slide-up) on page load via CSS keyframes
Link the Download Resume button to 
resume.pdf
Demo: Hero loads with typing animation cycling roles, photo displays, both CTA buttons work
Task 4: About section

Build a two-column layout: short bio paragraph on the left, a stats/highlights grid on the right (e.g. years of experience, projects delivered, technologies used)
Add scroll-entrance animation using Intersection Observer (fade in from bottom when section enters viewport)
Demo: Scrolling to About triggers the fade-in animation; content is readable and well-spaced
Task 5: Skills section

Build skill categories: Languages (Java, SQL), Frameworks (Spring Boot, Spring Cloud, Hibernate), Tools (Docker, Kubernetes, Kafka, RabbitMQ, Git, Maven), Cloud (AWS/GCP/Azure — whichever applies)
Each skill displayed as a labeled progress bar; bars animate from 0% to target width when section scrolls into view via Intersection Observer
Demo: Scrolling to Skills shows bars animating to their proficiency levels
Task 6: Experience section

Build a vertical timeline layout with alternating left/right cards (or single-column on mobile)
Each card: company name, role title, date range, bullet points of responsibilities/achievements
Scroll-entrance animation per card (slide in from left or right alternately)
Demo: Timeline renders correctly on desktop and stacks cleanly on mobile with staggered entrance animations
Task 7: Projects section

Build a responsive 3-column card grid (collapses to 1 on mobile)
Each card: project title, short description, tech tag pills (e.g. Spring Boot, Kafka, Docker), GitHub icon link
Add hover effect: card lifts with box-shadow and accent border on top
Scroll-entrance animation for the card grid
Demo: 3–4 project cards display in a grid; hovering a card shows lift effect; GitHub link opens correctly
Task 8: Contact section and footer

Build Contact section: short "get in touch" message, row of large social icon links (GitHub, LinkedIn, Email mailto)
Use SVG icons (inline or via a free icon CDN like Iconify) for GitHub, LinkedIn, Email
Add hover color-fill animation on each icon
Build the footer: name, copyright year, "Built with HTML & CSS" note
Demo: All social links open in a new tab to the correct URLs; footer displays at the bottom of the page
Task 9: Polish, responsiveness, and performance

Audit all sections at 320px, 768px, and 1280px widths and fix any layout breaks
Add active class to nav links based on scroll position using Intersection Observer on each section
Add prefers-reduced-motion media query to disable animations for accessibility
Optimize profile photo (compress to <200kb), add alt text to all images
Add <meta> tags: description, Open Graph (title, image, URL) for social sharing previews
Demo: Site works cleanly at all screen sizes; nav highlights current section on scroll; Lighthouse score ≥ 90 on Performance and Accessibility
Task 10: GitHub Pages deployment

Initialize a Git repo in PF/, commit all files
Create a GitHub repository and push
Enable GitHub Pages from repo settings (source: main branch, root folder)
Verify the live URL (https://<username>.github.io/<repo>/) loads correctly
Add the live URL to the README.md
Demo: Portfolio is live and publicly accessible at the GitHub Pages URL