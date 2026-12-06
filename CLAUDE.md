# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Raycast Community Japan brand site built with Astro 5.x, deployed to Cloudflare Pages. Static site generation with markdown-based content management.

- **Domain:** raycast.jp
- **Language:** Japanese

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production (outputs to dist/)
npm run preview   # Preview production build locally
npm run deploy    # Build and deploy to Cloudflare Pages
```

## Architecture

### Tech Stack
- **Framework:** Astro (static site generation, ESM module)
- **TypeScript:** Strict mode (extends astro/tsconfigs/strict)
- **Styling:** Plain CSS with CSS variables (no framework)
- **Deployment:** Cloudflare Pages via wrangler

### Directory Structure
```
src/
├── pages/           # Astro page routes
│   ├── index.astro  # Home page (hero, About, Team, Events, Places, Join — bilingual ja/en)
│   └── team/        # Team detail pages ([...slug].astro dynamic route)
├── layouts/
│   ├── BaseLayout.astro  # HTML structure, head/meta, fonts, analytics
│   └── MainLayout.astro  # Nav + footer wrapper for the sub pages
├── components/      # Reusable Astro components (SiteNav, SiteFooter)
├── content/         # Astro Content Collections (markdown)
│   ├── events/      # Event markdown files (not rendered at the moment; the home page timeline is a list in index.astro)
│   └── team/        # Team member markdown files (also feed the home page's Team section)
├── styles/
│   ├── global.css   # Design tokens, base styles, shared buttons; legacy variables for the team detail pages
│   ├── nav.css      # Floating nav
│   ├── footer.css   # Footer
│   └── home.css     # Home page sections
└── content.config.ts # Content Collections schema definitions
```

`/about`, `/team` and `/events` redirect to `/#about`, `/#team` and `/#events` (see `astro.config.mjs`).

### Layout Hierarchy
```
BaseLayout → MainLayout → Page Components
```

### Content Collections
Events and team members are managed via Astro Content Collections with markdown files:
- **Events:** title, date, location, description, photos, tweets, blogPosts, connpassUrl
- **Team:** name, role, bio, avatar, social links, contributions timeline

### CSS Architecture
- Dark theme; design tokens (colors, shadows, fonts) are CSS custom properties in `global.css` `:root`
- Home page, nav and footer use plain global CSS files in `src/styles/` (the home page script builds DOM, so the styles are not scoped)
- Sub pages (team detail) keep scoped `<style>` tags and the older `--color-*` / `--spacing-*` variables, remapped to the dark palette
- Bilingual text on the home page: `data-l="ja"` / `data-l="en"` inside `.both-languages`; the current language is `<html data-lang>`
- Fonts from Google Fonts: Inter, Noto Sans JP, IBM Plex Mono

## Key Files

- `astro.config.mjs` - Astro configuration (site URL, output mode)
- `wrangler.jsonc` - Cloudflare Pages deployment config
- `content.config.ts` - Content Collections schema
- `concept.md` - Community concept/mission documentation (Japanese)
- `site_spec.md` - Detailed site specification and requirements

## Specialized Agents

Pre-configured agents available in `.claude/agents/`:
- **frontend-web-engineer** - UI/component implementation
- **qa-build-lint-engineer** - Build verification, quality checks
- **security-engineer** - Security vulnerability review
