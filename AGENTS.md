# AGENTS.md

Instructions for coding agents (Claude Code, Codex and others). Users of the package: see [README.md](README.md).

## Project

`compare-by-key` is a TypeScript library, published to npm. Its default export returns a comparison function that sorts arrays of objects by key, for `Array.sort()` and `Array.toSorted()`. The whole implementation is in `src/index.ts`:

- It takes a key path (nested keys with dot notation, e.g. `name.last`) and an optional direction (`ASC` or `DESC`).
- It compares strings without regard to case, by converting them to upper case.

## Stack and toolchain

- **Vite+ is the only toolchain** (`vite-plus`, CLI `vp`): `vp check` (format, lint, types), `vp fmt`, `vp lint`, `vp test`, `vp pack` (library build).
  - Configure only in `vite.config.ts`: the `fmt`, `lint`, `pack`, `staged` and `test` blocks.
  - Do not add `vitest.config.ts`, `tsdown.config.ts`, `oxlint.config.ts`, `.oxlintrc.json`, `.oxfmtrc.json`, ESLint, Prettier, Husky or lint-staged.
  - Tests import from `vite-plus/test`, Vite APIs from `vite-plus` (lint rule `vite-plus/prefer-vite-plus-imports`).
  - Formatting and linting come from `@mheob/oxfmt-config` and `@mheob/oxlint-config`.
- **The build** (`vp pack`) writes minified ESM to `dist/index.js` and the types to `dist/index.d.ts`. `package.json` publishes exactly these names, so `fixedExtension` stays `false`.
- **pnpm 12** with `catalogMode: strict` in `pnpm-workspace.yaml`.
  - Every dependency is `"catalog:"` in `package.json`. Versions live only in the catalog.
  - Run `pnpm check:catalog` and `pnpm check:vite-plus` after touching dependencies. The Vite+ versions (`vite-plus`, `vite`, `vitest`, `@vitest/coverage-v8`, `oxfmt`, `oxlint`) move together.
  - `minimumReleaseAge` installs only versions that are at least a day old.
- **Node.js 26** (`.node-version`) for development and CI.
- **Git hooks** live in `.vite-hooks/` and are installed by `pnpm install` (`prepare`: `vp config`): commitlint on `commit-msg`, `vp staged` on `pre-commit`, `vp install` on `post-merge` when the lockfile changed.

## Commands

Run them from the repository root.

| Task                                  | Command                                         |
| ------------------------------------- | ----------------------------------------------- |
| Install (also installs the Git hooks) | `pnpm install`                                  |
| Format, lint, types                   | `vp check` (`vp check --fix` fixes what it can) |
| Tests (watch mode)                    | `vp test`                                       |
| Tests once, with coverage             | `vp test run --coverage`                        |
| One test file                         | `vp test run src/index.test.ts`                 |
| Build                                 | `vp pack`                                       |
| Spelling                              | `pnpm cspell`                                   |
| Catalog and Vite+ version checks      | `pnpm check:catalog`, `pnpm check:vite-plus`    |
| Commit (czg)                          | `pnpm commit`                                   |

A change is done when `vp check` reports 0 errors and 0 warnings, `vp test run` passes and `vp pack` builds.

## Conventions

- Commit messages follow Conventional Commits (`@mheob/commitlint-config`).
- Tests sit next to the code (`*.test.ts`).
