# PregnancyPal Docs — Project Instructions

**Last Updated**: 2026-12-02. **Next routine context review**: 2026-12-20.

Public user documentation site for **PregnancyPal** (the maternal-wellness app). This repo is a public, indexable documentation surface for the product — the app's own source lives in a separate private repository.

## Task Speed Over Docs (IRON-SOLID — BEHAVIORAL)

Finish the real task fast + correctly FIRST; docs/trackers/sync are a footnote (≤~20% of effort) — never let recording outpace the fix. HARD STOP when doc work outpaces the change → ship, then ONE line if anything. No new summary/status/completion files unless asked; edit/delete over add; delete stale docs. Full rule: `~/.claude/CLAUDE.md`. (Est. 2026-06-19)

---

This public docs repository is nested under `pregnancypal-root/` and is published by hand to GitHub Pages. It describes the rebuilt app (live 2026-11-07, Supabase); the words come from the app's own catalogues, and old addresses redirect through `plugin-client-redirects`; technical docs and links must remain factual. The workspace fleet tracker records the 30-day context pass and local build/browser verification.

**Docs maintenance (2026-12-02):** Supported packages are current (no GitHub Actions: the site is built and published by hand); immutable install, typecheck, production build, and controlled Chrome desktop/mobile checks pass. Push the verified build to `gh-pages` after `main`. See `docs/PACKAGES.md`.

## What this project is

