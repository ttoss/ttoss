# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# 0.9.0 (2026-12-09)

### Features

- **iam:** add @ttoss/iam, policy-based access control ([#1485](https://github.com/ttoss/ttoss/issues/1485)) ([907c74c](https://github.com/ttoss/ttoss/commit/907c74c306717a2c35a822db9268c24f20054d34))
- **ids:** custom alphabets and inner underscores in public id prefixes ([#1496](https://github.com/ttoss/ttoss/issues/1496)) ([da38f4d](https://github.com/ttoss/ttoss/commit/da38f4dc366ad2b45c17c9a8739228b05e364ca0))

## 0.8.1 (2026-11-16)

**Note:** Version bump only for package @ttoss/ids

# 0.8.0 (2026-10-21)

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **ids,postgresdb,http-server,http-server-mcp-openapi:** public ids, atomically, in-process dispatch and full tool schemas ([#1282](https://github.com/ttoss/ttoss/issues/1282)) ([274114c](https://github.com/ttoss/ttoss/commit/274114c689488d51c03f2240b932f860d7eb72ac))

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

## [0.7.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fids%400.7.0...%40ttoss%2Fids%400.7.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/ids

# 0.7.0 (2026-10-14)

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

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.6.0...@ttoss/ids@0.6.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/ids

# 0.6.0 (2026-09-30)

### Features

- **ids,postgresdb,http-server,http-server-mcp-openapi:** public ids, atomically, in-process dispatch and full tool schemas ([#1282](https://github.com/ttoss/ttoss/issues/1282)) ([274114c](https://github.com/ttoss/ttoss/commit/274114c689488d51c03f2240b932f860d7eb72ac))

## [0.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.5.0...@ttoss/ids@0.5.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/ids

# 0.5.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.4.19 (2026-08-31)

**Note:** Version bump only for package @ttoss/ids

## 0.4.18 (2026-06-10)

**Note:** Version bump only for package @ttoss/ids

## [0.4.17](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.4.16...@ttoss/ids@0.4.17) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.4.16](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.4.15...@ttoss/ids@0.4.16) (2026-06-05)

**Note:** Version bump only for package @ttoss/ids

## [0.4.15](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.4.14...@ttoss/ids@0.4.15) (2026-06-05)

**Note:** Version bump only for package @ttoss/ids

## [0.4.14](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.4.13...@ttoss/ids@0.4.14) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.4.13](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.4.12...@ttoss/ids@0.4.13) (2026-06-03)

**Note:** Version bump only for package @ttoss/ids

## [0.4.12](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.4.11...@ttoss/ids@0.4.12) (2026-06-02)

**Note:** Version bump only for package @ttoss/ids

## 0.4.11 (2026-05-13)

### Bug Fixes

- **forms:** map field.value to checked prop in FormFieldSwitch ([#981](https://github.com/ttoss/ttoss/issues/981)) ([9581d66](https://github.com/ttoss/ttoss/commit/9581d66470293699f775009698e5cc1d0eaeeee1))

## [0.4.10](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.4.9...@ttoss/ids@0.4.10) (2026-04-23)

**Note:** Version bump only for package @ttoss/ids

## 0.4.9 (2026-04-23)

**Note:** Version bump only for package @ttoss/ids

## 0.4.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.4.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.4.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/ids

## 0.4.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/ids

## 0.4.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/ids

## 0.4.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/ids

## 0.4.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.4.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/ids

# 0.4.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 0.3.14 (2026-02-15)

### Bug Fixes

- disabled auxiliary checkbox ([#857](https://github.com/ttoss/ttoss/issues/857)) ([7704df6](https://github.com/ttoss/ttoss/commit/7704df618093dd60d89f8ba1a866840b51e84e9b))

## [0.3.13](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.12...@ttoss/ids@0.3.13) (2025-11-22)

**Note:** Version bump only for package @ttoss/ids

## [0.3.12](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.11...@ttoss/ids@0.3.12) (2025-11-22)

**Note:** Version bump only for package @ttoss/ids

## [0.3.11](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.10...@ttoss/ids@0.3.11) (2025-11-21)

**Note:** Version bump only for package @ttoss/ids

## [0.3.10](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.9...@ttoss/ids@0.3.10) (2025-11-19)

**Note:** Version bump only for package @ttoss/ids

## [0.3.9](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.8...@ttoss/ids@0.3.9) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.3.8](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.7...@ttoss/ids@0.3.8) (2025-10-12)

**Note:** Version bump only for package @ttoss/ids

## 0.3.7 (2025-10-12)

**Note:** Version bump only for package @ttoss/ids

## [0.3.6](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.5...@ttoss/ids@0.3.6) (2025-08-05)

**Note:** Version bump only for package @ttoss/ids

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.4...@ttoss/ids@0.3.5) (2025-07-04)

**Note:** Version bump only for package @ttoss/ids

## 0.3.4 (2025-06-20)

**Note:** Version bump only for package @ttoss/ids

## 0.3.3 (2025-03-02)

**Note:** Version bump only for package @ttoss/ids

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.3.1...@ttoss/ids@0.3.2) (2024-12-31)

**Note:** Version bump only for package @ttoss/ids

## 0.3.1 (2024-12-31)

### Bug Fixes

- remove sequelize-typescript import star ([df41d4d](https://github.com/ttoss/ttoss/commit/df41d4d03b7696cb2f30648e91f56e9e2cad8013))

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.14...@ttoss/ids@0.3.0) (2024-12-02)

### Features

- Graphql api esm ([#620](https://github.com/ttoss/ttoss/issues/620)) ([24c821b](https://github.com/ttoss/ttoss/commit/24c821bc5b8270f7d32d7f1a7784f876a86964a0))

## 0.2.14 (2024-11-26)

**Note:** Version bump only for package @ttoss/ids

## [0.2.13](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.12...@ttoss/ids@0.2.13) (2024-10-03)

**Note:** Version bump only for package @ttoss/ids

## [0.2.12](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.11...@ttoss/ids@0.2.12) (2024-09-27)

**Note:** Version bump only for package @ttoss/ids

## [0.2.11](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.10...@ttoss/ids@0.2.11) (2024-09-26)

**Note:** Version bump only for package @ttoss/ids

## 0.2.10 (2024-09-17)

**Note:** Version bump only for package @ttoss/ids

## [0.2.9](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.8...@ttoss/ids@0.2.9) (2024-08-28)

**Note:** Version bump only for package @ttoss/ids

## [0.2.8](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.7...@ttoss/ids@0.2.8) (2024-08-20)

**Note:** Version bump only for package @ttoss/ids

## 0.2.7 (2024-08-20)

**Note:** Version bump only for package @ttoss/ids

## [0.2.6](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.5...@ttoss/ids@0.2.6) (2024-06-28)

**Note:** Version bump only for package @ttoss/ids

## [0.2.5](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.4...@ttoss/ids@0.2.5) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))

## [0.2.4](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.3...@ttoss/ids@0.2.4) (2024-05-18)

**Note:** Version bump only for package @ttoss/ids

## [0.2.3](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.2...@ttoss/ids@0.2.3) (2024-05-04)

**Note:** Version bump only for package @ttoss/ids

## [0.2.2](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.1...@ttoss/ids@0.2.2) (2024-04-27)

**Note:** Version bump only for package @ttoss/ids

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/ids@0.2.0...@ttoss/ids@0.2.1) (2024-04-17)

**Note:** Version bump only for package @ttoss/ids

# 0.2.0 (2024-04-17)

### Features

- add components table ([#514](https://github.com/ttoss/ttoss/issues/514)) ([958f79c](https://github.com/ttoss/ttoss/commit/958f79c6ee7301b6c7b3671f7c846a1f6a2c7b03))

## 0.1.1 (2024-02-24)

**Note:** Version bump only for package @ttoss/ids

# 0.1.0 (2024-01-12)

### Features

- ids package ([#473](https://github.com/ttoss/ttoss/issues/473)) ([6de85e9](https://github.com/ttoss/ttoss/commit/6de85e9f8ce00a7044084b9765886d8ddd3a2dc4))
