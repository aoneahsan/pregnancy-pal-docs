# Package currency — Pregnancy Pal Docs

Checked 2026-12-02 against the stable npm registry. Docusaurus 3.10.2,
React 19.3.1, MDX 3.1.1 and the other direct runtime packages are current.
This repository uses Node 26.14.0, Yarn 4.19.0, and `@types/react` 19.3.3.
The lockfile resolves the current `caniuse-lite` database and the newest
compatible transitive releases. `qs` 6.17.1 is resolved explicitly because
Express 4.22.2 still asks for the vulnerable `~6.15.1` line. Remove that
resolution when its upstream range accepts the fixed release.

TypeScript remains at `~6.0.3` under the fleet's measured TypeScript 7
toolchain hold. Recheck when the project's Docusaurus and typed tooling gates
support TypeScript 7; retain typecheck and the existing build checks until then.

`yarn install --immutable` reports peer warnings inside the Docusaurus and
Algolia dependency graph. The direct package graph is current, and `yarn
typecheck` and `yarn build` remain the release gates. The build also rejects
the checkout's absolute path in public JavaScript bundles.

The recursive audit still reports 28 advisory records: 3 critical, 21 high,
3 moderate and 1 low, all in five transitive build or development packages:
`serialize-javascript` 6.0.2 (copy-webpack-plugin), `tar` 7.5.24 (node-gyp),
`tinypool` 1.1.1 (Docusaurus), `uuid` 8.3.2 and `websocket-driver` 0.7.5
(SockJS). Their parents constrain newer major releases. They do not run in
the published static site. Recheck at the next Docusaurus, webpack and
node-gyp release; update the parent packages and remove the `qs` resolution
once their declared ranges incorporate the fixes. Keep the audit visible;
do not force incompatible transitive majors into the build.

## 2026-12-31: every package at its latest

- **`package.json`:** 4 updated; majors: `typescript` ~6.0.3 → ~7.1.2.
- Node 26.15.1; indirect packages refreshed inside their ranges.
- `rtlcss` stays at 4.5: 4.6 silently drops the right-to-left layout in Docusaurus 3.10.
- This section replaces older notes below that say otherwise.
