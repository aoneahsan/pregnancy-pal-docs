# Search-console fix log — pregnancy-pal-docs

Fixed path in every repo (`aoneahsan-cccs-search-issue-remediation`). Newest first. Not published: excluded in
`docusaurus.config.ts`. The audit session retests with the commands under **Retest**.

## pregnancy-pal-docs#1 — URL-level indexing + AEO fix list · 2026-11-27 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: boxes 1, 5 and 6 live-verified, google-pending (commit `4a1bfce`, gh-pages `18d969f`, IndexNow 200); 2, 3 and 7
Pending; 4 answered by owner law. Live 2026-11-27: `/docs/white-label` → 301 to `/docs/white-label/` (200, one
slashed canonical); `/docs/tags/developers/` → refresh `/docs/developers/`; 0 unslashed URLs in `sitemap.xml`. Push
output: `remote: Bypassed rule violations for refs/heads/main` (owner bypass of the repo ruleset).
`yarn build` ends with `yarn seo:contract` (`plugins/seo-contract.ts`), which failed on a planted second meta
description on `/docs/white-label/`, then passed. Rendered at 1440.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| 1 · `/docs/white-label/` 404 | P26 | `trailingSlash: false` wrote `page.html`; GitHub Pages 404s the slashed form | `docusaurus.config.ts` `trailingSlash: true` (every page `<route>/index.html`; `/x` 301s to `/x/`) | fails on any `x.html` page, unslashed canonical or sitemap URL | see Retest |
| 5 · 7 tag pages crawled, not indexed | P32 | tags only filed the developer and white-label pages the sidebar already groups | tags removed from 14 docs; `/docs/tags/*` redirect to `/docs/developers/` or `/docs/white-label/` (`plugins/seo-redirects.ts`). Not noindexed (owner law) | each redirect and its target checked | see Retest |
| 6 · feeds / llms.txt / sitemap | P33 | machine files; this host has no `.md` mirrors | none needed | — | — |
| 4 · white-label pages | P32 | audit asked for noindex | overruled (owner, 2026-11-27: public pages are never noindexed). The pages are already Pregnancy-Pal-specific (who it suits: clinics, maternity practices, employers; what the record holds), not fleet boilerplate | contract: one description, no noindex | — |

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| 3 · 9 compare pages | they already carry dated, sourced specifics, but were last checked 2026-11-07, past the 14-day refresh | `/comparison-hub` refresh (aoneahsan-ccca-comparison-hub) | re-read every competitor's own pages; update prices and dates |
| 2 · docs home not indexed | needs a stronger above-the-fold angle; reader-facing copy goes through the Story Bible | content pass | unique home copy plus links in from the app and the aoneahsan.com project page |
| 7 · 12 other pages | quality and authority signal | content pass | a unique angle per page; two inbound links each |
| Google re-crawl and Validate fix | console | daily audit | Validate fix |

### Retest

```bash
H=https://pregnancypal-docs.aoneahsan.com
printf '%s\n' "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' $H/docs/white-label)" "$(curl -s -o /dev/null -w '%{http_code}' $H/docs/white-label/)"   # 301 → slashed; 200
curl -s "$H/docs/tags/developers/" | grep -o 'http-equiv="refresh"[^>]*'   # → /docs/developers/
curl -s "$H/sitemap.xml" | grep -oE '<loc>[^<]*</loc>' | grep -vc '/</loc>'   # 0
```
