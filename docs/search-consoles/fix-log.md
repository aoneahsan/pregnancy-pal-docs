# Search-console fix log — pregnancy-pal-docs

Fixed path in every repo (`aoneahsan-cccs-search-issue-remediation`). Newest first. Not published: excluded in
`docusaurus.config.ts`. The audit session retests with the commands under **Retest**.

## pregnancy-pal-docs#1: home, compare, white-label and guide pages · 2026-12-20

Status: done in source and in built output. Live proof: live 2026-12-20 (`eb2e0fa`, gh-pages `bd2cd32b`).

`yarn build` still ends with `yarn seo:contract`. It now also reads each page with `plugins/page-contract.ts`
(`contentProblems`, line 115, called at `plugins/seo-contract.ts:102`): title of 70 characters or fewer, titles and descriptions
unique, one `h1`, the publisher data and the three plan prices, every FAQPage question visible on its page, our links
followed and everyone else's `nofollow`, the product band complete and before the footer, the project page link, and
500 words on the home page. Its first run failed on one real fault, a 72-character title on
`/docs/developers/assistants/`. 19 planted defects were each refused, then the clean build passed.

| Box | What was wrong | Fix | Live proof |
|---|---|---|---|
| Home, and (A) | a hero and six cards, 1 `h1` outside `<main>` | `src/pages/index.tsx`, `src/components/HomeGuide/index.tsx:27`: introduction, Start here (5 steps), Popular guides (12), 5 questions with FAQPage, visible date | live 2026-12-20 (`eb2e0fa`, gh-pages `bd2cd32b`) |
| 9 compare pages | one template with the app name changed | `docs/compare/{index,flo,huckleberry,nurture,ovia,pregnancy-plus,stardust,the-bump,what-to-expect}.md`: each has its own sections, prices and moving steps. Nothing new was read from the other apps, so "Last checked November 7, 2026" stays | live 2026-12-20 (`eb2e0fa`, gh-pages `bd2cd32b`) |
| 4 white-label pages | short, and close to pages for other products | `docs/white-label/{faq,setup,updates,verify}.md`: a first-day check, a renewal table, what to do after each answer, ten questions | live 2026-12-20 (`eb2e0fa`, gh-pages `bd2cd32b`) |
| 12 other pages | a few lines each, few links in | `docs/care/{food,speak,suggestions}.md`, `docs/getting-started/today.md`, `docs/help/{contact,faq,offline-and-updates}.md`, `docs/plans.md`, `docs/record/{baby,cycle,medication,visits}.md`: rewritten, each linked from at least two other pages | live 2026-12-20 (`eb2e0fa`, gh-pages `bd2cd32b`) |
| (B) More from Zaions | no link to our other products | `src/components/MoreFromZaions/index.tsx`, placed before the footer at `src/theme/Footer/index.tsx:13`; `/ecosystem/` (`src/pages/ecosystem.tsx`); footer link to the project page (`docusaurus.config.ts:272`) | live 2026-12-20 (`eb2e0fa`, gh-pages `bd2cd32b`) |

Also fixed: a search action pointing at a `/search` page that doesn't exist, an app price of 0 for every plan
(`src/data/publisher.ts` now has all three, used at `docusaurus.config.ts:192`), a share image that was never in `static/img`, an empty footer column, the
missing Speak page in `src/pages/doc-list.json`, unslashed addresses in `static/llms.txt` and `static/feed.xml`, and a
partner page that didn't say which four parts a partner can see (`docs/record/partner.md`).

### Pending

| What | Why not done | Next action |
|---|---|---|
| Fresh prices for the other apps | last checked 2026-11-07, past the 14-day refresh | read every app's own page again, then change facts and dates together |
| Light, dark and phone check | needs a browser | look at `/`, `/ecosystem/` and `/docs/compare/flo/` at 390 and 1440 |
| Google re-crawl and Validate fix | needs the console | after the deploy |

### Retest

```bash
H=https://pregnancypal-docs.aoneahsan.com
for p in / /ecosystem/ /docs/compare/flo/ /docs/white-label/verify/ /docs/care/food/; do curl -s -o /dev/null -w "%{http_code} $p\n" $H$p; done   # 200
curl -s $H/ | grep -c 'FAQPage'                  # 1
curl -s $H/ | grep -c 'id="\?more-from-zaions'   # 1
curl -s $H/docs/plans/ | grep -c 'projects/com.aoneahsan.pregnancypal'   # 1
```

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