- **Type**: Documentation / knowledge-base site (Docusaurus 3).
- **Stack**: Docusaurus `3.10.2` (preset-classic + theme-mermaid), React `19.3.x`, TypeScript `~6.0`, MDX 3, Yarn `4.19.0` (Berry, `node-modules` linker).
- **Live URL**: https://pregnancypal-docs.aoneahsan.com
- **Documents the app**: https://pregnancypal.aoneahsan.com (Capacitor app id `com.aoneahsan.pregnancypal`).
- **Deploy**: by hand. `yarn build`, then commit `build/` plus an empty `.nojekyll` to the `gh-pages` branch from a checkout in the workspace `temp/` and push it through remote `o` (`docusaurus deploy` needs a remote named `origin`, which the fleet doesn't use). No GitHub Actions. The custom domain is `pregnancypal-docs.aoneahsan.com`.
- **License**: MIT (documentation content).
- **Dev port**: `5946` (`yarn start` / `yarn serve`).

> This is a docs site — there are **no Capacitor/store identifiers of its own** (those belong to the parent app). It carries no auth, no Firestore, no forms.

---

## Repo / git note (IMPORTANT for maintainers)

This project has **its own public GitHub repo**: `github.com/aoneahsan/pregnancy-pal-docs` (remote name `o`, branch `main`). Commit + push directly here (one commit per prompt, then `git push origin main`). It is a standalone repo — not a submodule/gitlink of `01-code`. (Created 2026-06-08; flipped **public** 2026-06-23 per the fleet docs-public policy — docs sites are public for free GitHub Pages; the app's code repo stays private.)

---

## Commands

```bash
yarn install          # reconcile deps
yarn start            # local dev server on :5946 (DO NOT run in agent sessions)
yarn typecheck        # tsc --noEmit
yarn build            # docusaurus build → ./build
yarn serve            # preview built site on :5946 (DO NOT run in agent sessions)
```

`onBrokenLinks: 'throw'`. All content batches (1–11) are written (2026-06-23): getting-started, pregnancy tracking, tools, vitals, wellness, diet & appointments, period/fertility/community, notifications/content/reporting, account/settings, mobile/extension, and help/legal/glossary — 68 doc pages, building with **zero broken links**. Keep new pages to the established per-page pattern (definition-first intro → use cases → how-to → examples → tips → FAQ → "what this does NOT do" → related) with `last_update` + author footer.

---

## SEO / AEO (already shipped)

- `static/robots.txt` — explicit allowlist for Googlebot, Bingbot, GPTBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Applebot, YandexBot, DuckDuckBot.
- `static/llms.txt` — llmstxt.org format overview + key URLs.
- `static/humans.txt`, `sitemap.xml` (auto, `changefreq: weekly`).
- JSON-LD in `docusaurus.config.ts`: `WebSite`, `Organization`, `SoftwareApplication` (free `HealthApplication`).
- Per-page front-matter: distinct title, meta description, keywords, tags, `last_update`, OG image.
- Content pattern per feature page: **definition-first intro → use cases → step-by-step → examples → tips → FAQ → "what this does NOT do" honest-framing block → related links**. Keep this pattern for every new page.

Diagnostic + fix playbook: `~/.claude/rules/seo-aeo-ranking.md`. Last applied: 2026-05-29.

---

## Honesty rule (content)

PregnancyPal is a **tracking/organization companion — NOT a substitute for prenatal care**, does **not diagnose**, does **not alert** the user to call a provider, and does **not predict outcomes**. Every clinical-adjacent page must keep an explicit "what this does NOT do" section. Never add fabricated medical claims, statistics, or outcome guarantees.

---

## Portfolio Info File — Weekly Update Rule
- Canonical portfolio info file: `/home/ahsan/Documents/ahsan-notebook/static/assets/personal/projects-info-as-portfolio-item/apps/PREGNANCY-PAL-DOCS_portfolio-info_2026-05-29.md`
- Update at least once per week (and on any material change). Keep the last-updated date in the filename.
- Keep a max-10-entry update history inside the file. On each refresh: prepend today's row, delete the previous dated file, write the new one.
- Tracker: `/home/ahsan/Documents/01-code/docs/tracking/portfolio-info-files-update-tracker.json`
- Last applied: 2026-05-29

---

## Package Manager Hierarchy: nvm → npm (global) → yarn (local) (IRON-SOLID)

Three tiers, each tool ONLY for its tier — for the best, most reproducible dev results:
- **`nvm`** → install/update Node.js (which bundles `npm`): `nvm install --lts`. Use nvm to get/update `npm` itself.
- **`npm`** → ALL global packages: `npm install -g yarn` (install yarn globally if missing) + `npm install -g <pkg>` (every other global CLI).
- **`yarn`** → ALL local project work: `yarn`, `yarn add <pkg>`, `yarn add -D <pkg>` inside the project.

❌ NEVER use `npm`/`pnpm` for LOCAL installs. NEVER use `pnpm` at all. ✅ Only `yarn.lock` in the project — delete `package-lock.json` and `pnpm-lock.yaml`.

---

## Package Upgrades: Use `npm-check-updates`
For dependency upgrades use `npx -y npm-check-updates -u && yarn install` (latest STABLE), NOT `yarn upgrade --latest`. Full rule in global `~/.claude/CLAUDE.md`. Last applied: 2026-12-02 (Docusaurus 3.10.2 / React 19.3 / TypeScript 6.0.3; Node 26.14 / Yarn 4.19).

---

## Share Feature — Web + Mobile Contract (IRON-SOLID)

All user-facing "share" actions follow the global contract: **web** (any browser, incl. mobile web) opens an in-app `WebShareModal` — a social grid (X, Facebook, LinkedIn, WhatsApp, Telegram, Reddit, Email web-intents) + a copy-link button; **native** (Capacitor) uses the OS share sheet via `@capacitor/share`. The web-vs-native split is decided at button-click via `Capacitor.isNativePlatform()`. ❌ Never use `navigator.share` as the primary web path with a silent clipboard fallback. **Full spec: `~/.claude/rules/share-feature.md`.**

---

## Gitignore Hygiene (IRON-SOLID)
`.gitignore` stays current with the project structure — ignore only recoverable artifacts (build/`dist`/`www`/`node_modules`/logs/caches/IDE), never lose source. Custom rules always present: `*.ignore.*`, `project-record-ignore/`. This is a **PUBLIC** repo -> secrets/`.env`/keystores are NEVER tracked.
Full rule + private/public protocol: `~/.claude/rules/project-config.md`.
Gitignore Last Verified: 2026-06-24

---

## CLAUDE.md ↔ AGENTS.md sync

Every rule here is mirrored in `AGENTS.md`. Update one → update the other.

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-20 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
| 2026-12-21 | "DEPLOY THE ABOUT-DEVELOPER PAGES AS EACH FINISHES, I APPROVE" | The `/about-developer` pages (website and docs) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, #5), from `docs/OWNER-VISION.md` and the dated project history | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
