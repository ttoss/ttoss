# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.13.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.13.1...%40ttoss%2Freact-wizard%400.13.2) (2026-12-04)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.13.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.13.0...%40ttoss%2Freact-wizard%400.13.1) (2026-11-30)

### Bug Fixes

- **react-wizard:** keep room for the vertical step line on short steps ([#1476](https://github.com/ttoss/ttoss/issues/1476)) ([5398796](https://github.com/ttoss/ttoss/commit/5398796f8db1aa3b43d18a0b03a316bd1bb7fd83))

# [0.13.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.12.0...%40ttoss%2Freact-wizard%400.13.0) (2026-11-30)

### Features

- **react-wizard:** return to a reached step, clickable step names, vertical step spacing ([#1475](https://github.com/ttoss/ttoss/issues/1475)) ([0f254b0](https://github.com/ttoss/ttoss/commit/0f254b09755a980aab5b5799cde8732ce9d00c28))

# 0.12.0 (2026-11-26)

### Features

- **react-wizard:** show the next button loading while an async onNext resolves ([#1470](https://github.com/ttoss/ttoss/issues/1470)) ([3830758](https://github.com/ttoss/ttoss/commit/3830758c4a27722e85c9c08c1131c79ac48ce75d))

## 0.11.4 (2026-11-16)

**Note:** Version bump only for package @ttoss/react-wizard

## 0.11.3 (2026-11-09)

### Bug Fixes

- **react-wizard:** fit the horizontal step list on narrow screens ([#1428](https://github.com/ttoss/ttoss/issues/1428)) ([db71a55](https://github.com/ttoss/ttoss/commit/db71a55c80780db0f2ff4fb4461ad1418baeed7f))

## 0.11.2 (2026-11-03)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.11.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.11.0...%40ttoss%2Freact-wizard%400.11.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-wizard

# 0.11.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)

### BREAKING CHANGES

- @ttoss/layouts, @ttoss/react-notifications and
  @ttoss/geovis now have @ttoss/react-i18n as a peer dependency, and their
  components must be rendered inside an `I18nProvider` (NotificationsProvider
  renders the modal, and GeoVisProvider renders the hover tooltip).
- **deps:** `DashboardGridItem` is now based on react-grid-layout
  v2's `LayoutItem`, and `onLayoutChange` receives a `Layout` (read-only
  array of items) instead of `Layout[]`.
- **deps:** `useReactTable`, `getCoreRowModel` and `createCell` are
  no longer exported; use `useTable({ features, columns, data })` with
  `tableFeatures`, and `createColumnHelper<typeof features, Row>()`.
  `JsonEditor` now requires `setData`; use `JsonViewer` for read-only data.
- requires ESLint 10. Rules are renamed: `import/*` ->
  `import-x/*`, `jsx-a11y/*` -> `jsx-a11y-x/*`, `react/*` ->
  `@eslint-react/*` (see the package README for the mapping); update
  `eslint-disable` comments accordingly.
- **deps:** the `maplibre-gl` peer dependency is now `>=6.4.1`
  (was `>=5.0.0`).

## [0.10.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.10.3...%40ttoss%2Freact-wizard%400.10.4) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.10.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.10.2...%40ttoss%2Freact-wizard%400.10.3) (2026-10-20)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.10.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.10.1...%40ttoss%2Freact-wizard%400.10.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.10.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.10.0...%40ttoss%2Freact-wizard%400.10.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-wizard

# [0.10.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.9.0...%40ttoss%2Freact-wizard%400.10.0) (2026-10-14)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### BREAKING CHANGES

- @ttoss/layouts, @ttoss/react-notifications and
  @ttoss/geovis now have @ttoss/react-i18n as a peer dependency, and their
  components must be rendered inside an `I18nProvider` (NotificationsProvider
  renders the modal, and GeoVisProvider renders the hover tooltip).
- requires ESLint 10. Rules are renamed: `import/*` ->
  `import-x/*`, `jsx-a11y/*` -> `jsx-a11y-x/*`, `react/*` ->
  `@eslint-react/*` (see the package README for the mapping); update
  `eslint-disable` comments accordingly.

# [0.9.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-wizard%400.8.8...%40ttoss%2Freact-wizard%400.9.0) (2026-10-14)

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### BREAKING CHANGES

- **deps:** `DashboardGridItem` is now based on react-grid-layout
  v2's `LayoutItem`, and `onLayoutChange` receives a `Layout` (read-only
  array of items) instead of `Layout[]`.
- **deps:** `useReactTable`, `getCoreRowModel` and `createCell` are
  no longer exported; use `useTable({ features, columns, data })` with
  `tableFeatures`, and `createColumnHelper<typeof features, Row>()`.
  `JsonEditor` now requires `setData`; use `JsonViewer` for read-only data.
- **deps:** the `maplibre-gl` peer dependency is now `>=6.4.1`
  (was `>=5.0.0`).

## [0.8.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.8.7...@ttoss/react-wizard@0.8.8) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.8.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.8.6...@ttoss/react-wizard@0.8.7) (2026-10-11)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))

## [0.8.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.8.5...@ttoss/react-wizard@0.8.6) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.8.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.8.4...@ttoss/react-wizard@0.8.5) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.8.3...@ttoss/react-wizard@0.8.4) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.8.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.8.2...@ttoss/react-wizard@0.8.3) (2026-10-06)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.8.1...@ttoss/react-wizard@0.8.2) (2026-10-05)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.8.0...@ttoss/react-wizard@0.8.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/react-wizard

# 0.8.0 (2026-09-30)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)

## [0.7.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.8...@ttoss/react-wizard@0.7.9) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.7.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.7...@ttoss/react-wizard@0.7.8) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.7.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.6...@ttoss/react-wizard@0.7.7) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.7.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.5...@ttoss/react-wizard@0.7.6) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.4...@ttoss/react-wizard@0.7.5) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.3...@ttoss/react-wizard@0.7.4) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.2...@ttoss/react-wizard@0.7.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.1...@ttoss/react-wizard@0.7.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.7.0...@ttoss/react-wizard@0.7.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-wizard

# 0.7.0 (2026-09-28)

### Features

- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)
- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.6.1 (2026-09-04)

**Note:** Version bump only for package @ttoss/react-wizard

# 0.6.0 (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [0.5.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.5.3...@ttoss/react-wizard@0.5.4) (2026-06-28)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.5.2...@ttoss/react-wizard@0.5.3) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.5.1...@ttoss/react-wizard@0.5.2) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.5.0...@ttoss/react-wizard@0.5.1) (2026-06-19)

**Note:** Version bump only for package @ttoss/react-wizard

# [0.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.19...@ttoss/react-wizard@0.5.0) (2026-06-19)

### Features

- **react-notifications:** add actions support and render as buttons ([#1080](https://github.com/ttoss/ttoss/issues/1080)) ([0c8c32a](https://github.com/ttoss/ttoss/commit/0c8c32a2c6e35f740955580b72b4d0131c5ad983)), closes [#1079](https://github.com/ttoss/ttoss/issues/1079)

## 0.4.19 (2026-06-15)

### Bug Fixes

- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [0.4.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.17...@ttoss/react-wizard@0.4.18) (2026-06-12)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.16...@ttoss/react-wizard@0.4.17) (2026-06-10)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.15...@ttoss/react-wizard@0.4.16) (2026-06-09)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.14...@ttoss/react-wizard@0.4.15) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [0.4.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.13...@ttoss/react-wizard@0.4.14) (2026-06-09)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.12...@ttoss/react-wizard@0.4.13) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.4.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.11...@ttoss/react-wizard@0.4.12) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.10...@ttoss/react-wizard@0.4.11) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.9...@ttoss/react-wizard@0.4.10) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.4.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.8...@ttoss/react-wizard@0.4.9) (2026-06-03)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.7...@ttoss/react-wizard@0.4.8) (2026-06-02)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.6...@ttoss/react-wizard@0.4.7) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.5...@ttoss/react-wizard@0.4.6) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.4...@ttoss/react-wizard@0.4.5) (2026-05-11)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.3...@ttoss/react-wizard@0.4.4) (2026-05-04)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.2...@ttoss/react-wizard@0.4.3) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.1...@ttoss/react-wizard@0.4.2) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.4.0...@ttoss/react-wizard@0.4.1) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-wizard

