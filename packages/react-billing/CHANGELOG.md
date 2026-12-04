# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.13.4 (2026-12-04)

**Note:** Version bump only for package @ttoss/react-billing

## 0.13.3 (2026-11-16)

**Note:** Version bump only for package @ttoss/react-billing

## 0.13.2 (2026-11-03)

**Note:** Version bump only for package @ttoss/react-billing

## [0.13.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-billing%400.13.0...%40ttoss%2Freact-billing%400.13.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-billing

# 0.13.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))
- **components,react-billing:** spotlight card and plan card title fit a phone ([#1302](https://github.com/ttoss/ttoss/issues/1302)) ([8733e60](https://github.com/ttoss/ttoss/commit/8733e601e13a82894470e7e287daeb5f6cc978a3))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **react-dashboard,react-billing:** translatable copy and locale-aware percentages ([#1274](https://github.com/ttoss/ttoss/issues/1274)) ([38f2003](https://github.com/ttoss/ttoss/commit/38f200388b07d711ff62f6acc227b27854fde9dd)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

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

## [0.12.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-billing%400.12.3...%40ttoss%2Freact-billing%400.12.4) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-billing

## [0.12.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-billing%400.12.2...%40ttoss%2Freact-billing%400.12.3) (2026-10-20)

**Note:** Version bump only for package @ttoss/react-billing

## [0.12.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-billing%400.12.1...%40ttoss%2Freact-billing%400.12.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/react-billing

## [0.12.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-billing%400.12.0...%40ttoss%2Freact-billing%400.12.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-billing

# [0.12.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-billing%400.11.0...%40ttoss%2Freact-billing%400.12.0) (2026-10-14)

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

# [0.11.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-billing%400.10.8...%40ttoss%2Freact-billing%400.11.0) (2026-10-14)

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

## [0.10.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.10.7...@ttoss/react-billing@0.10.8) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-billing

## [0.10.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.10.6...@ttoss/react-billing@0.10.7) (2026-10-11)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))

## [0.10.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.10.5...@ttoss/react-billing@0.10.6) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-billing

## [0.10.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.10.4...@ttoss/react-billing@0.10.5) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-billing

## [0.10.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.10.3...@ttoss/react-billing@0.10.4) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-billing

## [0.10.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.10.2...@ttoss/react-billing@0.10.3) (2026-10-06)

**Note:** Version bump only for package @ttoss/react-billing

## [0.10.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.10.1...@ttoss/react-billing@0.10.2) (2026-10-05)

### Bug Fixes

- **components,react-billing:** spotlight card and plan card title fit a phone ([#1302](https://github.com/ttoss/ttoss/issues/1302)) ([8733e60](https://github.com/ttoss/ttoss/commit/8733e601e13a82894470e7e287daeb5f6cc978a3))

## [0.10.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.10.0...@ttoss/react-billing@0.10.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/react-billing

# 0.10.0 (2026-09-30)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **react-dashboard,react-billing:** translatable copy and locale-aware percentages ([#1274](https://github.com/ttoss/ttoss/issues/1274)) ([38f2003](https://github.com/ttoss/ttoss/commit/38f200388b07d711ff62f6acc227b27854fde9dd)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

## [0.9.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.9.1...@ttoss/react-billing@0.9.2) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-billing

## [0.9.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.9.0...@ttoss/react-billing@0.9.1) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-billing

# [0.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.8.0...@ttoss/react-billing@0.9.0) (2026-09-28)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

# [0.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.7.5...@ttoss/react-billing@0.8.0) (2026-09-28)

### Features

- **react-dashboard,react-billing:** translatable copy and locale-aware percentages ([#1274](https://github.com/ttoss/ttoss/issues/1274)) ([38f2003](https://github.com/ttoss/ttoss/commit/38f200388b07d711ff62f6acc227b27854fde9dd)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

## [0.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.7.4...@ttoss/react-billing@0.7.5) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-billing

## [0.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.7.3...@ttoss/react-billing@0.7.4) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-billing

## [0.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.7.2...@ttoss/react-billing@0.7.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-billing

## [0.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.7.1...@ttoss/react-billing@0.7.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-billing

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.7.0...@ttoss/react-billing@0.7.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-billing

# 0.7.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.6.13 (2026-09-04)

**Note:** Version bump only for package @ttoss/react-billing

## 0.6.12 (2026-08-31)

**Note:** Version bump only for package @ttoss/react-billing

## [0.6.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.10...@ttoss/react-billing@0.6.11) (2026-06-28)

**Note:** Version bump only for package @ttoss/react-billing

## [0.6.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.9...@ttoss/react-billing@0.6.10) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-billing

## [0.6.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.8...@ttoss/react-billing@0.6.9) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-billing

## [0.6.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.7...@ttoss/react-billing@0.6.8) (2026-06-19)

**Note:** Version bump only for package @ttoss/react-billing

## [0.6.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.6...@ttoss/react-billing@0.6.7) (2026-06-19)

**Note:** Version bump only for package @ttoss/react-billing

## 0.6.6 (2026-06-15)

### Bug Fixes

- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [0.6.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.4...@ttoss/react-billing@0.6.5) (2026-06-12)

**Note:** Version bump only for package @ttoss/react-billing

## [0.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.3...@ttoss/react-billing@0.6.4) (2026-06-10)

**Note:** Version bump only for package @ttoss/react-billing

## [0.6.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.2...@ttoss/react-billing@0.6.3) (2026-06-09)

**Note:** Version bump only for package @ttoss/react-billing

## [0.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.1...@ttoss/react-billing@0.6.2) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.6.0...@ttoss/react-billing@0.6.1) (2026-06-09)

### Bug Fixes

- **@ttoss/react-notifications:** move @ttoss/components to dependencies ([#1029](https://github.com/ttoss/ttoss/issues/1029)) ([51c5d30](https://github.com/ttoss/ttoss/commit/51c5d30602c44d3620fab2072969c7b12d6243d0)), closes [#1028](https://github.com/ttoss/ttoss/issues/1028)

# [0.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.17...@ttoss/react-billing@0.6.0) (2026-06-08)

### Features

- **react-billing:** add flexWrap to SubscriptionPanel actions ([#1026](https://github.com/ttoss/ttoss/issues/1026)) ([7362f97](https://github.com/ttoss/ttoss/commit/7362f97a2f5ed89e36054e4efe0ab7cbbbe834fa))

## [0.5.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.16...@ttoss/react-billing@0.5.17) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.5.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.15...@ttoss/react-billing@0.5.16) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.14...@ttoss/react-billing@0.5.15) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.13...@ttoss/react-billing@0.5.14) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.5.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.12...@ttoss/react-billing@0.5.13) (2026-06-03)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.11...@ttoss/react-billing@0.5.12) (2026-06-02)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.10...@ttoss/react-billing@0.5.11) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.9...@ttoss/react-billing@0.5.10) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-billing

## 0.5.9 (2026-05-11)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.7...@ttoss/react-billing@0.5.8) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.6...@ttoss/react-billing@0.5.7) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-billing

## 0.5.6 (2026-04-23)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.0...@ttoss/react-billing@0.5.5) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.0...@ttoss/react-billing@0.5.4) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.0...@ttoss/react-billing@0.5.3) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.0...@ttoss/react-billing@0.5.2) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-billing

## [0.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.5.0...@ttoss/react-billing@0.5.1) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-billing

# 0.5.0 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

### Features

- **react-billing:** add PlansPanel component with multi-dimensional filtering ([#919](https://github.com/ttoss/ttoss/issues/919)) ([702cb80](https://github.com/ttoss/ttoss/commit/702cb801987192a6e4df4378eaf0b40bf7d96f3d))

# 0.4.0 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

### Features

- **react-billing:** add PlansPanel component with multi-dimensional filtering ([#919](https://github.com/ttoss/ttoss/issues/919)) ([702cb80](https://github.com/ttoss/ttoss/commit/702cb801987192a6e4df4378eaf0b40bf7d96f3d))

## 0.3.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-billing

## 0.3.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-billing

## 0.3.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-billing

## 0.3.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-billing

## 0.3.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.3.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/react-billing

# 0.3.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 0.2.2 (2026-03-19)

**Note:** Version bump only for package @ttoss/react-billing

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.2.0...@ttoss/react-billing@0.2.1) (2026-02-23)

**Note:** Version bump only for package @ttoss/react-billing

# [0.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.13...@ttoss/react-billing@0.2.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## [0.1.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.12...@ttoss/react-billing@0.1.13) (2026-02-03)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.11...@ttoss/react-billing@0.1.12) (2026-01-21)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.10...@ttoss/react-billing@0.1.11) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [0.1.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.9...@ttoss/react-billing@0.1.10) (2026-01-07)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.8...@ttoss/react-billing@0.1.9) (2026-01-01)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.7...@ttoss/react-billing@0.1.8) (2025-12-30)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.6...@ttoss/react-billing@0.1.7) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.5...@ttoss/react-billing@0.1.6) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.4...@ttoss/react-billing@0.1.5) (2025-12-23)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.3...@ttoss/react-billing@0.1.4) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.2...@ttoss/react-billing@0.1.3) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-billing

## [0.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.1...@ttoss/react-billing@0.1.2) (2025-12-18)

### Bug Fixes

- (react-billing) add right dependencies ([#805](https://github.com/ttoss/ttoss/issues/805)) ([4127234](https://github.com/ttoss/ttoss/commit/4127234df9b8d9d746e5be1ecdfcd4f5adadea8d))

## [0.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-billing@0.1.0...@ttoss/react-billing@0.1.1) (2025-12-18)

### Bug Fixes

- react duplicate using PlanCard component ([#804](https://github.com/ttoss/ttoss/issues/804)) ([4b9202d](https://github.com/ttoss/ttoss/commit/4b9202de74304b2b21fe06925dd30be24910f026))

# 0.1.0 (2025-12-17)

### Features

- create react-billing package with PlanCard component ([#803](https://github.com/ttoss/ttoss/issues/803)) ([0d33a0d](https://github.com/ttoss/ttoss/commit/0d33a0d31f0a90b135dda43c5f26e326c02f5f85))
