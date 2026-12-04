# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.21.3 (2026-12-04)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.21.2 (2026-11-16)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.21.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flanding-pages%400.21.0...%40ttoss%2Flanding-pages%400.21.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/landing-pages

# 0.21.0 (2026-10-21)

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

## [0.20.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flanding-pages%400.20.0...%40ttoss%2Flanding-pages%400.20.1) (2026-10-20)

**Note:** Version bump only for package @ttoss/landing-pages

# [0.20.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flanding-pages%400.19.0...%40ttoss%2Flanding-pages%400.20.0) (2026-10-14)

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

# [0.19.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flanding-pages%400.18.0...%40ttoss%2Flanding-pages%400.19.0) (2026-10-14)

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

# 0.18.0 (2026-10-14)

### Features

- **geovis,geovis-workspace:** 3D polygon extrusion, a view-mode choi… ([#1308](https://github.com/ttoss/ttoss/issues/1308)) ([8ecea5c](https://github.com/ttoss/ttoss/commit/8ecea5c8167762c009c8c62c9d0dc004519e021e))

## [0.17.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.17.0...@ttoss/landing-pages@0.17.1) (2026-10-06)

**Note:** Version bump only for package @ttoss/landing-pages

# 0.17.0 (2026-10-01)

### Features

- **i18n-core:** tell whether a reference renders in the instance's locale ([#1276](https://github.com/ttoss/ttoss/issues/1276)) ([21f046f](https://github.com/ttoss/ttoss/commit/21f046ffde3266f6a4180d0ea080f860a3a10327))

## 0.16.3 (2026-09-30)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.16.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.16.1...@ttoss/landing-pages@0.16.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.16.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.16.0...@ttoss/landing-pages@0.16.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/landing-pages

# 0.16.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.15.30 (2026-09-04)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.29 (2026-08-31)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.28 (2026-06-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.27](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.26...@ttoss/landing-pages@0.15.27) (2026-06-10)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.26](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.25...@ttoss/landing-pages@0.15.26) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [0.15.25](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.24...@ttoss/landing-pages@0.15.25) (2026-06-09)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.24](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.23...@ttoss/landing-pages@0.15.24) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.15.23](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.22...@ttoss/landing-pages@0.15.23) (2026-06-05)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.22](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.21...@ttoss/landing-pages@0.15.22) (2026-06-05)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.21](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.20...@ttoss/landing-pages@0.15.21) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.15.20](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.19...@ttoss/landing-pages@0.15.20) (2026-06-03)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.19](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.18...@ttoss/landing-pages@0.15.19) (2026-06-02)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.18](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.17...@ttoss/landing-pages@0.15.18) (2026-05-13)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.17](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.16...@ttoss/landing-pages@0.15.17) (2026-05-13)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.16 (2026-05-11)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.15](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.14...@ttoss/landing-pages@0.15.15) (2026-04-23)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.14 (2026-04-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.13](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.8...@ttoss/landing-pages@0.15.13) (2026-04-07)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.12](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.8...@ttoss/landing-pages@0.15.12) (2026-04-07)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.11](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.8...@ttoss/landing-pages@0.15.11) (2026-04-07)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.10](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.8...@ttoss/landing-pages@0.15.10) (2026-04-04)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.15.9](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.15.8...@ttoss/landing-pages@0.15.9) (2026-04-04)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.15.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.15.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.15.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.15.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/landing-pages

# 0.15.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 0.14.2 (2026-03-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.14.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.14.0...@ttoss/landing-pages@0.14.1) (2026-02-23)

**Note:** Version bump only for package @ttoss/landing-pages

# 0.14.0 (2026-02-15)

### Bug Fixes

- disabled auxiliary checkbox ([#857](https://github.com/ttoss/ttoss/issues/857)) ([7704df6](https://github.com/ttoss/ttoss/commit/7704df618093dd60d89f8ba1a866840b51e84e9b))

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## [0.13.9](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.13.8...@ttoss/landing-pages@0.13.9) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [0.13.8](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.13.7...@ttoss/landing-pages@0.13.8) (2026-01-07)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.13.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.13.6...@ttoss/landing-pages@0.13.7) (2026-01-01)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.13.6 (2025-12-30)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.13.5](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.13.4...@ttoss/landing-pages@0.13.5) (2025-12-22)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.13.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.13.3...@ttoss/landing-pages@0.13.4) (2025-12-18)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.13.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.13.2...@ttoss/landing-pages@0.13.3) (2025-12-15)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.13.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.13.1...@ttoss/landing-pages@0.13.2) (2025-12-10)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.13.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.13.0...@ttoss/landing-pages@0.13.1) (2025-12-08)

**Note:** Version bump only for package @ttoss/landing-pages

# 0.13.0 (2025-12-08)

### Features

- enhance selected option styling ([#796](https://github.com/ttoss/ttoss/issues/796)) ([9a740bd](https://github.com/ttoss/ttoss/commit/9a740bd78376852ecd85a020dd7307ea3f7d121e))

## [0.12.65](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.64...@ttoss/landing-pages@0.12.65) (2025-12-04)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.64](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.63...@ttoss/landing-pages@0.12.64) (2025-11-26)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.63](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.62...@ttoss/landing-pages@0.12.63) (2025-11-26)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.62](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.61...@ttoss/landing-pages@0.12.62) (2025-11-24)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.61](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.60...@ttoss/landing-pages@0.12.61) (2025-11-24)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.60](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.59...@ttoss/landing-pages@0.12.60) (2025-11-24)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.59](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.58...@ttoss/landing-pages@0.12.59) (2025-11-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.58](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.57...@ttoss/landing-pages@0.12.58) (2025-11-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.57](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.56...@ttoss/landing-pages@0.12.57) (2025-11-22)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.56](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.55...@ttoss/landing-pages@0.12.56) (2025-11-21)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.55](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.54...@ttoss/landing-pages@0.12.55) (2025-11-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.54](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.53...@ttoss/landing-pages@0.12.54) (2025-11-17)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.53](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.52...@ttoss/landing-pages@0.12.53) (2025-11-11)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.52](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.51...@ttoss/landing-pages@0.12.52) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.12.51](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.50...@ttoss/landing-pages@0.12.51) (2025-10-12)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.50](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.49...@ttoss/landing-pages@0.12.50) (2025-10-12)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.49](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.48...@ttoss/landing-pages@0.12.49) (2025-10-11)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.12.48 (2025-10-06)

### Bug Fixes

- cloud auth permissions ([#726](https://github.com/ttoss/ttoss/issues/726)) ([afeee5a](https://github.com/ttoss/ttoss/commit/afeee5a008b4cf0dd70945a1867fc384f17b7b7f))

## [0.12.47](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.46...@ttoss/landing-pages@0.12.47) (2025-08-05)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.46](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.45...@ttoss/landing-pages@0.12.46) (2025-08-02)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.45](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.44...@ttoss/landing-pages@0.12.45) (2025-07-04)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.44](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.43...@ttoss/landing-pages@0.12.44) (2025-06-20)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.43](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.42...@ttoss/landing-pages@0.12.43) (2025-06-13)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.42](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.41...@ttoss/landing-pages@0.12.42) (2025-06-11)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.41](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.40...@ttoss/landing-pages@0.12.41) (2025-06-06)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.40](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.39...@ttoss/landing-pages@0.12.40) (2025-06-06)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.39](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.38...@ttoss/landing-pages@0.12.39) (2025-06-02)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.38](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.37...@ttoss/landing-pages@0.12.38) (2025-04-30)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.37](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.36...@ttoss/landing-pages@0.12.37) (2025-04-29)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.36](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.35...@ttoss/landing-pages@0.12.36) (2025-04-29)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.35](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.34...@ttoss/landing-pages@0.12.35) (2025-04-29)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.34](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.33...@ttoss/landing-pages@0.12.34) (2025-03-02)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.33](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.32...@ttoss/landing-pages@0.12.33) (2025-02-26)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.32](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.31...@ttoss/landing-pages@0.12.32) (2025-02-11)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.31](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.30...@ttoss/landing-pages@0.12.31) (2025-02-07)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.30](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.29...@ttoss/landing-pages@0.12.30) (2025-02-03)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.29](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.28...@ttoss/landing-pages@0.12.29) (2025-02-03)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.28](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.27...@ttoss/landing-pages@0.12.28) (2025-01-31)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.27](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.26...@ttoss/landing-pages@0.12.27) (2025-01-27)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.26](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.25...@ttoss/landing-pages@0.12.26) (2025-01-24)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.25](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.24...@ttoss/landing-pages@0.12.25) (2025-01-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.24](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.23...@ttoss/landing-pages@0.12.24) (2025-01-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.23](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.22...@ttoss/landing-pages@0.12.23) (2025-01-18)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.22](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.21...@ttoss/landing-pages@0.12.22) (2025-01-13)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.21](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.20...@ttoss/landing-pages@0.12.21) (2025-01-12)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.20](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.19...@ttoss/landing-pages@0.12.20) (2025-01-09)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.19](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.18...@ttoss/landing-pages@0.12.19) (2025-01-09)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.18](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.17...@ttoss/landing-pages@0.12.18) (2025-01-08)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.17](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.16...@ttoss/landing-pages@0.12.17) (2025-01-07)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.16](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.15...@ttoss/landing-pages@0.12.16) (2025-01-07)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.15](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.14...@ttoss/landing-pages@0.12.15) (2025-01-02)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.14](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.13...@ttoss/landing-pages@0.12.14) (2024-12-31)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.13](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.12...@ttoss/landing-pages@0.12.13) (2024-12-31)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.12.12 (2024-12-27)

### Bug Fixes

- add postgresdb to postgresdb-cli dep ([eb574dc](https://github.com/ttoss/ttoss/commit/eb574dcb29fb37c71a9fa378da413f95c68b656a))

## [0.12.11](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.10...@ttoss/landing-pages@0.12.11) (2024-12-02)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.10](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.9...@ttoss/landing-pages@0.12.10) (2024-11-26)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.12.9 (2024-11-22)

### Bug Fixes

- docs ([37143b2](https://github.com/ttoss/ttoss/commit/37143b2dfb515479c825e8eb42542cb306beab10))

## [0.12.8](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.7...@ttoss/landing-pages@0.12.8) (2024-10-03)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.6...@ttoss/landing-pages@0.12.7) (2024-09-27)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.6](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.5...@ttoss/landing-pages@0.12.6) (2024-09-26)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.5](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.4...@ttoss/landing-pages@0.12.5) (2024-09-17)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.3...@ttoss/landing-pages@0.12.4) (2024-09-17)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.2...@ttoss/landing-pages@0.12.3) (2024-09-17)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.1...@ttoss/landing-pages@0.12.2) (2024-09-11)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.12.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.12.0...@ttoss/landing-pages@0.12.1) (2024-09-11)

**Note:** Version bump only for package @ttoss/landing-pages

# [0.12.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.17...@ttoss/landing-pages@0.12.0) (2024-08-29)

### chore

- packages esm only ([#580](https://github.com/ttoss/ttoss/issues/580)) ([6fb3f9b](https://github.com/ttoss/ttoss/commit/6fb3f9b859ceb1c2b89dd5a97465ac7d7dd4f3a2))

### BREAKING CHANGES

- react packages is esm only now

## [0.11.17](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.16...@ttoss/landing-pages@0.11.17) (2024-08-28)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.16](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.15...@ttoss/landing-pages@0.11.16) (2024-08-20)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.15](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.14...@ttoss/landing-pages@0.11.15) (2024-08-20)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.11.14 (2024-08-15)

### Bug Fixes

- change package name ([223ac3c](https://github.com/ttoss/ttoss/commit/223ac3cebe0c047e9a91e464de2151fc06187eee))

## [0.11.13](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.12...@ttoss/landing-pages@0.11.13) (2024-06-28)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.12](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.11...@ttoss/landing-pages@0.11.12) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))
- remove workspace protocol from peerdeps ([31314d7](https://github.com/ttoss/ttoss/commit/31314d7a0c300751993f8558f21e37c8152f0483))

## [0.11.11](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.10...@ttoss/landing-pages@0.11.11) (2024-05-31)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.10](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.9...@ttoss/landing-pages@0.11.10) (2024-05-18)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.9](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.8...@ttoss/landing-pages@0.11.9) (2024-05-04)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.8](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.7...@ttoss/landing-pages@0.11.8) (2024-04-27)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.6...@ttoss/landing-pages@0.11.7) (2024-04-17)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.6](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.5...@ttoss/landing-pages@0.11.6) (2024-04-17)

**Note:** Version bump only for package @ttoss/landing-pages

## 0.11.5 (2024-04-11)

### Bug Fixes

- return correct user email ([#523](https://github.com/ttoss/ttoss/issues/523)) ([0db4935](https://github.com/ttoss/ttoss/commit/0db493553f8b9c748b7edf4cd47bdbeeb5f53ee0))

## [0.11.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.3...@ttoss/landing-pages@0.11.4) (2024-03-07)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.2...@ttoss/landing-pages@0.11.3) (2024-02-29)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.1...@ttoss/landing-pages@0.11.2) (2024-02-24)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.11.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.11.0...@ttoss/landing-pages@0.11.1) (2024-02-22)

**Note:** Version bump only for package @ttoss/landing-pages

# 0.11.0 (2024-01-30)

### Features

- principal tag mapping ([#468](https://github.com/ttoss/ttoss/issues/468)) ([cb9a135](https://github.com/ttoss/ttoss/commit/cb9a1355a179e65939aa8b215dfa0d624268b2b0))

## [0.10.15](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.14...@ttoss/landing-pages@0.10.15) (2023-12-12)

### Bug Fixes

- upload template when size is big ([#453](https://github.com/ttoss/ttoss/issues/453)) ([59371b7](https://github.com/ttoss/ttoss/commit/59371b7eb9befa006ffe316541f60dfc534dcbd4))

## [0.10.14](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.13...@ttoss/landing-pages@0.10.14) (2023-12-05)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.13](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.12...@ttoss/landing-pages@0.10.13) (2023-12-01)

### Bug Fixes

- package.json config error ([#436](https://github.com/ttoss/ttoss/issues/436)) ([868a3dd](https://github.com/ttoss/ttoss/commit/868a3dd033061d82edfc5a93497d0b91ac2e98e8))

## [0.10.12](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.11...@ttoss/landing-pages@0.10.12) (2023-11-28)

### Bug Fixes

- remove exports and change to module ([#435](https://github.com/ttoss/ttoss/issues/435)) ([4e6ea74](https://github.com/ttoss/ttoss/commit/4e6ea74fbf646df3f677221ebad78becca2c26d4))

## [0.10.11](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.10...@ttoss/landing-pages@0.10.11) (2023-11-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.10](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.9...@ttoss/landing-pages@0.10.10) (2023-11-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.9](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.8...@ttoss/landing-pages@0.10.9) (2023-11-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.8](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.7...@ttoss/landing-pages@0.10.8) (2023-11-22)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.6...@ttoss/landing-pages@0.10.7) (2023-10-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.6](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.5...@ttoss/landing-pages@0.10.6) (2023-10-10)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.5](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.4...@ttoss/landing-pages@0.10.5) (2023-09-13)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.3...@ttoss/landing-pages@0.10.4) (2023-08-28)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.2...@ttoss/landing-pages@0.10.3) (2023-08-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.1...@ttoss/landing-pages@0.10.2) (2023-08-22)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.10.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.10.0...@ttoss/landing-pages@0.10.1) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

# [0.10.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.10...@ttoss/landing-pages@0.10.0) (2023-08-15)

### Features

- create ttoss react-icons package ([#404](https://github.com/ttoss/ttoss/issues/404)) ([cd4c990](https://github.com/ttoss/ttoss/commit/cd4c990743da9bfd9d243d84adc38ad778824cc5))

## [0.9.10](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.9...@ttoss/landing-pages@0.9.10) (2023-08-15)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.9.9](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.8...@ttoss/landing-pages@0.9.9) (2023-07-17)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.9.8](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.7...@ttoss/landing-pages@0.9.8) (2023-07-13)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.9.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.6...@ttoss/landing-pages@0.9.7) (2023-07-05)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.9.6](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.5...@ttoss/landing-pages@0.9.6) (2023-06-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.9.5](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.4...@ttoss/landing-pages@0.9.5) (2023-06-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.9.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.3...@ttoss/landing-pages@0.9.4) (2023-06-12)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.9.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.2...@ttoss/landing-pages@0.9.3) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [0.9.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.1...@ttoss/landing-pages@0.9.2) (2023-06-12)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.9.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.9.0...@ttoss/landing-pages@0.9.1) (2023-06-06)

**Note:** Version bump only for package @ttoss/landing-pages

# [0.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.12...@ttoss/landing-pages@0.9.0) (2023-06-05)

### Features

- improve layouts module ([#377](https://github.com/ttoss/ttoss/issues/377)) ([f1d1578](https://github.com/ttoss/ttoss/commit/f1d15781930a8ec7d86e8f8c92f42335157ce7e2))

## [0.8.12](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.11...@ttoss/landing-pages@0.8.12) (2023-06-02)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.11](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.10...@ttoss/landing-pages@0.8.11) (2023-05-30)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.10](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.9...@ttoss/landing-pages@0.8.10) (2023-05-26)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.9](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.8...@ttoss/landing-pages@0.8.9) (2023-05-24)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.8](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.7...@ttoss/landing-pages@0.8.8) (2023-05-23)

### Bug Fixes

- add dotenv to deploy app ([#363](https://github.com/ttoss/ttoss/issues/363)) ([351e985](https://github.com/ttoss/ttoss/commit/351e9853b6efce90f8bbf012098bfa5c8fd071a8))

## [0.8.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.6...@ttoss/landing-pages@0.8.7) (2023-05-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.6](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.5...@ttoss/landing-pages@0.8.6) (2023-05-16)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.5](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.4...@ttoss/landing-pages@0.8.5) (2023-05-16)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.3...@ttoss/landing-pages@0.8.4) (2023-05-14)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.2...@ttoss/landing-pages@0.8.3) (2023-05-12)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.1...@ttoss/landing-pages@0.8.2) (2023-05-12)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.8.0...@ttoss/landing-pages@0.8.1) (2023-05-10)

**Note:** Version bump only for package @ttoss/landing-pages

# [0.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.7.3...@ttoss/landing-pages@0.8.0) (2023-05-06)

### Features

- modal component working ([#333](https://github.com/ttoss/ttoss/issues/333)) ([adbf424](https://github.com/ttoss/ttoss/commit/adbf424b46aead19028b998c6e99ed8b2b7a8eb8))

## [0.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.7.2...@ttoss/landing-pages@0.7.3) (2023-05-03)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.7.1...@ttoss/landing-pages@0.7.2) (2023-05-02)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.7.0...@ttoss/landing-pages@0.7.1) (2023-04-28)

**Note:** Version bump only for package @ttoss/landing-pages

# [0.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.44...@ttoss/landing-pages@0.7.0) (2023-04-28)

### Features

- add retain to critical resources ([#312](https://github.com/ttoss/ttoss/issues/312)) ([288e9de](https://github.com/ttoss/ttoss/commit/288e9de4021f7b8109487e593d5a55c8f4798b92))

## [0.6.44](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.43...@ttoss/landing-pages@0.6.44) (2023-04-27)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.43](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.42...@ttoss/landing-pages@0.6.43) (2023-04-27)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.42](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.41...@ttoss/landing-pages@0.6.42) (2023-04-26)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.41](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.40...@ttoss/landing-pages@0.6.41) (2023-04-25)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.40](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.39...@ttoss/landing-pages@0.6.40) (2023-04-24)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.39](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.38...@ttoss/landing-pages@0.6.39) (2023-04-21)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.38](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.37...@ttoss/landing-pages@0.6.38) (2023-04-20)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.37](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.36...@ttoss/landing-pages@0.6.37) (2023-04-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.36](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.35...@ttoss/landing-pages@0.6.36) (2023-04-18)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.35](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.34...@ttoss/landing-pages@0.6.35) (2023-04-18)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.34](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.33...@ttoss/landing-pages@0.6.34) (2023-04-18)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.33](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.32...@ttoss/landing-pages@0.6.33) (2023-04-16)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.32](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.31...@ttoss/landing-pages@0.6.32) (2023-04-14)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.31](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.30...@ttoss/landing-pages@0.6.31) (2023-04-13)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.30](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.29...@ttoss/landing-pages@0.6.30) (2023-04-13)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.29](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.28...@ttoss/landing-pages@0.6.29) (2023-04-12)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.28](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.27...@ttoss/landing-pages@0.6.28) (2023-04-06)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.27](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.26...@ttoss/landing-pages@0.6.27) (2023-04-06)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.26](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.25...@ttoss/landing-pages@0.6.26) (2023-04-05)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.25](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.24...@ttoss/landing-pages@0.6.25) (2023-04-05)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.24](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.23...@ttoss/landing-pages@0.6.24) (2023-04-05)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.23](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.22...@ttoss/landing-pages@0.6.23) (2023-04-04)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.22](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.21...@ttoss/landing-pages@0.6.22) (2023-04-03)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.21](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.20...@ttoss/landing-pages@0.6.21) (2023-04-03)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.20](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.19...@ttoss/landing-pages@0.6.20) (2023-03-31)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.19](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.18...@ttoss/landing-pages@0.6.19) (2023-03-31)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.18](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.17...@ttoss/landing-pages@0.6.18) (2023-03-30)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.17](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.16...@ttoss/landing-pages@0.6.17) (2023-03-29)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.16](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.15...@ttoss/landing-pages@0.6.16) (2023-03-26)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.15](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.14...@ttoss/landing-pages@0.6.15) (2023-03-26)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.14](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.13...@ttoss/landing-pages@0.6.14) (2023-03-22)

### Bug Fixes

- add type button as default ([#252](https://github.com/ttoss/ttoss/issues/252)) ([6429e7c](https://github.com/ttoss/ttoss/commit/6429e7c30e286a98316de9b109129c1b094f6680))

## [0.6.13](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.12...@ttoss/landing-pages@0.6.13) (2023-03-20)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.12](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.11...@ttoss/landing-pages@0.6.12) (2023-03-17)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.11](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.10...@ttoss/landing-pages@0.6.11) (2023-03-16)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.10](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.9...@ttoss/landing-pages@0.6.10) (2023-03-15)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.9](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.7...@ttoss/landing-pages@0.6.9) (2023-03-14)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.8](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.7...@ttoss/landing-pages@0.6.8) (2023-03-14)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.6...@ttoss/landing-pages@0.6.7) (2023-03-07)

### Bug Fixes

- **@ttoss/cloud-auth:** retain user pool ([#229](https://github.com/ttoss/ttoss/issues/229)) ([82c454c](https://github.com/ttoss/ttoss/commit/82c454c75baffea045b2a9d26e713e93d8da12f6))

## [0.6.6](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.5...@ttoss/landing-pages@0.6.6) (2023-03-03)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.5](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.4...@ttoss/landing-pages@0.6.5) (2023-03-01)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.3...@ttoss/landing-pages@0.6.4) (2023-02-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.2...@ttoss/landing-pages@0.6.3) (2023-02-23)

### Bug Fixes

- radio reset checked ([#210](https://github.com/ttoss/ttoss/issues/210)) ([7ccfaa1](https://github.com/ttoss/ttoss/commit/7ccfaa12cbcd0ed9a666348a5faaa79629c727fd))

## [0.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.1...@ttoss/landing-pages@0.6.2) (2023-02-15)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.6.0...@ttoss/landing-pages@0.6.1) (2023-02-09)

**Note:** Version bump only for package @ttoss/landing-pages

# 0.6.0 (2023-02-02)

### Features

- container ([#175](https://github.com/ttoss/ttoss/issues/175)) ([6ce60e7](https://github.com/ttoss/ttoss/commit/6ce60e7618818ca479d70ee1ee42cb2f02ca57b4))

# 0.5.0 (2023-01-11)

### Features

- task 445/improve cloud auth pedro arantes ([#148](https://github.com/ttoss/ttoss/issues/148)) ([e019266](https://github.com/ttoss/ttoss/commit/e0192663adf6b5a2a82eb0743827dba5ac72f85f))

## [0.4.8](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.4.7...@ttoss/landing-pages@0.4.8) (2022-12-30)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.4.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.4.6...@ttoss/landing-pages@0.4.7) (2022-12-24)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.4.5...@ttoss/landing-pages@0.4.6) (2022-12-22)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.4.4...@ttoss/landing-pages@0.4.5) (2022-12-19)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.4.3...@ttoss/landing-pages@0.4.4) (2022-12-18)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.4.2...@ttoss/landing-pages@0.4.3) (2022-12-17)

### Bug Fixes

- make terezinha farm config private ([5a35424](https://github.com/ttoss/ttoss/commit/5a354243dc236a17e865500ea8ac0ba09d5b2cd2))
- manually update published packages ([8f891be](https://github.com/ttoss/ttoss/commit/8f891bee55997a9455c45299a6eee58811a556f2))

## [0.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.4.1...@ttoss/landing-pages@0.4.2) (2022-12-16)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.4.0...@ttoss/landing-pages@0.4.1) (2022-12-16)

**Note:** Version bump only for package @ttoss/landing-pages

# [0.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.3.1...@ttoss/landing-pages@0.4.0) (2022-12-13)

### Features

- ui infinite linear progress ([#79](https://github.com/ttoss/ttoss/issues/79)) ([5a9d0a5](https://github.com/ttoss/ttoss/commit/5a9d0a5f6ea2475590ea46f57571bc9208f9c2c5))

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.3.0...@ttoss/landing-pages@0.3.1) (2022-12-10)

**Note:** Version bump only for package @ttoss/landing-pages

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.7...@ttoss/landing-pages@0.3.0) (2022-11-29)

### Features

- add new eslint rules ([#68](https://github.com/ttoss/ttoss/issues/68)) ([0a8c213](https://github.com/ttoss/ttoss/commit/0a8c213c1eae99a063448983e7fba83ebca4a609))

# [0.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.7...@ttoss/landing-pages@0.2.0) (2022-11-29)

### Features

- add new eslint rules ([#68](https://github.com/ttoss/ttoss/issues/68)) ([0a8c213](https://github.com/ttoss/ttoss/commit/0a8c213c1eae99a063448983e7fba83ebca4a609))

## [0.1.7](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.6...@ttoss/landing-pages@0.1.7) (2022-11-29)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.5...@ttoss/landing-pages@0.1.6) (2022-11-23)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.4...@ttoss/landing-pages@0.1.5) (2022-11-16)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.3...@ttoss/landing-pages@0.1.4) (2022-11-11)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.2...@ttoss/landing-pages@0.1.3) (2022-11-04)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.1...@ttoss/landing-pages@0.1.2) (2022-10-31)

**Note:** Version bump only for package @ttoss/landing-pages

## [0.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.1.0...@ttoss/landing-pages@0.1.1) (2022-10-31)

**Note:** Version bump only for package @ttoss/landing-pages

# [0.1.0](https://github.com/ttoss/ttoss/compare/@ttoss/landing-pages@0.0.2...@ttoss/landing-pages@0.1.0) (2022-10-17)

### Features

- add blog on ttoss website ([#55](https://github.com/ttoss/ttoss/issues/55)) ([0fb54e5](https://github.com/ttoss/ttoss/commit/0fb54e53714309da6691eb8f200dc7d560b9b69e))

## 0.0.2 (2022-10-14)

**Note:** Version bump only for package @ttoss/landing-pages
