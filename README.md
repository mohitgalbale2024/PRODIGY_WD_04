# Task-04 — Personal Portfolio Website

A clean, editorial-style personal portfolio built entirely with vanilla HTML, CSS, and JavaScript — created as part of the web-development internship (Task 04).

---

## Live Sections

| # | Section | What's Inside |
|---|---------|---------------|
| 1 | **Home** | Animated hero, profile photo, role badge, CTA buttons |
| 2 | **About** | Bio paragraphs, education card, two experience cards |
| 3 | **Skills** | 8 animated progress bars (Front-End + Tools/Back-End) |
| 4 | **Projects** | 3 project cards with tags, descriptions, and links |
| 5 | **Contact** | Info rows, social icons, functional demo form |

---

## Features

- **Fixed navigation** — transparent on top, frosted-white on scroll; active link tracks current section.
- **Mobile menu** — hamburger button with X-toggle animation; full-height slide-in panel.
- **Skill bars** — fill animation triggered only when the bar scrolls into view (IntersectionObserver).
- **Scroll-reveal** — project cards appear with a staggered cascade; About & Contact blocks fade up.
- **Contact form** — demo submit shows a success message for 3 s then resets (no backend needed).
- **Placeholder profile image** — a styled JPEG in `images/profile.jpg`; simply swap the file.
- **Zero dependencies** — no frameworks, no libraries, no build step.

---

## Folder Structure

```
Task-04-Personal-Portfolio/
├── index.html          ← page markup (all 5 sections)
├── css/
│   └── style.css       ← styles, layout, animations, breakpoints
├── js/
│   └── script.js       ← nav scroll, skill bars, reveals, form
├── images/
│   └── profile.jpg     ← placeholder photo (replace with your own)
└── README.md           ← this file
```

---

## How to Run

1. Download or clone this folder.
2. Open `index.html` in any modern browser.
3. No server or build step required.

---

## Customisation Checklist

Before submitting as your own portfolio, update these placeholder values:

| What | Where |
|------|-------|
| Name & initials | `index.html` → `.nav-logo` and `.hero-title` |
| Profile photo | Replace `images/profile.jpg` |
| Bio text | `#about` section paragraphs |
| Education / Experience | `.timeline-card` blocks |
| Skills & percentages | `.skill-item` blocks + `data-width` |
| Project details | `.project-card` blocks |
| Email, phone, location | `#contact` `.info-row` elements |
| Social links | `href="#"` on `.social-link` anchors |

---

## Submission Checklist

- [x] Home page with headline, profile photo, bio
- [x] About section (background, education, experience)
- [x] Skills section with animated progress bars
- [x] Projects section (3 sample projects)
- [x] Contact section (email, socials, form)
- [x] Fixed & responsive navigation
- [x] Smooth scrolling between sections
- [x] Mobile-friendly at 900 px and 600 px breakpoints
- [x] Comments in HTML, CSS, and JavaScript
- [x] Beginner-friendly code structure
- [x] Correct folder layout (`css/`, `js/`, `images/`)
- [x] GitHub-ready & zip-ready
