# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.4 (2026-12-04)

**Note:** Version bump only for package @ttoss/react-notifications

## 5.0.3 (2026-11-16)

**Note:** Version bump only for package @ttoss/react-notifications

## 5.0.2 (2026-11-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [5.0.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-notifications%405.0.0...%40ttoss%2Freact-notifications%405.0.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-notifications

# 5.0.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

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

## [4.0.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-notifications%404.0.3...%40ttoss%2Freact-notifications%404.0.4) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-notifications

## [4.0.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-notifications%404.0.2...%40ttoss%2Freact-notifications%404.0.3) (2026-10-20)

**Note:** Version bump only for package @ttoss/react-notifications

## [4.0.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-notifications%404.0.1...%40ttoss%2Freact-notifications%404.0.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/react-notifications

## [4.0.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-notifications%404.0.0...%40ttoss%2Freact-notifications%404.0.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-notifications

# [4.0.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-notifications%403.0.0...%40ttoss%2Freact-notifications%404.0.0) (2026-10-14)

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

# [3.0.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-notifications%402.10.7...%40ttoss%2Freact-notifications%403.0.0) (2026-10-14)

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

## [2.10.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.10.6...@ttoss/react-notifications@2.10.7) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.10.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.10.5...@ttoss/react-notifications@2.10.6) (2026-10-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.10.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.10.4...@ttoss/react-notifications@2.10.5) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.10.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.10.3...@ttoss/react-notifications@2.10.4) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.10.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.10.2...@ttoss/react-notifications@2.10.3) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.10.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.10.1...@ttoss/react-notifications@2.10.2) (2026-10-06)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.10.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.10.0...@ttoss/react-notifications@2.10.1) (2026-10-05)

**Note:** Version bump only for package @ttoss/react-notifications

# 2.10.0 (2026-10-01)

### Features

- **i18n-core:** tell whether a reference renders in the instance's locale ([#1276](https://github.com/ttoss/ttoss/issues/1276)) ([21f046f](https://github.com/ttoss/ttoss/commit/21f046ffde3266f6a4180d0ea080f860a3a10327))

## 2.9.9 (2026-09-30)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.9.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.9.7...@ttoss/react-notifications@2.9.8) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.9.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.9.6...@ttoss/react-notifications@2.9.7) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.9.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.9.5...@ttoss/react-notifications@2.9.6) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.9.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.9.4...@ttoss/react-notifications@2.9.5) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.9.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.9.3...@ttoss/react-notifications@2.9.4) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.9.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.9.2...@ttoss/react-notifications@2.9.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.9.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.9.1...@ttoss/react-notifications@2.9.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.9.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.9.0...@ttoss/react-notifications@2.9.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-notifications

# 2.9.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 2.8.6 (2026-09-04)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.8.5 (2026-08-31)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.8.3...@ttoss/react-notifications@2.8.4) (2026-06-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.8.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.8.2...@ttoss/react-notifications@2.8.3) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.8.1...@ttoss/react-notifications@2.8.2) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.8.0...@ttoss/react-notifications@2.8.1) (2026-06-19)

**Note:** Version bump only for package @ttoss/react-notifications

# [2.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.31...@ttoss/react-notifications@2.8.0) (2026-06-19)

### Features

- **react-notifications:** add actions support and render as buttons ([#1080](https://github.com/ttoss/ttoss/issues/1080)) ([0c8c32a](https://github.com/ttoss/ttoss/commit/0c8c32a2c6e35f740955580b72b4d0131c5ad983)), closes [#1079](https://github.com/ttoss/ttoss/issues/1079)

## 2.7.31 (2026-06-15)

### Bug Fixes

- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [2.7.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.29...@ttoss/react-notifications@2.7.30) (2026-06-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.28...@ttoss/react-notifications@2.7.29) (2026-06-10)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.27...@ttoss/react-notifications@2.7.28) (2026-06-09)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.26...@ttoss/react-notifications@2.7.27) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [2.7.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.25...@ttoss/react-notifications@2.7.26) (2026-06-09)

