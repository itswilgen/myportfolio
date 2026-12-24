# AGENTS.md: Rules for AI agents in this project

## What this is
The portfolio of Wilgen Rivas, a full-stack developer.
**Reader:** companies hiring a software engineer.
**Job of the site:** show what he built, that it works, and how he thinks. Proof, not claims.

## Read first
| File | What it holds |
|---|---|
| `docs/UI_SPEC.md` | The approved current look, and the quality rules for changing it |
| `docs/SECURITY.md` | Security and privacy rules every change must meet |
| `README.md` | Local setup, Supabase and Vercel |

## Stack
React 18, Vite 8, Tailwind CSS 3, React Router 7, GSAP, Lucide icons. JavaScript (JSX).
Hosted on Vercel. Supabase powers the private admin only. The public site never contacts it.

## Code map
| Path | What lives there |
|---|---|
| `src/data/` | Profile, projects and skills content. The only source for public pages |
| `src/services/contentService.js` | Public projects from the code, and row mappers for the admin |
| `src/test/` | Test setup (the database is always down) and checks for site files and headers |
| `src/pages/` | Home, project detail, not found, admin pages |
| `src/components/sections/` | Homepage sections |
| `src/styles/site.css` | Color tokens and component styles |
| `supabase/migrations/` | Tables, private buckets, row-level security |

## Content rules
1. **Every claim needs proof** on the site: a live link, a number that was measured, a screenshot, or code.
2. No skill percentages. Each skill names the project that used it.
3. State the real status of a project (live, in progress, pilot not started). Never round up.
4. State Wilgen's own role. Credit teammates.
5. No invented numbers, clients, reviews or logos.
6. No empty sections. A section appears only when it has real content.
7. Plain words. Avoid "battle-tested", "seamless", "cutting-edge", "scalable" and similar filler.

## Code rules
- Public pages must work when Supabase is missing or down.
- Colors, type, radius and motion come from tokens. No raw hex in components.
- Follow the existing structure. Remove code that a change leaves unused.
- One change per branch. Never commit to `main` directly, and commit only when Wilgen asks.

## Checks
```bash
npm test
npm run lint
npm run build
npm audit --registry=https://registry.npmjs.org
```
`npm run preview` sends the same security headers as the live site.

## Done means
- Tests were written first, failed, and now pass. Lint and build pass.
- Looked at in a browser at 375, 768 and 1440 px, in light and dark, with no console errors.
- Works with the keyboard and with reduced motion.
- Wilgen has tried it and approved it.
