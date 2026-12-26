# Elements X-Sports

A responsive, WCAG-accessible extreme sports website exploring four elemental disciplines: **Water**, **Earth**, **Air**, and **Snow**. Built with semantic HTML5, modern CSS3, and vanilla JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## Live Demo

- **GitHub Pages:** [https://kaleman60.github.io/elements-xsports/](https://kaleman60.github.io/elements-xsports/)

*(Update the URL above if you chose a different repository name.)*

## Overview & Pages

1. **Home (`index.html`)** — Hero showcase with animated metrics, live telemetry ticker, elemental discipline cards with thematic hover effects, and core platform pillars.
2. **Sports (`sports.html`)** — Filterable catalog covering Big-Wave Surfing, Skateboarding, Paragliding, and Snowboarding, including equipment specs, a Discipline Demand Matrix, and an element-coded technical glossary.
3. **Events (`events.html`)** — Live countdown banner for the Nazaré Big Wave Challenge, 2026 global tour schedule table, Hall of Fame legends, and an accessible Quick-View lightbox modal.
4. **Contact (`contact.html`)** — Regional field hubs, department cards, validated inquiry form (with element selector pills, live character counter, and consent check), contributor & safety FAQ accordion, and official federation links.

## Key Features

- **Dark Midnight Blue Design System:** Consistent slate palette (`#0b0f14`, `#111720`) paired with muted elemental accents (Water `#2dd4bf`, Earth `#d97706`, Air `#818cf8`, Snow `#cbd5e1`).
- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports with an accessible slide-out navigation drawer.
- **Interactive UI:** Mouse-tracking card spotlight effect, scroll-reveal animations (`IntersectionObserver`), circular scroll-progress orb (`scrollOrb`), live countdown timer, and dynamic discipline filtering.
- **Accessibility (WCAG):** Semantic landmarks, skip-to-content link, keyboard-navigable controls (`Escape` closes menus and modals), ARIA states (`aria-expanded`, `aria-pressed`, `aria-invalid`, `role="alert"`), and `prefers-reduced-motion` support.

## Project Structure

```text
elements-xsports/
├── index.html
├── sports.html
├── events.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── Images/
└── README.md
