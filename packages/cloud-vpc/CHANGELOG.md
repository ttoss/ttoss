# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.8.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcloud-vpc%400.8.0...%40ttoss%2Fcloud-vpc%400.8.1) (2026-12-03)

### Bug Fixes

- **cloud-vpc:** make the NAT instance user data survive boot ([#1483](https://github.com/ttoss/ttoss/issues/1483)) ([e52fa04](https://github.com/ttoss/ttoss/commit/e52fa04b0efc4dac9f0d6b94049635dc5d236005))

# 0.8.0 (2026-12-03)

### Features

- **cloud-vpc:** optional NAT instance with an Elastic IP for private-subnet egress ([#1482](https://github.com/ttoss/ttoss/issues/1482)) ([14664d2](https://github.com/ttoss/ttoss/commit/14664d275598baa9eb7d7ab6986325cdd0a8a7e2))

## 0.7.2 (2026-11-16)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.7.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcloud-vpc%400.7.0...%40ttoss%2Fcloud-vpc%400.7.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/cloud-vpc

# 0.7.0 (2026-10-21)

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

# [0.6.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcloud-vpc%400.5.0...%40ttoss%2Fcloud-vpc%400.6.0) (2026-10-14)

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

# [0.5.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcloud-vpc%400.4.0...%40ttoss%2Fcloud-vpc%400.5.0) (2026-10-14)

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

# 0.4.0 (2026-10-14)

### Features

- **geovis,geovis-workspace:** 3D polygon extrusion, a view-mode choi… ([#1308](https://github.com/ttoss/ttoss/issues/1308)) ([8ecea5c](https://github.com/ttoss/ttoss/commit/8ecea5c8167762c009c8c62c9d0dc004519e021e))

# 0.3.0 (2026-10-01)

### Features

- **i18n-core:** tell whether a reference renders in the instance's locale ([#1276](https://github.com/ttoss/ttoss/issues/1276)) ([21f046f](https://github.com/ttoss/ttoss/commit/21f046ffde3266f6a4180d0ea080f860a3a10327))

## 0.2.2 (2026-09-30)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.2.0...@ttoss/cloud-vpc@0.2.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/cloud-vpc

# 0.2.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.1.56 (2026-08-31)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.55](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.54...@ttoss/cloud-vpc@0.1.55) (2026-06-10)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.54](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.53...@ttoss/cloud-vpc@0.1.54) (2026-06-09)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.53](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.52...@ttoss/cloud-vpc@0.1.53) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.1.52](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.51...@ttoss/cloud-vpc@0.1.52) (2026-06-05)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.51](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.50...@ttoss/cloud-vpc@0.1.51) (2026-06-05)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.50](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.49...@ttoss/cloud-vpc@0.1.50) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.1.49](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.48...@ttoss/cloud-vpc@0.1.49) (2026-06-03)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.48](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.47...@ttoss/cloud-vpc@0.1.48) (2026-06-02)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.47](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.46...@ttoss/cloud-vpc@0.1.47) (2026-05-18)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.46](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.45...@ttoss/cloud-vpc@0.1.46) (2026-05-14)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.45](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.44...@ttoss/cloud-vpc@0.1.45) (2026-05-14)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.44](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.43...@ttoss/cloud-vpc@0.1.44) (2026-05-13)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.43 (2026-05-13)

### Bug Fixes

- **forms:** map field.value to checked prop in FormFieldSwitch ([#981](https://github.com/ttoss/ttoss/issues/981)) ([9581d66](https://github.com/ttoss/ttoss/commit/9581d66470293699f775009698e5cc1d0eaeeee1))

## [0.1.42](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.41...@ttoss/cloud-vpc@0.1.42) (2026-04-23)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.41 (2026-04-23)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.40 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.1.39 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.1.38 (2026-04-01)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.37 (2026-04-01)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.36 (2026-04-01)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.35 (2026-04-01)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.34 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.1.33 (2026-03-31)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.32](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.31...@ttoss/cloud-vpc@0.1.32) (2026-03-31)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.31 (2026-03-23)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.30 (2026-02-15)

### Bug Fixes

- disabled auxiliary checkbox ([#857](https://github.com/ttoss/ttoss/issues/857)) ([7704df6](https://github.com/ttoss/ttoss/commit/7704df618093dd60d89f8ba1a866840b51e84e9b))

## 0.1.29 (2026-01-12)

### Bug Fixes

- lambda postgres query ([5f83de8](https://github.com/ttoss/ttoss/commit/5f83de840ddbd7789343ca2aeb81c981a6266303))

## 0.1.28 (2025-12-04)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.27](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.26...@ttoss/cloud-vpc@0.1.27) (2025-11-24)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.26](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.25...@ttoss/cloud-vpc@0.1.26) (2025-11-24)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.25](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.24...@ttoss/cloud-vpc@0.1.25) (2025-11-22)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.24](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.23...@ttoss/cloud-vpc@0.1.24) (2025-11-21)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.23](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.22...@ttoss/cloud-vpc@0.1.23) (2025-11-19)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.22](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.21...@ttoss/cloud-vpc@0.1.22) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.1.21](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.20...@ttoss/cloud-vpc@0.1.21) (2025-10-12)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.20 (2025-10-12)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.19](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.18...@ttoss/cloud-vpc@0.1.19) (2025-09-02)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.18](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.17...@ttoss/cloud-vpc@0.1.18) (2025-08-05)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.17](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.16...@ttoss/cloud-vpc@0.1.17) (2025-07-04)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.16 (2025-06-20)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.15 (2025-03-02)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.14](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.13...@ttoss/cloud-vpc@0.1.14) (2025-01-02)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.13](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.12...@ttoss/cloud-vpc@0.1.13) (2024-12-31)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.12 (2024-12-31)

### Bug Fixes

- remove sequelize-typescript import star ([df41d4d](https://github.com/ttoss/ttoss/commit/df41d4d03b7696cb2f30648e91f56e9e2cad8013))

## [0.1.11](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.10...@ttoss/cloud-vpc@0.1.11) (2024-12-02)

**Note:** Version bump only for package @ttoss/cloud-vpc

## 0.1.10 (2024-11-26)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.9](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.8...@ttoss/cloud-vpc@0.1.9) (2024-10-03)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.8](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.7...@ttoss/cloud-vpc@0.1.8) (2024-09-27)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.7](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.6...@ttoss/cloud-vpc@0.1.7) (2024-09-26)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.5...@ttoss/cloud-vpc@0.1.6) (2024-09-17)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.4...@ttoss/cloud-vpc@0.1.5) (2024-08-29)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.3...@ttoss/cloud-vpc@0.1.4) (2024-08-28)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.2...@ttoss/cloud-vpc@0.1.3) (2024-08-20)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.1...@ttoss/cloud-vpc@0.1.2) (2024-08-20)

**Note:** Version bump only for package @ttoss/cloud-vpc

## [0.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/cloud-vpc@0.1.0...@ttoss/cloud-vpc@0.1.1) (2024-08-08)

### Bug Fixes

- export CloudFormation type ([#569](https://github.com/ttoss/ttoss/issues/569)) ([366744b](https://github.com/ttoss/ttoss/commit/366744bc70dbf41062421e3e42a3e91c786cbb28))

# 0.1.0 (2024-08-02)

### Features

- create cloud vpc ([#565](https://github.com/ttoss/ttoss/issues/565)) ([612619c](https://github.com/ttoss/ttoss/commit/612619cfd28fdae2e63013c91f919a392d7ffa3a))
