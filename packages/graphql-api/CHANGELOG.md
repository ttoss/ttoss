# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# 0.17.0 (2026-12-09)

### Features

- **iam:** add @ttoss/iam, policy-based access control ([#1485](https://github.com/ttoss/ttoss/issues/1485)) ([907c74c](https://github.com/ttoss/ttoss/commit/907c74c306717a2c35a822db9268c24f20054d34))

## 0.16.1 (2026-11-16)

**Note:** Version bump only for package @ttoss/graphql-api

# 0.16.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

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

# [0.15.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fgraphql-api%400.14.0...%40ttoss%2Fgraphql-api%400.15.0) (2026-10-14)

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

# 0.14.0 (2026-10-14)

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **http-server,http-server-mcp:** rate limiting and an MCP surface budget ([#1315](https://github.com/ttoss/ttoss/issues/1315)) ([58962fe](https://github.com/ttoss/ttoss/commit/58962fea89af4f8a7460be4fb8f99f674a8f75b5))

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

## [0.13.1](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.13.0...@ttoss/graphql-api@0.13.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/graphql-api

# 0.13.0 (2026-09-30)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [0.12.1](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.12.0...@ttoss/graphql-api@0.12.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/graphql-api

# 0.12.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

# 0.11.0 (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## 0.10.8 (2026-06-10)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.10.7](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.10.6...@ttoss/graphql-api@0.10.7) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.10.6](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.10.5...@ttoss/graphql-api@0.10.6) (2026-06-05)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.10.5](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.10.4...@ttoss/graphql-api@0.10.5) (2026-06-05)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.10.4](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.10.3...@ttoss/graphql-api@0.10.4) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.10.3](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.10.2...@ttoss/graphql-api@0.10.3) (2026-06-03)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.10.2](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.10.1...@ttoss/graphql-api@0.10.2) (2026-06-02)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.10.1 (2026-05-13)

### Bug Fixes

- **forms:** map field.value to checked prop in FormFieldSwitch ([#981](https://github.com/ttoss/ttoss/issues/981)) ([9581d66](https://github.com/ttoss/ttoss/commit/9581d66470293699f775009698e5cc1d0eaeeee1))

# [0.10.0](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.9.11...@ttoss/graphql-api@0.10.0) (2026-04-28)

### Features

- **@ttoss/graphql-api:** export generic ConnectionArgs type ([#965](https://github.com/ttoss/ttoss/issues/965)) ([8a15299](https://github.com/ttoss/ttoss/commit/8a1529943e2324c21d0c966601e4142a85ff7a73))

## [0.9.11](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.9.10...@ttoss/graphql-api@0.9.11) (2026-04-23)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.9.10 (2026-04-23)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.9.9 (2026-04-09)

### Bug Fixes

- main.sh ([3e8f3f8](https://github.com/ttoss/ttoss/commit/3e8f3f892187bce9f16a21193c9cb2f98bfd448e))

## 0.9.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.9.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.9.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.9.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.9.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.9.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.9.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.9.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/graphql-api

# 0.9.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 0.8.17 (2026-02-15)

### Bug Fixes

- disabled auxiliary checkbox ([#857](https://github.com/ttoss/ttoss/issues/857)) ([7704df6](https://github.com/ttoss/ttoss/commit/7704df618093dd60d89f8ba1a866840b51e84e9b))

## [0.8.16](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.15...@ttoss/graphql-api@0.8.16) (2025-11-22)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.15](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.14...@ttoss/graphql-api@0.8.15) (2025-11-22)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.14](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.13...@ttoss/graphql-api@0.8.14) (2025-11-21)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.13](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.12...@ttoss/graphql-api@0.8.13) (2025-11-19)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.12](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.11...@ttoss/graphql-api@0.8.12) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.8.11](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.10...@ttoss/graphql-api@0.8.11) (2025-10-30)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.10](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.9...@ttoss/graphql-api@0.8.10) (2025-10-12)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.9](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.8...@ttoss/graphql-api@0.8.9) (2025-10-12)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.8.8 (2025-10-12)

### Bug Fixes

- i18n ([#739](https://github.com/ttoss/ttoss/issues/739)) ([e54f571](https://github.com/ttoss/ttoss/commit/e54f57143ac7c2bc974737b91c76658a13f4ee72))

## [0.8.7](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.6...@ttoss/graphql-api@0.8.7) (2025-08-05)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.6](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.5...@ttoss/graphql-api@0.8.6) (2025-07-04)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.8.5 (2025-06-20)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.8.4 (2025-03-02)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.3](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.2...@ttoss/graphql-api@0.8.3) (2024-12-31)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.1...@ttoss/graphql-api@0.8.2) (2024-12-31)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.8.0...@ttoss/graphql-api@0.8.1) (2024-12-05)

### Bug Fixes

- graphql-api not adding cjs build ([#624](https://github.com/ttoss/ttoss/issues/624)) ([0da1e16](https://github.com/ttoss/ttoss/commit/0da1e16c577e1fde1ccc4b2df2e94acda35fd249))

# [0.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.7.8...@ttoss/graphql-api@0.8.0) (2024-12-02)

### Features

- Graphql api esm ([#620](https://github.com/ttoss/ttoss/issues/620)) ([24c821b](https://github.com/ttoss/ttoss/commit/24c821bc5b8270f7d32d7f1a7784f876a86964a0))

## 0.7.8 (2024-11-26)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.7.7](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.7.6...@ttoss/graphql-api@0.7.7) (2024-10-03)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.7.6](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.7.5...@ttoss/graphql-api@0.7.6) (2024-09-27)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.7.4...@ttoss/graphql-api@0.7.5) (2024-09-26)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.7.4 (2024-09-17)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.7.2...@ttoss/graphql-api@0.7.3) (2024-08-28)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.7.1...@ttoss/graphql-api@0.7.2) (2024-08-20)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.7.1 (2024-08-20)

**Note:** Version bump only for package @ttoss/graphql-api

# [0.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.6.6...@ttoss/graphql-api@0.7.0) (2024-08-02)

### Features

- create cloud vpc ([#565](https://github.com/ttoss/ttoss/issues/565)) ([612619c](https://github.com/ttoss/ttoss/commit/612619cfd28fdae2e63013c91f919a392d7ffa3a))

## [0.6.6](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.6.5...@ttoss/graphql-api@0.6.6) (2024-06-28)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.6.5](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.6.4...@ttoss/graphql-api@0.6.5) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))

## [0.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.6.3...@ttoss/graphql-api@0.6.4) (2024-05-18)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.6.3](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.6.2...@ttoss/graphql-api@0.6.3) (2024-05-04)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.6.1...@ttoss/graphql-api@0.6.2) (2024-04-27)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.6.0...@ttoss/graphql-api@0.6.1) (2024-04-17)

**Note:** Version bump only for package @ttoss/graphql-api

# 0.6.0 (2024-04-17)

### Features

- add components table ([#514](https://github.com/ttoss/ttoss/issues/514)) ([958f79c](https://github.com/ttoss/ttoss/commit/958f79c6ee7301b6c7b3671f7c846a1f6a2c7b03))

## [0.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.5.2...@ttoss/graphql-api@0.5.3) (2024-03-28)

### Bug Fixes

- resolve issue with graphql-api compiler, closes [#501](https://github.com/ttoss/ttoss/issues/501) ([#511](https://github.com/ttoss/ttoss/issues/511)) ([7610b33](https://github.com/ttoss/ttoss/commit/7610b332b18903c8d6df4845cfc855afef4a6b05))

## [0.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.5.1...@ttoss/graphql-api@0.5.2) (2024-03-04)

**Note:** Version bump only for package @ttoss/graphql-api

## 0.5.1 (2024-02-24)

**Note:** Version bump only for package @ttoss/graphql-api

# [0.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.4.7...@ttoss/graphql-api@0.5.0) (2023-12-20)

### Features

- add --directory option for schemaComposer.ts ([#461](https://github.com/ttoss/ttoss/issues/461)) ([d6c23a2](https://github.com/ttoss/ttoss/commit/d6c23a2bda4d4f5f7a2147f68d5414eb96657278))

## [0.4.7](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.4.6...@ttoss/graphql-api@0.4.7) (2023-12-12)

### Bug Fixes

- upload template when size is big ([#453](https://github.com/ttoss/ttoss/issues/453)) ([59371b7](https://github.com/ttoss/ttoss/commit/59371b7eb9befa006ffe316541f60dfc534dcbd4))

## [0.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.4.5...@ttoss/graphql-api@0.4.6) (2023-12-01)

### Bug Fixes

- package.json config error ([#436](https://github.com/ttoss/ttoss/issues/436)) ([868a3dd](https://github.com/ttoss/ttoss/commit/868a3dd033061d82edfc5a93497d0b91ac2e98e8))

## [0.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.4.4...@ttoss/graphql-api@0.4.5) (2023-11-28)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.4.3...@ttoss/graphql-api@0.4.4) (2023-11-23)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.4.2...@ttoss/graphql-api@0.4.3) (2023-10-10)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.4.1...@ttoss/graphql-api@0.4.2) (2023-09-27)

### Bug Fixes

- create types.ts if not exists ([#418](https://github.com/ttoss/ttoss/issues/418)) ([599e40a](https://github.com/ttoss/ttoss/commit/599e40aba1868d7618075bc161770b8364352159))

## [0.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.4.0...@ttoss/graphql-api@0.4.1) (2023-09-26)

**Note:** Version bump only for package @ttoss/graphql-api

# 0.4.0 (2023-09-26)

### Features

- generate typescript types ([#415](https://github.com/ttoss/ttoss/issues/415)) ([0b752ce](https://github.com/ttoss/ttoss/commit/0b752ce81cb25eb0144396ddcf916add62c68b5a))

## [0.3.6](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.3.5...@ttoss/graphql-api@0.3.6) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.3.4...@ttoss/graphql-api@0.3.5) (2023-07-13)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.3.3...@ttoss/graphql-api@0.3.4) (2023-06-19)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.3.2...@ttoss/graphql-api@0.3.3) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.3.1...@ttoss/graphql-api@0.3.2) (2023-06-12)

**Note:** Version bump only for package @ttoss/graphql-api

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.3.0...@ttoss/graphql-api@0.3.1) (2023-06-02)

**Note:** Version bump only for package @ttoss/graphql-api

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/graphql-api@0.2.0...@ttoss/graphql-api@0.3.0) (2023-05-27)

### Features

- add middlewares to graphql-api ([#368](https://github.com/ttoss/ttoss/issues/368)) ([a2311bc](https://github.com/ttoss/ttoss/commit/a2311bcdd47bb5f7cfabce6410ceacd47997bd17))

# 0.2.0 (2023-05-25)

### Features

- add graphql-api-server ([#365](https://github.com/ttoss/ttoss/issues/365)) ([1a4b03b](https://github.com/ttoss/ttoss/commit/1a4b03bac44cda154ee117940a92ad26f4e3759c))

# 0.1.0 (2023-05-11)

### Features

- graphql api ([#341](https://github.com/ttoss/ttoss/issues/341)) ([a7c6759](https://github.com/ttoss/ttoss/commit/a7c6759c50c9af3f8df78d087c37d35a0bfa743f))

# [0.12.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.11.2...@ttoss/appsync-api@0.12.0) (2023-05-09)

### Features

- add deploy vercel on carlin ([#336](https://github.com/ttoss/ttoss/issues/336)) ([9ca2994](https://github.com/ttoss/ttoss/commit/9ca2994ba1a1050028254c48e22c3fb1a41a086d))

## [0.11.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.11.1...@ttoss/appsync-api@0.11.2) (2023-05-08)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.11.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.11.0...@ttoss/appsync-api@0.11.1) (2023-05-06)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.11.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.14...@ttoss/appsync-api@0.11.0) (2023-04-28)

### Features

- add retain to critical resources ([#312](https://github.com/ttoss/ttoss/issues/312)) ([288e9de](https://github.com/ttoss/ttoss/commit/288e9de4021f7b8109487e593d5a55c8f4798b92))

## [0.10.14](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.13...@ttoss/appsync-api@0.10.14) (2023-04-26)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.13](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.12...@ttoss/appsync-api@0.10.13) (2023-04-25)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.12](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.11...@ttoss/appsync-api@0.10.12) (2023-04-21)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.11](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.10...@ttoss/appsync-api@0.10.11) (2023-04-18)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.10.10 (2023-04-16)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.9](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.8...@ttoss/appsync-api@0.10.9) (2023-04-05)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.8](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.7...@ttoss/appsync-api@0.10.8) (2023-04-05)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.7](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.6...@ttoss/appsync-api@0.10.7) (2023-04-03)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.6](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.5...@ttoss/appsync-api@0.10.6) (2023-03-26)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.5](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.4...@ttoss/appsync-api@0.10.5) (2023-03-22)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.3...@ttoss/appsync-api@0.10.4) (2023-03-21)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.2...@ttoss/appsync-api@0.10.3) (2023-03-20)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.1...@ttoss/appsync-api@0.10.2) (2023-03-19)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.10.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.10.0...@ttoss/appsync-api@0.10.1) (2023-03-16)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.10.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.9.1...@ttoss/appsync-api@0.10.0) (2023-03-10)

### Features

- add headers to context ([#232](https://github.com/ttoss/ttoss/issues/232)) ([c9a135c](https://github.com/ttoss/ttoss/commit/c9a135ce3d666482878bf0c5acd999657c66f6c4))

## [0.9.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.9.0...@ttoss/appsync-api@0.9.1) (2023-03-07)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.8.4...@ttoss/appsync-api@0.9.0) (2023-03-05)

### Features

- improve appsync api ([#225](https://github.com/ttoss/ttoss/issues/225)) ([ded9624](https://github.com/ttoss/ttoss/commit/ded96245b181e546e1bb66a612d1e6cb0768b1e3))

## [0.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.8.3...@ttoss/appsync-api@0.8.4) (2023-02-26)

### Bug Fixes

- update carlin output ([#215](https://github.com/ttoss/ttoss/issues/215)) ([f7a9c24](https://github.com/ttoss/ttoss/commit/f7a9c248042e680120dd3c01efe984b59adcf947))

## [0.8.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.8.2...@ttoss/appsync-api@0.8.3) (2023-02-23)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.8.1...@ttoss/appsync-api@0.8.2) (2023-02-19)

### Bug Fixes

- remove enum resolvers ([#203](https://github.com/ttoss/ttoss/issues/203)) ([c8b9556](https://github.com/ttoss/ttoss/commit/c8b955606a8205b9c191d326b3a48634d9e24aaa))

## [0.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.8.0...@ttoss/appsync-api@0.8.1) (2023-02-19)

### Bug Fixes

- remove comments from sdl ([#202](https://github.com/ttoss/ttoss/issues/202)) ([de3ed19](https://github.com/ttoss/ttoss/commit/de3ed19dc2549da471923d6ca191107ee1fec71b))

# [0.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.7.5...@ttoss/appsync-api@0.8.0) (2023-02-18)

### Features

- add appsync api relay ([#199](https://github.com/ttoss/ttoss/issues/199)) ([1f742ea](https://github.com/ttoss/ttoss/commit/1f742ea24fa6b1caa826f815a91a4c2a0c7b1c5a))

## [0.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.7.4...@ttoss/appsync-api@0.7.5) (2023-02-15)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.7.3...@ttoss/appsync-api@0.7.4) (2023-02-08)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.7.2...@ttoss/appsync-api@0.7.3) (2023-02-02)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.7.1...@ttoss/appsync-api@0.7.2) (2023-01-31)

### Bug Fixes

- add identity to a specific property ([#171](https://github.com/ttoss/ttoss/issues/171)) ([c3ff771](https://github.com/ttoss/ttoss/commit/c3ff771c7249325529e7cafd42859b00fc34e499))

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.7.0...@ttoss/appsync-api@0.7.1) (2023-01-28)

### Bug Fixes

- add user pool config ([#168](https://github.com/ttoss/ttoss/issues/168)) ([edb0911](https://github.com/ttoss/ttoss/commit/edb0911817d2362a7f9f120f8eccf021427cda73))

# [0.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.6.0...@ttoss/appsync-api@0.7.0) (2023-01-19)

### Features

- add environments to appsync api template ([#159](https://github.com/ttoss/ttoss/issues/159)) ([8168e11](https://github.com/ttoss/ttoss/commit/8168e11bd81347b0266d91e839d9ead41e1021de))

# [0.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.5.1...@ttoss/appsync-api@0.6.0) (2023-01-14)

### Features

- add iam auth to appsync-api ([#151](https://github.com/ttoss/ttoss/issues/151)) ([c634cdf](https://github.com/ttoss/ttoss/commit/c634cdfc211ba30802907fd864c8db50a9e8c322))

## [0.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.5.0...@ttoss/appsync-api@0.5.1) (2023-01-11)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.4.4...@ttoss/appsync-api@0.5.0) (2023-01-04)

### Features

- add appsync api server ([#139](https://github.com/ttoss/ttoss/issues/139)) ([3fadee2](https://github.com/ttoss/ttoss/commit/3fadee2d7260cfa948f6d1156792f8d01bcdc77b))

## [0.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.4.3...@ttoss/appsync-api@0.4.4) (2023-01-01)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.4.2...@ttoss/appsync-api@0.4.3) (2022-12-30)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.4.1...@ttoss/appsync-api@0.4.2) (2022-12-30)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.4.0...@ttoss/appsync-api@0.4.1) (2022-12-24)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.3.1...@ttoss/appsync-api@0.4.0) (2022-12-20)

### Features

- add schema validation on appsync api ([#115](https://github.com/ttoss/ttoss/issues/115)) ([6d441d0](https://github.com/ttoss/ttoss/commit/6d441d09ac40e31532f232c3af816c7bc3a27371))

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.3.0...@ttoss/appsync-api@0.3.1) (2022-12-20)

### Bug Fixes

- add carlin as no externals ([#113](https://github.com/ttoss/ttoss/issues/113)) ([9b2a690](https://github.com/ttoss/ttoss/commit/9b2a690f86f4d48d3741032fa00a969cc1850fd7))

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.2.2...@ttoss/appsync-api@0.3.0) (2022-12-20)

### Features

- add build schema to appsync-api ([#111](https://github.com/ttoss/ttoss/issues/111)) ([c6cad94](https://github.com/ttoss/ttoss/commit/c6cad945a415045177708bd98fe1bc3d07761c46))

## 0.2.2 (2022-12-17)

### Bug Fixes

- config dep ([8e29146](https://github.com/ttoss/ttoss/commit/8e29146a089f23f938c0fb1a678d0bb31c30fd60))
- manually update published packages ([8f891be](https://github.com/ttoss/ttoss/commit/8f891bee55997a9455c45299a6eee58811a556f2))

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.2.0...@ttoss/appsync-api@0.2.1) (2022-12-10)

### Bug Fixes

- import lambda layer on appsync-api package ([#76](https://github.com/ttoss/ttoss/issues/76)) ([d21810f](https://github.com/ttoss/ttoss/commit/d21810f8771c4add9b2149ff771ff878b34848bd))

# 0.2.0 (2022-12-10)

### Features

- appsync-api ([#75](https://github.com/ttoss/ttoss/issues/75)) ([1248b34](https://github.com/ttoss/ttoss/commit/1248b345dc2014942bda34b412c46e2a00d078e2))