### Bug Fixes

- **@ttoss/react-notifications:** move @ttoss/components to dependencies ([#1029](https://github.com/ttoss/ttoss/issues/1029)) ([51c5d30](https://github.com/ttoss/ttoss/commit/51c5d30602c44d3620fab2072969c7b12d6243d0)), closes [#1028](https://github.com/ttoss/ttoss/issues/1028)

## [2.7.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.24...@ttoss/react-notifications@2.7.25) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [2.7.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.23...@ttoss/react-notifications@2.7.24) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.22...@ttoss/react-notifications@2.7.23) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.21...@ttoss/react-notifications@2.7.22) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [2.7.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.20...@ttoss/react-notifications@2.7.21) (2026-06-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.19...@ttoss/react-notifications@2.7.20) (2026-06-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.18...@ttoss/react-notifications@2.7.19) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.17...@ttoss/react-notifications@2.7.18) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.7.17 (2026-05-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.15...@ttoss/react-notifications@2.7.16) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.14...@ttoss/react-notifications@2.7.15) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.7.14 (2026-04-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.8...@ttoss/react-notifications@2.7.13) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.8...@ttoss/react-notifications@2.7.12) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.8...@ttoss/react-notifications@2.7.11) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.8...@ttoss/react-notifications@2.7.10) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.7.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.7.8...@ttoss/react-notifications@2.7.9) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.7.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 2.7.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 2.7.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.7.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.7.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.7.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.7.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 2.7.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/react-notifications

# 2.7.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 2.6.2 (2026-03-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.6.0...@ttoss/react-notifications@2.6.1) (2026-02-23)

**Note:** Version bump only for package @ttoss/react-notifications

# [2.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.15...@ttoss/react-notifications@2.6.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## [2.5.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.14...@ttoss/react-notifications@2.5.15) (2026-02-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.13...@ttoss/react-notifications@2.5.14) (2026-01-21)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.12...@ttoss/react-notifications@2.5.13) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [2.5.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.11...@ttoss/react-notifications@2.5.12) (2026-01-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.10...@ttoss/react-notifications@2.5.11) (2026-01-01)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.9...@ttoss/react-notifications@2.5.10) (2025-12-30)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.8...@ttoss/react-notifications@2.5.9) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.7...@ttoss/react-notifications@2.5.8) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.6...@ttoss/react-notifications@2.5.7) (2025-12-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.5...@ttoss/react-notifications@2.5.6) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.4...@ttoss/react-notifications@2.5.5) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.3...@ttoss/react-notifications@2.5.4) (2025-12-18)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.2...@ttoss/react-notifications@2.5.3) (2025-12-15)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.1...@ttoss/react-notifications@2.5.2) (2025-12-10)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.5.0...@ttoss/react-notifications@2.5.1) (2025-12-08)

**Note:** Version bump only for package @ttoss/react-notifications

# 2.5.0 (2025-12-08)

### Features

- enhance selected option styling ([#796](https://github.com/ttoss/ttoss/issues/796)) ([9a740bd](https://github.com/ttoss/ttoss/commit/9a740bd78376852ecd85a020dd7307ea3f7d121e))

## [2.4.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.38...@ttoss/react-notifications@2.4.39) (2025-12-04)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.37...@ttoss/react-notifications@2.4.38) (2025-12-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.36...@ttoss/react-notifications@2.4.37) (2025-12-01)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.35...@ttoss/react-notifications@2.4.36) (2025-11-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.34...@ttoss/react-notifications@2.4.35) (2025-11-27)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.33...@ttoss/react-notifications@2.4.34) (2025-11-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.32...@ttoss/react-notifications@2.4.33) (2025-11-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.31...@ttoss/react-notifications@2.4.32) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.30...@ttoss/react-notifications@2.4.31) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.29...@ttoss/react-notifications@2.4.30) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.28...@ttoss/react-notifications@2.4.29) (2025-11-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.27...@ttoss/react-notifications@2.4.28) (2025-11-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.26...@ttoss/react-notifications@2.4.27) (2025-11-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.25...@ttoss/react-notifications@2.4.26) (2025-11-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.24...@ttoss/react-notifications@2.4.25) (2025-11-21)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.23...@ttoss/react-notifications@2.4.24) (2025-11-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.22...@ttoss/react-notifications@2.4.23) (2025-11-17)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.21...@ttoss/react-notifications@2.4.22) (2025-11-14)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.20...@ttoss/react-notifications@2.4.21) (2025-11-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.19...@ttoss/react-notifications@2.4.20) (2025-11-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.18...@ttoss/react-notifications@2.4.19) (2025-11-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.17...@ttoss/react-notifications@2.4.18) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [2.4.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.16...@ttoss/react-notifications@2.4.17) (2025-10-16)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.15...@ttoss/react-notifications@2.4.16) (2025-10-14)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.14...@ttoss/react-notifications@2.4.15) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.13...@ttoss/react-notifications@2.4.14) (2025-10-12)

### Bug Fixes

- import react libs ([#741](https://github.com/ttoss/ttoss/issues/741)) ([cfd5739](https://github.com/ttoss/ttoss/commit/cfd5739e404a054351f8bdb3f885b5e725167a21))

## [2.4.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.12...@ttoss/react-notifications@2.4.13) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.11...@ttoss/react-notifications@2.4.12) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.10...@ttoss/react-notifications@2.4.11) (2025-10-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.9...@ttoss/react-notifications@2.4.10) (2025-10-10)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.8...@ttoss/react-notifications@2.4.9) (2025-10-09)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.7...@ttoss/react-notifications@2.4.8) (2025-10-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.6...@ttoss/react-notifications@2.4.7) (2025-10-06)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.5...@ttoss/react-notifications@2.4.6) (2025-10-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.4...@ttoss/react-notifications@2.4.5) (2025-10-02)

**Note:** Version bump only for package @ttoss/react-notifications

## 2.4.4 (2025-09-24)

### Bug Fixes

- auth strapi ([#723](https://github.com/ttoss/ttoss/issues/723)) ([645b845](https://github.com/ttoss/ttoss/commit/645b8452612a970780f6a92fc9dc4a2a5cfe9e26))

## [2.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.2...@ttoss/react-notifications@2.4.3) (2025-08-05)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.1...@ttoss/react-notifications@2.4.2) (2025-08-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.4.0...@ttoss/react-notifications@2.4.1) (2025-07-04)

**Note:** Version bump only for package @ttoss/react-notifications

# [2.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.3.0...@ttoss/react-notifications@2.4.0) (2025-06-30)

### Features

- docs color tokens ([#625](https://github.com/ttoss/ttoss/issues/625)) ([5826a91](https://github.com/ttoss/ttoss/commit/5826a91292852f69b87dfbce1391230a4f33e752))

# [2.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.2.1...@ttoss/react-notifications@2.3.0) (2025-06-27)

### Features

- add persist option to notifications ([#706](https://github.com/ttoss/ttoss/issues/706)) ([63c1b50](https://github.com/ttoss/ttoss/commit/63c1b50e872ad7911d2f403b5032abf10b8c6899))

## [2.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.2.0...@ttoss/react-notifications@2.2.1) (2025-06-26)

### Bug Fixes

- notifications provider and add header story ([#707](https://github.com/ttoss/ttoss/issues/707)) ([9fd98cf](https://github.com/ttoss/ttoss/commit/9fd98cf1b6e92f00f80416a3a013bc38415aa017))

# [2.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.28...@ttoss/react-notifications@2.2.0) (2025-06-25)

### Features

- notifications header ([#705](https://github.com/ttoss/ttoss/issues/705)) ([46fd56c](https://github.com/ttoss/ttoss/commit/46fd56c86dfab63353b64e78fa82e5bfd35b1908))

## [2.1.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.27...@ttoss/react-notifications@2.1.28) (2025-06-20)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.26...@ttoss/react-notifications@2.1.27) (2025-06-13)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.25...@ttoss/react-notifications@2.1.26) (2025-06-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.24...@ttoss/react-notifications@2.1.25) (2025-06-10)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.23...@ttoss/react-notifications@2.1.24) (2025-06-06)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.22...@ttoss/react-notifications@2.1.23) (2025-06-06)

### Bug Fixes

- react notifications ([#694](https://github.com/ttoss/ttoss/issues/694)) ([009e00c](https://github.com/ttoss/ttoss/commit/009e00c1614576ddbb48fd8d5a0f080ed02b0a9e))

## [2.1.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.21...@ttoss/react-notifications@2.1.22) (2025-06-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.20...@ttoss/react-notifications@2.1.21) (2025-04-30)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.19...@ttoss/react-notifications@2.1.20) (2025-04-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.18...@ttoss/react-notifications@2.1.19) (2025-04-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.17...@ttoss/react-notifications@2.1.18) (2025-04-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.16...@ttoss/react-notifications@2.1.17) (2025-03-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.15...@ttoss/react-notifications@2.1.16) (2025-03-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.14...@ttoss/react-notifications@2.1.15) (2025-02-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.13...@ttoss/react-notifications@2.1.14) (2025-02-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.12...@ttoss/react-notifications@2.1.13) (2025-02-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.11...@ttoss/react-notifications@2.1.12) (2025-02-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.10...@ttoss/react-notifications@2.1.11) (2025-02-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.9...@ttoss/react-notifications@2.1.10) (2025-02-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.8...@ttoss/react-notifications@2.1.9) (2025-02-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.7...@ttoss/react-notifications@2.1.8) (2025-01-31)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.6...@ttoss/react-notifications@2.1.7) (2025-01-27)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.5...@ttoss/react-notifications@2.1.6) (2025-01-27)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.4...@ttoss/react-notifications@2.1.5) (2025-01-24)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.3...@ttoss/react-notifications@2.1.4) (2025-01-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.2...@ttoss/react-notifications@2.1.3) (2025-01-20)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.1...@ttoss/react-notifications@2.1.2) (2025-01-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [2.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@2.1.0...@ttoss/react-notifications@2.1.1) (2025-01-18)

### Bug Fixes

- react-auth notifications ([#650](https://github.com/ttoss/ttoss/issues/650)) ([6eed312](https://github.com/ttoss/ttoss/commit/6eed3128d17633d7d9555f3dcd7705f050107c6c))

# [2.1.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.72...@ttoss/react-notifications@2.1.0) (2025-01-18)

### Features

- react notifications v2 ([#649](https://github.com/ttoss/ttoss/issues/649)) ([5cc3237](https://github.com/ttoss/ttoss/commit/5cc3237ecdb48b03b46c1b0fe4bef43d2e3f5046))

## [1.24.72](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.71...@ttoss/react-notifications@1.24.72) (2025-01-13)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.71](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.70...@ttoss/react-notifications@1.24.71) (2025-01-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.70](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.69...@ttoss/react-notifications@1.24.70) (2025-01-09)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.69](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.68...@ttoss/react-notifications@1.24.69) (2025-01-09)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.68](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.67...@ttoss/react-notifications@1.24.68) (2025-01-08)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.67](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.66...@ttoss/react-notifications@1.24.67) (2025-01-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.66](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.65...@ttoss/react-notifications@1.24.66) (2025-01-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.65](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.64...@ttoss/react-notifications@1.24.65) (2025-01-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.64](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.63...@ttoss/react-notifications@1.24.64) (2024-12-31)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.63](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.62...@ttoss/react-notifications@1.24.63) (2024-12-31)

**Note:** Version bump only for package @ttoss/react-notifications

## 1.24.62 (2024-12-27)

### Bug Fixes

- add postgresdb to postgresdb-cli dep ([eb574dc](https://github.com/ttoss/ttoss/commit/eb574dcb29fb37c71a9fa378da413f95c68b656a))

## [1.24.61](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.60...@ttoss/react-notifications@1.24.61) (2024-12-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.60](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.59...@ttoss/react-notifications@1.24.60) (2024-11-26)

**Note:** Version bump only for package @ttoss/react-notifications

## 1.24.59 (2024-11-22)

### Bug Fixes

- docs ([37143b2](https://github.com/ttoss/ttoss/commit/37143b2dfb515479c825e8eb42542cb306beab10))

## [1.24.58](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.57...@ttoss/react-notifications@1.24.58) (2024-10-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.57](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.56...@ttoss/react-notifications@1.24.57) (2024-09-27)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.56](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.55...@ttoss/react-notifications@1.24.56) (2024-09-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.55](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.54...@ttoss/react-notifications@1.24.55) (2024-09-17)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.54](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.53...@ttoss/react-notifications@1.24.54) (2024-09-17)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.53](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.52...@ttoss/react-notifications@1.24.53) (2024-09-17)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.52](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.51...@ttoss/react-notifications@1.24.52) (2024-09-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.51](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.50...@ttoss/react-notifications@1.24.51) (2024-09-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.50](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.49...@ttoss/react-notifications@1.24.50) (2024-09-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.49](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.48...@ttoss/react-notifications@1.24.49) (2024-09-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.48](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.47...@ttoss/react-notifications@1.24.48) (2024-08-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.47](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.46...@ttoss/react-notifications@1.24.47) (2024-08-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.46](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.45...@ttoss/react-notifications@1.24.46) (2024-08-20)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.45](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.44...@ttoss/react-notifications@1.24.45) (2024-08-20)

**Note:** Version bump only for package @ttoss/react-notifications

## 1.24.44 (2024-08-15)

### Bug Fixes

- change package name ([223ac3c](https://github.com/ttoss/ttoss/commit/223ac3cebe0c047e9a91e464de2151fc06187eee))

## [1.24.43](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.42...@ttoss/react-notifications@1.24.43) (2024-06-28)

### Bug Fixes

- use babel coverage jest ([#562](https://github.com/ttoss/ttoss/issues/562)) ([62ff991](https://github.com/ttoss/ttoss/commit/62ff99192f072e19b8cae12729a882581f106042))

## [1.24.42](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.41...@ttoss/react-notifications@1.24.42) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))
- remove workspace protocol from peerdeps ([31314d7](https://github.com/ttoss/ttoss/commit/31314d7a0c300751993f8558f21e37c8152f0483))

## [1.24.41](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.40...@ttoss/react-notifications@1.24.41) (2024-05-31)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.40](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.39...@ttoss/react-notifications@1.24.40) (2024-05-18)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.38...@ttoss/react-notifications@1.24.39) (2024-05-04)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.37...@ttoss/react-notifications@1.24.38) (2024-04-27)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.36...@ttoss/react-notifications@1.24.37) (2024-04-17)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.35...@ttoss/react-notifications@1.24.36) (2024-04-17)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.34...@ttoss/react-notifications@1.24.35) (2024-04-11)

### Bug Fixes

- return correct user email ([#523](https://github.com/ttoss/ttoss/issues/523)) ([0db4935](https://github.com/ttoss/ttoss/commit/0db493553f8b9c748b7edf4cd47bdbeeb5f53ee0))

## [1.24.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.33...@ttoss/react-notifications@1.24.34) (2024-04-09)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.32...@ttoss/react-notifications@1.24.33) (2024-04-08)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.31...@ttoss/react-notifications@1.24.32) (2024-04-08)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.30...@ttoss/react-notifications@1.24.31) (2024-04-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.29...@ttoss/react-notifications@1.24.30) (2024-03-07)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.28...@ttoss/react-notifications@1.24.29) (2024-02-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.27...@ttoss/react-notifications@1.24.28) (2024-02-24)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.26...@ttoss/react-notifications@1.24.27) (2024-02-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.25...@ttoss/react-notifications@1.24.26) (2024-02-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.24...@ttoss/react-notifications@1.24.25) (2024-01-30)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.23...@ttoss/react-notifications@1.24.24) (2024-01-12)

**Note:** Version bump only for package @ttoss/react-notifications

## 1.24.23 (2024-01-10)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.21...@ttoss/react-notifications@1.24.22) (2023-12-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.20...@ttoss/react-notifications@1.24.21) (2023-12-05)

### Bug Fixes

- carlin generate env algorithm ([#447](https://github.com/ttoss/ttoss/issues/447)) ([7a8789f](https://github.com/ttoss/ttoss/commit/7a8789ff662dcff1cc5870a7ca7d72e578179020))

## [1.24.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.19...@ttoss/react-notifications@1.24.20) (2023-12-01)

### Bug Fixes

- package.json config error ([#436](https://github.com/ttoss/ttoss/issues/436)) ([868a3dd](https://github.com/ttoss/ttoss/commit/868a3dd033061d82edfc5a93497d0b91ac2e98e8))

## [1.24.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.18...@ttoss/react-notifications@1.24.19) (2023-11-28)

### Bug Fixes

- remove exports and change to module ([#435](https://github.com/ttoss/ttoss/issues/435)) ([4e6ea74](https://github.com/ttoss/ttoss/commit/4e6ea74fbf646df3f677221ebad78becca2c26d4))

## [1.24.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.17...@ttoss/react-notifications@1.24.18) (2023-11-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.16...@ttoss/react-notifications@1.24.17) (2023-11-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.15...@ttoss/react-notifications@1.24.16) (2023-11-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.14...@ttoss/react-notifications@1.24.15) (2023-11-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.13...@ttoss/react-notifications@1.24.14) (2023-10-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.12...@ttoss/react-notifications@1.24.13) (2023-10-16)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.11...@ttoss/react-notifications@1.24.12) (2023-10-13)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.10...@ttoss/react-notifications@1.24.11) (2023-10-10)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.9...@ttoss/react-notifications@1.24.10) (2023-10-04)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.8...@ttoss/react-notifications@1.24.9) (2023-09-13)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.7...@ttoss/react-notifications@1.24.8) (2023-08-28)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.6...@ttoss/react-notifications@1.24.7) (2023-08-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.5...@ttoss/react-notifications@1.24.6) (2023-08-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.4...@ttoss/react-notifications@1.24.5) (2023-08-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.3...@ttoss/react-notifications@1.24.4) (2023-08-21)

### Bug Fixes

- notification modal style ([#401](https://github.com/ttoss/ttoss/issues/401)) ([22edf79](https://github.com/ttoss/ttoss/commit/22edf798c5d77d3e266f13d2f68b2a3c78084b97))

## [1.24.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.2...@ttoss/react-notifications@1.24.3) (2023-08-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.1...@ttoss/react-notifications@1.24.2) (2023-08-16)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.24.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.24.0...@ttoss/react-notifications@1.24.1) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

# [1.24.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.23.1...@ttoss/react-notifications@1.24.0) (2023-08-15)

### Features

- create ttoss react-icons package ([#404](https://github.com/ttoss/ttoss/issues/404)) ([cd4c990](https://github.com/ttoss/ttoss/commit/cd4c990743da9bfd9d243d84adc38ad778824cc5))

## [1.23.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.23.0...@ttoss/react-notifications@1.23.1) (2023-08-15)

**Note:** Version bump only for package @ttoss/react-notifications

# [1.23.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.26...@ttoss/react-notifications@1.23.0) (2023-08-03)

### Features

- added a button to close react notifications modal ([#400](https://github.com/ttoss/ttoss/issues/400)) ([a7ef922](https://github.com/ttoss/ttoss/commit/a7ef922d5d514f6fe989539ae550997302f04874))

## [1.22.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.25...@ttoss/react-notifications@1.22.26) (2023-07-30)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.24...@ttoss/react-notifications@1.22.25) (2023-07-17)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.23...@ttoss/react-notifications@1.22.24) (2023-07-13)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.22...@ttoss/react-notifications@1.22.23) (2023-07-05)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.21...@ttoss/react-notifications@1.22.22) (2023-06-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.20...@ttoss/react-notifications@1.22.21) (2023-06-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.19...@ttoss/react-notifications@1.22.20) (2023-06-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.18...@ttoss/react-notifications@1.22.19) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [1.22.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.17...@ttoss/react-notifications@1.22.18) (2023-06-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.16...@ttoss/react-notifications@1.22.17) (2023-06-06)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.15...@ttoss/react-notifications@1.22.16) (2023-06-05)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.14...@ttoss/react-notifications@1.22.15) (2023-06-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.13...@ttoss/react-notifications@1.22.14) (2023-05-30)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.12...@ttoss/react-notifications@1.22.13) (2023-05-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.11...@ttoss/react-notifications@1.22.12) (2023-05-24)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.10...@ttoss/react-notifications@1.22.11) (2023-05-23)

### Bug Fixes

- add dotenv to deploy app ([#363](https://github.com/ttoss/ttoss/issues/363)) ([351e985](https://github.com/ttoss/ttoss/commit/351e9853b6efce90f8bbf012098bfa5c8fd071a8))

## [1.22.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.9...@ttoss/react-notifications@1.22.10) (2023-05-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.8...@ttoss/react-notifications@1.22.9) (2023-05-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.7...@ttoss/react-notifications@1.22.8) (2023-05-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.6...@ttoss/react-notifications@1.22.7) (2023-05-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.5...@ttoss/react-notifications@1.22.6) (2023-05-16)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.4...@ttoss/react-notifications@1.22.5) (2023-05-16)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.3...@ttoss/react-notifications@1.22.4) (2023-05-14)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.2...@ttoss/react-notifications@1.22.3) (2023-05-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.1...@ttoss/react-notifications@1.22.2) (2023-05-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.22.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.22.0...@ttoss/react-notifications@1.22.1) (2023-05-10)

**Note:** Version bump only for package @ttoss/react-notifications

# [1.22.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.21.3...@ttoss/react-notifications@1.22.0) (2023-05-06)

### Features

- modal component working ([#333](https://github.com/ttoss/ttoss/issues/333)) ([adbf424](https://github.com/ttoss/ttoss/commit/adbf424b46aead19028b998c6e99ed8b2b7a8eb8))

## [1.21.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.21.2...@ttoss/react-notifications@1.21.3) (2023-05-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.21.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.21.1...@ttoss/react-notifications@1.21.2) (2023-05-02)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.21.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.21.0...@ttoss/react-notifications@1.21.1) (2023-04-28)

**Note:** Version bump only for package @ttoss/react-notifications

# [1.21.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.44...@ttoss/react-notifications@1.21.0) (2023-04-28)

### Features

- add retain to critical resources ([#312](https://github.com/ttoss/ttoss/issues/312)) ([288e9de](https://github.com/ttoss/ttoss/commit/288e9de4021f7b8109487e593d5a55c8f4798b92))

## [1.20.44](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.43...@ttoss/react-notifications@1.20.44) (2023-04-27)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.43](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.42...@ttoss/react-notifications@1.20.43) (2023-04-27)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.42](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.41...@ttoss/react-notifications@1.20.42) (2023-04-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.41](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.40...@ttoss/react-notifications@1.20.41) (2023-04-25)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.40](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.39...@ttoss/react-notifications@1.20.40) (2023-04-24)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.38...@ttoss/react-notifications@1.20.39) (2023-04-21)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.37...@ttoss/react-notifications@1.20.38) (2023-04-20)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.36...@ttoss/react-notifications@1.20.37) (2023-04-19)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.35...@ttoss/react-notifications@1.20.36) (2023-04-18)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.34...@ttoss/react-notifications@1.20.35) (2023-04-18)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.33...@ttoss/react-notifications@1.20.34) (2023-04-18)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.32...@ttoss/react-notifications@1.20.33) (2023-04-16)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.31...@ttoss/react-notifications@1.20.32) (2023-04-14)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.30...@ttoss/react-notifications@1.20.31) (2023-04-13)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.29...@ttoss/react-notifications@1.20.30) (2023-04-13)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.28...@ttoss/react-notifications@1.20.29) (2023-04-12)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.27...@ttoss/react-notifications@1.20.28) (2023-04-06)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.26...@ttoss/react-notifications@1.20.27) (2023-04-06)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.25...@ttoss/react-notifications@1.20.26) (2023-04-05)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.24...@ttoss/react-notifications@1.20.25) (2023-04-05)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.23...@ttoss/react-notifications@1.20.24) (2023-04-05)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.22...@ttoss/react-notifications@1.20.23) (2023-04-04)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.21...@ttoss/react-notifications@1.20.22) (2023-04-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.20...@ttoss/react-notifications@1.20.21) (2023-04-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.19...@ttoss/react-notifications@1.20.20) (2023-03-31)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.18...@ttoss/react-notifications@1.20.19) (2023-03-31)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.17...@ttoss/react-notifications@1.20.18) (2023-03-30)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.16...@ttoss/react-notifications@1.20.17) (2023-03-29)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.15...@ttoss/react-notifications@1.20.16) (2023-03-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.14...@ttoss/react-notifications@1.20.15) (2023-03-26)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.13...@ttoss/react-notifications@1.20.14) (2023-03-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.12...@ttoss/react-notifications@1.20.13) (2023-03-20)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.11...@ttoss/react-notifications@1.20.12) (2023-03-17)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.10...@ttoss/react-notifications@1.20.11) (2023-03-16)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.9...@ttoss/react-notifications@1.20.10) (2023-03-15)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.7...@ttoss/react-notifications@1.20.9) (2023-03-14)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.7...@ttoss/react-notifications@1.20.8) (2023-03-14)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.6...@ttoss/react-notifications@1.20.7) (2023-03-07)

### Bug Fixes

- **@ttoss/cloud-auth:** retain user pool ([#229](https://github.com/ttoss/ttoss/issues/229)) ([82c454c](https://github.com/ttoss/ttoss/commit/82c454c75baffea045b2a9d26e713e93d8da12f6))

## [1.20.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.5...@ttoss/react-notifications@1.20.6) (2023-03-03)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.4...@ttoss/react-notifications@1.20.5) (2023-03-01)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.3...@ttoss/react-notifications@1.20.4) (2023-02-23)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.2...@ttoss/react-notifications@1.20.3) (2023-02-23)

### Bug Fixes

- radio reset checked ([#210](https://github.com/ttoss/ttoss/issues/210)) ([7ccfaa1](https://github.com/ttoss/ttoss/commit/7ccfaa12cbcd0ed9a666348a5faaa79629c727fd))

## [1.20.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.1...@ttoss/react-notifications@1.20.2) (2023-02-15)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.20.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.20.0...@ttoss/react-notifications@1.20.1) (2023-02-09)

**Note:** Version bump only for package @ttoss/react-notifications

# 1.20.0 (2023-02-02)

### Features

- container ([#175](https://github.com/ttoss/ttoss/issues/175)) ([6ce60e7](https://github.com/ttoss/ttoss/commit/6ce60e7618818ca479d70ee1ee42cb2f02ca57b4))

## 1.19.5 (2023-01-11)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.19.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.19.3...@ttoss/react-notifications@1.19.4) (2022-12-30)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.19.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.19.2...@ttoss/react-notifications@1.19.3) (2022-12-24)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.19.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.19.1...@ttoss/react-notifications@1.19.2) (2022-12-22)

**Note:** Version bump only for package @ttoss/react-notifications

## [1.19.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-notifications@1.19.0...@ttoss/react-notifications@1.19.1) (2022-12-19)

### Bug Fixes

- add side effects to false ([#108](https://github.com/ttoss/ttoss/issues/108)) ([859e083](https://github.com/ttoss/ttoss/commit/859e083c2dbdb6ede32f449df9341343c6de995e))

# 1.19.0 (2022-12-18)

### Features

- update ui, notifications and i18n packages ([#94](https://github.com/ttoss/ttoss/issues/94)) ([928862d](https://github.com/ttoss/ttoss/commit/928862d01c276d645e1aac67e086d7b06939bf27))