# [0.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.18...@ttoss/react-wizard@0.4.0) (2026-04-14)

### Features

- add wizard variants i18n and other changes ([#937](https://github.com/ttoss/ttoss/issues/937)) ([60f5959](https://github.com/ttoss/ttoss/commit/60f595965d1939593457ef2ff964f6770ea3afc9))

## [0.3.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.13...@ttoss/react-wizard@0.3.18) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.13...@ttoss/react-wizard@0.3.17) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.13...@ttoss/react-wizard@0.3.16) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.13...@ttoss/react-wizard@0.3.15) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.13...@ttoss/react-wizard@0.3.14) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-wizard

## 0.3.13 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.3.12 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.3.11 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-wizard

## 0.3.10 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-wizard

## 0.3.9 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-wizard

## 0.3.8 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-wizard

## 0.3.7 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.3.6 (2026-03-31)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.4...@ttoss/react-wizard@0.3.5) (2026-03-31)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.3...@ttoss/react-wizard@0.3.4) (2026-03-24)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.2...@ttoss/react-wizard@0.3.3) (2026-03-23)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.1...@ttoss/react-wizard@0.3.2) (2026-03-20)

**Note:** Version bump only for package @ttoss/react-wizard

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.3.0...@ttoss/react-wizard@0.3.1) (2026-03-19)

**Note:** Version bump only for package @ttoss/react-wizard

# 0.3.0 (2026-03-19)

### Features

- carlin deploy report ([#888](https://github.com/ttoss/ttoss/issues/888)) ([7f8df3a](https://github.com/ttoss/ttoss/commit/7f8df3abf5a5047848969c416df3e31ba8339caf))

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-wizard@0.2.0...@ttoss/react-wizard@0.2.1) (2026-02-23)

### Bug Fixes

- auth strapi forgot password ([#873](https://github.com/ttoss/ttoss/issues/873)) ([409d6a6](https://github.com/ttoss/ttoss/commit/409d6a60f976fd84444758431a5514389eea77da))

# 0.2.0 (2026-02-15)

### Bug Fixes

- tests ([cd59d25](https://github.com/ttoss/ttoss/commit/cd59d252bd7f4df533270e0d34002cc253baa3e7))

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

# @ttoss/react-wizard

## 0.1.0

### Minor Changes

- Initial release of @ttoss/react-wizard with configurable step layouts (top, right, bottom, left) and built-in navigation.
