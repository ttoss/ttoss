# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.7.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-serverless%400.7.3...%40ttoss%2Fhttp-server-serverless%400.7.4) (2026-11-30)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.7.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-serverless%400.7.2...%40ttoss%2Fhttp-server-serverless%400.7.3) (2026-11-30)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.7.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-serverless%400.7.1...%40ttoss%2Fhttp-server-serverless%400.7.2) (2026-11-25)

**Note:** Version bump only for package @ttoss/http-server-serverless

## 0.7.1 (2026-11-16)

**Note:** Version bump only for package @ttoss/http-server-serverless

# 0.7.0 (2026-10-21)

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **http-server-mcp:** streaming option so a buffered host completes subscriptions/listen at once ([#1340](https://github.com/ttoss/ttoss/issues/1340)) ([28b59a3](https://github.com/ttoss/ttoss/commit/28b59a3bffa211487ad4dd88f9ffc683efb3eef8))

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

# [0.6.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-serverless%400.5.2...%40ttoss%2Fhttp-server-serverless%400.6.0) (2026-10-21)

### Features

- **http-server-mcp:** streaming option so a buffered host completes subscriptions/listen at once ([#1340](https://github.com/ttoss/ttoss/issues/1340)) ([28b59a3](https://github.com/ttoss/ttoss/commit/28b59a3bffa211487ad4dd88f9ffc683efb3eef8))

## [0.5.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-serverless%400.5.1...%40ttoss%2Fhttp-server-serverless%400.5.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.5.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-serverless%400.5.0...%40ttoss%2Fhttp-server-serverless%400.5.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/http-server-serverless

# [0.5.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-serverless%400.4.5...%40ttoss%2Fhttp-server-serverless%400.5.0) (2026-10-14)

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

## [0.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.4.4...@ttoss/http-server-serverless@0.4.5) (2026-10-09)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.4.3...@ttoss/http-server-serverless@0.4.4) (2026-10-09)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.4.2...@ttoss/http-server-serverless@0.4.3) (2026-10-07)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.4.1...@ttoss/http-server-serverless@0.4.2) (2026-10-07)

**Note:** Version bump only for package @ttoss/http-server-serverless

## 0.4.1 (2026-10-06)

**Note:** Version bump only for package @ttoss/http-server-serverless

# 0.4.0 (2026-10-01)

### Features

- **i18n-core:** tell whether a reference renders in the instance's locale ([#1276](https://github.com/ttoss/ttoss/issues/1276)) ([21f046f](https://github.com/ttoss/ttoss/commit/21f046ffde3266f6a4180d0ea080f860a3a10327))

## 0.3.6 (2026-09-30)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.3.4...@ttoss/http-server-serverless@0.3.5) (2026-09-29)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.3.3...@ttoss/http-server-serverless@0.3.4) (2026-09-29)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.3.2...@ttoss/http-server-serverless@0.3.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.3.1...@ttoss/http-server-serverless@0.3.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/http-server-serverless

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-serverless@0.3.0...@ttoss/http-server-serverless@0.3.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/http-server-serverless

# 0.3.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.2.2 (2026-08-31)

**Note:** Version bump only for package @ttoss/http-server-serverless

## 0.2.1 (2026-07-30)

### Bug Fixes

- **docs/website:** exclude fsl-bench from API doc generation ([#1166](https://github.com/ttoss/ttoss/issues/1166)) ([0fd372f](https://github.com/ttoss/ttoss/commit/0fd372f60fcd787e515d228bf70cc84c1352ce57))

# 0.2.0 (2026-06-19)

### Features

- **http-server-serverless:** add AWS Lambda adapter that populates rawHeaders ([#1089](https://github.com/ttoss/ttoss/issues/1089)) ([f3ee0e9](https://github.com/ttoss/ttoss/commit/f3ee0e9924fec4c58577c705869d85135c2199d7))
