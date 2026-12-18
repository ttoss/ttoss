# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.11.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.11.0...%40ttoss%2Fauth-postgresdb%400.11.1) (2026-12-18)

**Note:** Version bump only for package @ttoss/auth-postgresdb

# [0.11.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.10.1...%40ttoss%2Fauth-postgresdb%400.11.0) (2026-12-09)

### Features

- **auth-postgresdb:** auth stores for tokens, rate limits and users; refresh token families ([#1511](https://github.com/ttoss/ttoss/issues/1511)) ([bf8c2c5](https://github.com/ttoss/ttoss/commit/bf8c2c5d7bf5bbb7358101f34b8e819fb38b3f6c))

## [0.10.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.10.0...%40ttoss%2Fauth-postgresdb%400.10.1) (2026-12-09)

**Note:** Version bump only for package @ttoss/auth-postgresdb

# [0.10.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.9.3...%40ttoss%2Fauth-postgresdb%400.10.0) (2026-12-09)

- fix(auth-core)!: redeem an authorization code once under concurrent token requests (#1506) ([0e83a7a](https://github.com/ttoss/ttoss/commit/0e83a7ae5eb866ede0ca7f2208068b70558b9e36)), closes [#1506](https://github.com/ttoss/ttoss/issues/1506)

### BREAKING CHANGES

- custom AuthCodeStore implementations must replace get
  and delete with consume(code), which atomically removes the code and
  returns it, or undefined if it is unknown or already redeemed.

## [0.9.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.9.2...%40ttoss%2Fauth-postgresdb%400.9.3) (2026-12-09)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## [0.9.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.9.1...%40ttoss%2Fauth-postgresdb%400.9.2) (2026-12-09)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## 0.9.1 (2026-12-09)

### Bug Fixes

- **theme:** the Oca layout.container no longer forces a 1200px minimum width ([#1484](https://github.com/ttoss/ttoss/issues/1484)) ([f6451fa](https://github.com/ttoss/ttoss/commit/f6451fa058931fc6441a8a349ca159a1e2056278))

# 0.9.0 (2026-11-28)

### Features

- **http-server-mcp:** a failed tool call carries the REST error envelope as structured content ([#1463](https://github.com/ttoss/ttoss/issues/1463)) ([4856bd8](https://github.com/ttoss/ttoss/commit/4856bd8335a3580c052ea0697abf50092ee588b6))

## [0.8.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.8.1...%40ttoss%2Fauth-postgresdb%400.8.2) (2026-11-16)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## [0.8.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.8.0...%40ttoss%2Fauth-postgresdb%400.8.1) (2026-11-13)

**Note:** Version bump only for package @ttoss/auth-postgresdb

# [0.8.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.7.1...%40ttoss%2Fauth-postgresdb%400.8.0) (2026-11-13)

- fix(auth-core)!: atomic consume for refresh tokens and one-time tokens (#1452) ([8c8021b](https://github.com/ttoss/ttoss/commit/8c8021b803112c58d9b2159d5436f6fbb063c747)), closes [#1452](https://github.com/ttoss/ttoss/issues/1452)

### BREAKING CHANGES

- custom RefreshTokenStore implementations must add consume,
  and OneTimeTokenStore.delete must report whether it removed the row.

## [0.7.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.7.0...%40ttoss%2Fauth-postgresdb%400.7.1) (2026-11-10)

**Note:** Version bump only for package @ttoss/auth-postgresdb

# [0.7.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.6.2...%40ttoss%2Fauth-postgresdb%400.7.0) (2026-11-10)

### Features

- **auth-postgresdb:** pending authorization store; auth-core returns resume params ([#1437](https://github.com/ttoss/ttoss/issues/1437)) ([ad12dd7](https://github.com/ttoss/ttoss/commit/ad12dd7a81665d3dced3741ef0026e5ef5f1ef7d))

## [0.6.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.6.1...%40ttoss%2Fauth-postgresdb%400.6.2) (2026-11-10)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## 0.6.1 (2026-11-09)

**Note:** Version bump only for package @ttoss/auth-postgresdb

# 0.6.0 (2026-10-27)

### Features

- **openapi-codegen:** refuse items without type: array ([#1353](https://github.com/ttoss/ttoss/issues/1353)) ([2b00f2a](https://github.com/ttoss/ttoss/commit/2b00f2af65002c7c6b4750904b4464b229cd7387))

# 0.5.0 (2026-10-21)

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

## [0.4.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.4.1...%40ttoss%2Fauth-postgresdb%400.4.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## [0.4.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.4.0...%40ttoss%2Fauth-postgresdb%400.4.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/auth-postgresdb

# [0.4.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-postgresdb%400.3.5...%40ttoss%2Fauth-postgresdb%400.4.0) (2026-10-14)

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

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/auth-postgresdb@0.3.4...@ttoss/auth-postgresdb@0.3.5) (2026-10-09)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## [0.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/auth-postgresdb@0.3.3...@ttoss/auth-postgresdb@0.3.4) (2026-10-07)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## [0.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/auth-postgresdb@0.3.2...@ttoss/auth-postgresdb@0.3.3) (2026-10-07)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## 0.3.2 (2026-10-06)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-postgresdb@0.3.0...@ttoss/auth-postgresdb@0.3.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/auth-postgresdb

# 0.3.0 (2026-09-30)

### Bug Fixes

- **auth:** hash client secrets at rest instead of storing plaintext ([#1182](https://github.com/ttoss/ttoss/issues/1182)) ([8f7b24e](https://github.com/ttoss/ttoss/commit/8f7b24ea7c74779d5ddf52d41f05fa0e075349da))

### Features

- **auth-postgresdb:** add durable Postgres OAuth stores and models ([#1179](https://github.com/ttoss/ttoss/issues/1179)) ([0a8de01](https://github.com/ttoss/ttoss/commit/0a8de01e0ea81fd020f328f67ac1e8d9d4848c7a))

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-postgresdb@0.2.0...@ttoss/auth-postgresdb@0.2.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/auth-postgresdb

# 0.2.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## [0.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/auth-postgresdb@0.1.5...@ttoss/auth-postgresdb@0.1.6) (2026-09-16)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## 0.1.5 (2026-09-15)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## 0.1.4 (2026-09-06)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## [0.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/auth-postgresdb@0.1.2...@ttoss/auth-postgresdb@0.1.3) (2026-08-31)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## 0.1.2 (2026-08-31)

**Note:** Version bump only for package @ttoss/auth-postgresdb

## [0.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-postgresdb@0.1.0...@ttoss/auth-postgresdb@0.1.1) (2026-07-30)

### Bug Fixes

- **auth:** hash client secrets at rest instead of storing plaintext ([#1182](https://github.com/ttoss/ttoss/issues/1182)) ([8f7b24e](https://github.com/ttoss/ttoss/commit/8f7b24ea7c74779d5ddf52d41f05fa0e075349da))

# 0.1.0 (2026-07-30)

### Features

- **auth-postgresdb:** add durable Postgres OAuth stores and models ([#1179](https://github.com/ttoss/ttoss/issues/1179)) ([0a8de01](https://github.com/ttoss/ttoss/commit/0a8de01e0ea81fd020f328f67ac1e8d9d4848c7a))
