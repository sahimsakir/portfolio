# Sahim Sakir — Portfolio

A premium, dark-themed portfolio built with React 19, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing content

All content lives in `src/data/`. Entries marked `draft: true` are never shown on the site.

| To do | Location | Notes |
|---|---|---|
| Publish projects | `src/data/resume.ts` → `allProjects` | Two drafts remain (Ad Analytics Platform, Infrastructure-as-Code Toolkit). Replace the placeholder text, then delete the `draft` line |
| Publish blog posts | `src/data/blog.ts` → `allPosts` | Same as projects. Also add each post's URL to `public/sitemap.xml` |
| Certification issuers | `src/data/resume.ts` → `certifications` | "Certified DevOps Engineering", "The Ideas Challenge" and "Cyber Crime Awareness Program" have no `issuer` yet |
| Stats | `src/data/resume.ts` → `achievements` | Update as they change |
| Share image | `public/og-cover.svg` | Export to `public/og-cover.png` (1200×630) after editing; the PNG is what gets shared |

### Contact form

Copy `.env.example` to `.env.local` and fill in your [EmailJS](https://emailjs.com) IDs (set the same
variables on your host, then rebuild). The template receives `from_name`, `from_email`, `subject` and
`message`. Until this is configured, the form opens the visitor's email app with the message filled in.

### Hosting

This is a single-page app, so the host must serve `index.html` for unknown paths, or direct links to
`/blog/...` will return a 404. For Nginx:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS · Framer Motion · React Router · React Hook Form ·
EmailJS · Lucide Icons · React Icons (brand marks) · General Sans + JetBrains Mono

## Project structure

```
src/
 ├── assets/        static images
 ├── components/
 │   ├── common/    Loader, SEO, ScrollToTop, ErrorBoundary, etc.
 │   ├── layout/    Header, Footer, Layout
 │   ├── sections/  Hero, About, Skills, Experience, Projects, etc.
 │   └── ui/        Button, Card, Badge, SectionHeading
 ├── pages/         Home, Blog, BlogPostPage, NotFound
 ├── hooks/         useScrollProgress, useMousePosition, useActiveSection, useDialog
 ├── context/       ThemeContext (dark/light)
 ├── animations/    Framer Motion variants
 ├── data/          resume.ts — single source of truth for all content
 ├── constants/     nav links, site URL, EmailJS config
 ├── services/      emailService.ts
 └── types/         shared TypeScript interfaces
```

## Design notes

Redesigned around Linear / Raycast / Vercel-style product aesthetics: near-black canvas
(`#0A0A0C`), an indigo → cyan gradient accent (`#6366F1` → `#22D3EE`), refined glassmorphism
cards with a subtle hover-lift, and General Sans (display/body) paired with JetBrains Mono
(labels, code, technical values). A light mode toggle is available in the header.

Signature motifs:
- **kbd-style section labels** — small pulsing dot + tracked uppercase text, replacing generic section headers
- **Percentage-based skills dashboard** — animated circular rings for featured skills, animated linear bars for the full category breakdown
- **Engineer-themed preloader** — a simulated build pipeline (`git commit` → `npm install` → compile → test → deploy → ✓) instead of a generic spinner; plays once per browser session
- **Rotating hero titles** + floating tech-stack icons + a live "status card" mockup in place of a literal terminal window
- Ripple micro-interaction on primary buttons, hover-lift on every card, image zoom on project thumbnails

