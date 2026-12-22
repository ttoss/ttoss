# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# 0.38.0 (2026-12-22)

- fix(auth-core)!: redeem an authorization code once under concurrent token requests (#1506) ([0e83a7a](https://github.com/ttoss/ttoss/commit/0e83a7ae5eb866ede0ca7f2208068b70558b9e36)), closes [#1506](https://github.com/ttoss/ttoss/issues/1506)

### Performance Improvements

- **appsync-api:** build the schema once per handler, not per invocation ([#1518](https://github.com/ttoss/ttoss/issues/1518)) ([e5f3464](https://github.com/ttoss/ttoss/commit/e5f3464e01f273d33d5aac5b9e8b9bdf2a691321))

### BREAKING CHANGES

- custom AuthCodeStore implementations must replace get
  and delete with consume(code), which atomically removes the code and
  returns it, or undefined if it is unknown or already redeemed.

# 0.37.0 (2026-12-09)

### Features

- **iam:** add @ttoss/iam, policy-based access control ([#1485](https://github.com/ttoss/ttoss/issues/1485)) ([907c74c](https://github.com/ttoss/ttoss/commit/907c74c306717a2c35a822db9268c24f20054d34))

# [0.36.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fappsync-api%400.35.2...%40ttoss%2Fappsync-api%400.36.0) (2026-11-23)

### Features

- **cloud-auth:** configurable user-existence errors and password policy ([#1465](https://github.com/ttoss/ttoss/issues/1465)) ([4b2378c](https://github.com/ttoss/ttoss/commit/4b2378c92528e09ff5e116bc5e082cbb93fed523))

## 0.35.2 (2026-11-16)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.35.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fappsync-api%400.35.0...%40ttoss%2Fappsync-api%400.35.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/appsync-api

# 0.35.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **appsync-api:** apply enum argument defaults and values when middlewares are set ([#1286](https://github.com/ttoss/ttoss/issues/1286)) ([4a9a2f3](https://github.com/ttoss/ttoss/commit/4a9a2f3e1a0032c2695fdebfb08ba582f0390c22))
- **appsync-api:** give resolvers a projection-capable info so connection count works ([#1335](https://github.com/ttoss/ttoss/issues/1335)) ([fbbbc03](https://github.com/ttoss/ttoss/commit/fbbbc03ba0d8e0374e251fd25b8368faa7737293))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **errors,i18n-core,appsync-api:** code plus values for errors whose thrower holds no copy ([#1311](https://github.com/ttoss/ttoss/issues/1311)) ([cdd82e0](https://github.com/ttoss/ttoss/commit/cdd82e0bf41817084685891920106f2f4f26658b))
- **errors:** add @ttoss/errors; http-server and auth-core adopt it ([#1306](https://github.com/ttoss/ttoss/issues/1306)) ([b5b7a11](https://github.com/ttoss/ttoss/commit/b5b7a1193c9b5e231a7a8d3ef6362e9ce9e58570))
- explicit ids in *.persisted.messages files, and pt-BR for components, forms, react-auth-core ([#1267](https://github.com/ttoss/ttoss/issues/1267)) ([6333695](https://github.com/ttoss/ttoss/commit/63336959e3e06e8e0ba9d244291bc897440c74e3)), closes [#1266](https://github.com/ttoss/ttoss/issues/1266)
- i18n boundary adapters (appsync-api, http-server, MCP) and LocalizedText ([#1266](https://github.com/ttoss/ttoss/issues/1266)) ([297b436](https://github.com/ttoss/ttoss/commit/297b436523c11809746ee56f8abd6a0463767935)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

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

## [0.34.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fappsync-api%400.34.1...%40ttoss%2Fappsync-api%400.34.2) (2026-10-16)

### Bug Fixes

- **appsync-api:** give resolvers a projection-capable info so connection count works ([#1335](https://github.com/ttoss/ttoss/issues/1335)) ([fbbbc03](https://github.com/ttoss/ttoss/commit/fbbbc03ba0d8e0374e251fd25b8368faa7737293))

## [0.34.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fappsync-api%400.34.0...%40ttoss%2Fappsync-api%400.34.1) (2026-10-15)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.34.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fappsync-api%400.33.0...%40ttoss%2Fappsync-api%400.34.0) (2026-10-14)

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

# [0.33.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fappsync-api%400.32.0...%40ttoss%2Fappsync-api%400.33.0) (2026-10-14)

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

# 0.32.0 (2026-10-14)

### Features

- **geovis,geovis-workspace:** 3D polygon extrusion, a view-mode choi… ([#1308](https://github.com/ttoss/ttoss/issues/1308)) ([8ecea5c](https://github.com/ttoss/ttoss/commit/8ecea5c8167762c009c8c62c9d0dc004519e021e))

## [0.31.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.31.0...@ttoss/appsync-api@0.31.1) (2026-10-07)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.31.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.30.0...@ttoss/appsync-api@0.31.0) (2026-10-07)

### Features

- **errors,i18n-core,appsync-api:** code plus values for errors whose thrower holds no copy ([#1311](https://github.com/ttoss/ttoss/issues/1311)) ([cdd82e0](https://github.com/ttoss/ttoss/commit/cdd82e0bf41817084685891920106f2f4f26658b))

# 0.30.0 (2026-10-06)

### Features

- **errors:** add @ttoss/errors; http-server and auth-core adopt it ([#1306](https://github.com/ttoss/ttoss/issues/1306)) ([b5b7a11](https://github.com/ttoss/ttoss/commit/b5b7a1193c9b5e231a7a8d3ef6362e9ce9e58570))

## [0.29.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.29.1...@ttoss/appsync-api@0.29.2) (2026-10-01)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.29.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.29.0...@ttoss/appsync-api@0.29.1) (2026-10-01)

### Bug Fixes

- **appsync-api:** apply enum argument defaults and values when middlewares are set ([#1286](https://github.com/ttoss/ttoss/issues/1286)) ([4a9a2f3](https://github.com/ttoss/ttoss/commit/4a9a2f3e1a0032c2695fdebfb08ba582f0390c22))

# 0.29.0 (2026-09-30)

### Features

- explicit ids in \*.persisted.messages files, and pt-BR for components, forms, react-auth-core ([#1267](https://github.com/ttoss/ttoss/issues/1267)) ([6333695](https://github.com/ttoss/ttoss/commit/63336959e3e06e8e0ba9d244291bc897440c74e3))
- i18n boundary adapters (appsync-api, http-server, MCP) and LocalizedText ([#1266](https://github.com/ttoss/ttoss/issues/1266)) ([297b436](https://github.com/ttoss/ttoss/commit/297b436523c11809746ee56f8abd6a0463767935))

## [0.28.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.28.2...@ttoss/appsync-api@0.28.3) (2026-09-29)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.28.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.28.1...@ttoss/appsync-api@0.28.2) (2026-09-29)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.28.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.28.0...@ttoss/appsync-api@0.28.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.28.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.27.0...@ttoss/appsync-api@0.28.0) (2026-09-28)

### Features

- explicit ids in \*.persisted.messages files, and pt-BR for components, forms, react-auth-core ([#1267](https://github.com/ttoss/ttoss/issues/1267)) ([6333695](https://github.com/ttoss/ttoss/commit/63336959e3e06e8e0ba9d244291bc897440c74e3))

# [0.27.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.26.0...@ttoss/appsync-api@0.27.0) (2026-09-28)

### Features

- i18n boundary adapters (appsync-api, http-server, MCP) and LocalizedText ([#1266](https://github.com/ttoss/ttoss/issues/1266)) ([297b436](https://github.com/ttoss/ttoss/commit/297b436523c11809746ee56f8abd6a0463767935))

# 0.26.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.25.1 (2026-08-31)

**Note:** Version bump only for package @ttoss/appsync-api

# 0.25.0 (2026-08-05)

### Features

- **http-server-mcp:** serve the MCP 2026-07-28 revision alongside 2025-era traffic ([#1171](https://github.com/ttoss/ttoss/issues/1171)) ([b9fcc16](https://github.com/ttoss/ttoss/commit/b9fcc16e66c4c1df8277af956d0301e695f6ea4b))

## 0.24.16 (2026-07-03)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.15](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.14...@ttoss/appsync-api@0.24.15) (2026-06-10)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.14](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.13...@ttoss/appsync-api@0.24.14) (2026-06-09)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.13](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.12...@ttoss/appsync-api@0.24.13) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.24.12](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.11...@ttoss/appsync-api@0.24.12) (2026-06-05)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.11](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.10...@ttoss/appsync-api@0.24.11) (2026-06-05)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.10](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.9...@ttoss/appsync-api@0.24.10) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.24.9](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.8...@ttoss/appsync-api@0.24.9) (2026-06-03)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.8](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.7...@ttoss/appsync-api@0.24.8) (2026-06-02)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.7](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.6...@ttoss/appsync-api@0.24.7) (2026-05-18)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.6](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.5...@ttoss/appsync-api@0.24.6) (2026-05-14)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.5](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.4...@ttoss/appsync-api@0.24.5) (2026-05-14)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.3...@ttoss/appsync-api@0.24.4) (2026-05-13)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.2...@ttoss/appsync-api@0.24.3) (2026-05-13)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.24.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.1...@ttoss/appsync-api@0.24.2) (2026-05-11)

### Bug Fixes

- export types on appsync api ([efe98ad](https://github.com/ttoss/ttoss/commit/efe98ad459c6ca764d452b640b72bc4a7c32db4a))

## [0.24.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.24.0...@ttoss/appsync-api@0.24.1) (2026-04-28)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.24.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.23.13...@ttoss/appsync-api@0.24.0) (2026-04-24)

### Features

- **appsync-api:** add AppSyncInfo type and createAppSyncMiddleware helper ([#959](https://github.com/ttoss/ttoss/issues/959)) ([7aade83](https://github.com/ttoss/ttoss/commit/7aade83af812eb9dbd2580204982697546e790ea))

## [0.23.13](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.23.12...@ttoss/appsync-api@0.23.13) (2026-04-23)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.23.12 (2026-04-23)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.23.11 (2026-04-09)

### Bug Fixes

- main.sh ([3e8f3f8](https://github.com/ttoss/ttoss/commit/3e8f3f892187bce9f16a21193c9cb2f98bfd448e))

## 0.23.10 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.23.9 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.23.8 (2026-04-01)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.23.7 (2026-04-01)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.23.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.23.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.23.4 (2026-03-31)

### Bug Fixes

- issue 900 ([#902](https://github.com/ttoss/ttoss/issues/902)) ([9c2e0a4](https://github.com/ttoss/ttoss/commit/9c2e0a4cafd09cee396845c6f1512fcb92ed7840)), closes [#903](https://github.com/ttoss/ttoss/issues/903)
- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.23.3 (2026-03-31)

### Bug Fixes

- issue 900 ([#902](https://github.com/ttoss/ttoss/issues/902)) ([9c2e0a4](https://github.com/ttoss/ttoss/commit/9c2e0a4cafd09cee396845c6f1512fcb92ed7840)), closes [#903](https://github.com/ttoss/ttoss/issues/903)

## [0.23.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.23.1...@ttoss/appsync-api@0.23.2) (2026-03-31)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.23.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.23.0...@ttoss/appsync-api@0.23.1) (2026-03-23)

### Bug Fixes

- issue 900 ([#902](https://github.com/ttoss/ttoss/issues/902)) ([9c2e0a4](https://github.com/ttoss/ttoss/commit/9c2e0a4cafd09cee396845c6f1512fcb92ed7840)), closes [#903](https://github.com/ttoss/ttoss/issues/903)

# [0.23.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.15...@ttoss/appsync-api@0.23.0) (2026-03-20)

### Features

- appsync create context ([#899](https://github.com/ttoss/ttoss/issues/899)) ([7ebb5b2](https://github.com/ttoss/ttoss/commit/7ebb5b278d3604f8348b97c0d5d57abfe21b1d31))

## 0.22.15 (2026-03-20)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.22.14 (2026-02-15)

### Bug Fixes

- disabled auxiliary checkbox ([#857](https://github.com/ttoss/ttoss/issues/857)) ([7704df6](https://github.com/ttoss/ttoss/commit/7704df618093dd60d89f8ba1a866840b51e84e9b))

## 0.22.13 (2026-01-12)

### Bug Fixes

- lambda postgres query ([5f83de8](https://github.com/ttoss/ttoss/commit/5f83de840ddbd7789343ca2aeb81c981a6266303))

## 0.22.12 (2025-12-04)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.11](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.10...@ttoss/appsync-api@0.22.11) (2025-11-24)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.10](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.9...@ttoss/appsync-api@0.22.10) (2025-11-24)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.9](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.8...@ttoss/appsync-api@0.22.9) (2025-11-22)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.8](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.7...@ttoss/appsync-api@0.22.8) (2025-11-22)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.7](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.6...@ttoss/appsync-api@0.22.7) (2025-11-21)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.6](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.5...@ttoss/appsync-api@0.22.6) (2025-11-19)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.5](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.4...@ttoss/appsync-api@0.22.5) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.22.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.3...@ttoss/appsync-api@0.22.4) (2025-10-30)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.2...@ttoss/appsync-api@0.22.3) (2025-10-12)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.22.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.22.1...@ttoss/appsync-api@0.22.2) (2025-10-12)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.22.1 (2025-10-12)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.22.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.21.2...@ttoss/appsync-api@0.22.0) (2025-09-02)

### Features

- cloud auth lambda triggers ([#724](https://github.com/ttoss/ttoss/issues/724)) ([78d268a](https://github.com/ttoss/ttoss/commit/78d268a19bf82bc7c9a449fc4f672d6cd66aba51))

## [0.21.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.21.1...@ttoss/appsync-api@0.21.2) (2025-08-05)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.21.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.21.0...@ttoss/appsync-api@0.21.1) (2025-07-04)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.21.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.20.5...@ttoss/appsync-api@0.21.0) (2025-06-30)

### Features

- docs color tokens ([#625](https://github.com/ttoss/ttoss/issues/625)) ([5826a91](https://github.com/ttoss/ttoss/commit/5826a91292852f69b87dfbce1391230a4f33e752))

## 0.20.5 (2025-06-20)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.20.4 (2025-03-02)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.20.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.20.2...@ttoss/appsync-api@0.20.3) (2025-01-07)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.20.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.20.1...@ttoss/appsync-api@0.20.2) (2025-01-02)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.20.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.20.0...@ttoss/appsync-api@0.20.1) (2024-12-31)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.20.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.19.2...@ttoss/appsync-api@0.20.0) (2024-12-31)

### Features

- update to nodejs20 ([#633](https://github.com/ttoss/ttoss/issues/633)) ([cdc68c6](https://github.com/ttoss/ttoss/commit/cdc68c631c05ed1814ca1fc34e2cd52ba4a67172))

## [0.19.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.19.1...@ttoss/appsync-api@0.19.2) (2024-12-31)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.19.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.19.0...@ttoss/appsync-api@0.19.1) (2024-12-05)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.19.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.36...@ttoss/appsync-api@0.19.0) (2024-12-02)

### Features

- Graphql api esm ([#620](https://github.com/ttoss/ttoss/issues/620)) ([24c821b](https://github.com/ttoss/ttoss/commit/24c821bc5b8270f7d32d7f1a7784f876a86964a0))

## 0.18.36 (2024-11-26)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.35](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.34...@ttoss/appsync-api@0.18.35) (2024-10-03)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.34](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.33...@ttoss/appsync-api@0.18.34) (2024-09-27)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.33](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.32...@ttoss/appsync-api@0.18.33) (2024-09-26)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.32](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.31...@ttoss/appsync-api@0.18.32) (2024-09-17)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.31](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.30...@ttoss/appsync-api@0.18.31) (2024-08-29)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.30](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.29...@ttoss/appsync-api@0.18.30) (2024-08-28)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.29](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.28...@ttoss/appsync-api@0.18.29) (2024-08-20)

**Note:** Version bump only for package @ttoss/appsync-api

## 0.18.28 (2024-08-20)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.27](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.26...@ttoss/appsync-api@0.18.27) (2024-08-02)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.26](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.25...@ttoss/appsync-api@0.18.26) (2024-06-28)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.25](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.24...@ttoss/appsync-api@0.18.25) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))
- remove workspace protocol from peerdeps ([31314d7](https://github.com/ttoss/ttoss/commit/31314d7a0c300751993f8558f21e37c8152f0483))

## [0.18.24](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.23...@ttoss/appsync-api@0.18.24) (2024-05-31)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.23](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.22...@ttoss/appsync-api@0.18.23) (2024-05-29)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.22](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.21...@ttoss/appsync-api@0.18.22) (2024-05-20)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.21](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.20...@ttoss/appsync-api@0.18.21) (2024-05-20)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.20](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.19...@ttoss/appsync-api@0.18.20) (2024-05-18)

### Bug Fixes

- remove dist folder before build ([#554](https://github.com/ttoss/ttoss/issues/554)) ([df626b6](https://github.com/ttoss/ttoss/commit/df626b6010d7592ca340f97e6353afdaf2210a74))

## [0.18.19](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.18...@ttoss/appsync-api@0.18.19) (2024-05-18)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.18](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.17...@ttoss/appsync-api@0.18.18) (2024-05-16)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.17](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.16...@ttoss/appsync-api@0.18.17) (2024-05-14)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.16](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.15...@ttoss/appsync-api@0.18.16) (2024-05-14)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.15](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.14...@ttoss/appsync-api@0.18.15) (2024-05-04)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.14](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.13...@ttoss/appsync-api@0.18.14) (2024-05-04)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.13](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.12...@ttoss/appsync-api@0.18.13) (2024-04-30)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.12](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.11...@ttoss/appsync-api@0.18.12) (2024-04-27)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.11](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.10...@ttoss/appsync-api@0.18.11) (2024-04-26)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.10](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.9...@ttoss/appsync-api@0.18.10) (2024-04-17)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.9](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.8...@ttoss/appsync-api@0.18.9) (2024-04-17)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.8](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.7...@ttoss/appsync-api@0.18.8) (2024-04-11)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.7](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.6...@ttoss/appsync-api@0.18.7) (2024-04-09)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.6](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.5...@ttoss/appsync-api@0.18.6) (2024-03-28)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.5](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.4...@ttoss/appsync-api@0.18.5) (2024-03-04)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.3...@ttoss/appsync-api@0.18.4) (2024-02-24)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.2...@ttoss/appsync-api@0.18.3) (2024-01-30)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.1...@ttoss/appsync-api@0.18.2) (2024-01-29)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.18.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.18.0...@ttoss/appsync-api@0.18.1) (2024-01-12)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.18.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.12...@ttoss/appsync-api@0.18.0) (2024-01-03)

### Features

- add custom domain appsync-api ([#470](https://github.com/ttoss/ttoss/issues/470)) ([cec0bac](https://github.com/ttoss/ttoss/commit/cec0bac1f54518b3217ab78f33e673c42fcecaa5))

## [0.17.12](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.11...@ttoss/appsync-api@0.17.12) (2024-01-02)

### Bug Fixes

- appsync enum substitution ([#466](https://github.com/ttoss/ttoss/issues/466)) ([d557568](https://github.com/ttoss/ttoss/commit/d557568937d08218bcaf46c3844d20a0781588ce))

## [0.17.11](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.10...@ttoss/appsync-api@0.17.11) (2023-12-20)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.10](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.9...@ttoss/appsync-api@0.17.10) (2023-12-12)

### Bug Fixes

- upload template when size is big ([#453](https://github.com/ttoss/ttoss/issues/453)) ([59371b7](https://github.com/ttoss/ttoss/commit/59371b7eb9befa006ffe316541f60dfc534dcbd4))

## [0.17.9](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.8...@ttoss/appsync-api@0.17.9) (2023-12-05)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.8](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.7...@ttoss/appsync-api@0.17.8) (2023-12-01)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.7](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.6...@ttoss/appsync-api@0.17.7) (2023-12-01)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.6](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.5...@ttoss/appsync-api@0.17.6) (2023-11-28)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.5](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.4...@ttoss/appsync-api@0.17.5) (2023-11-23)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.3...@ttoss/appsync-api@0.17.4) (2023-10-19)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.2...@ttoss/appsync-api@0.17.3) (2023-10-10)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.1...@ttoss/appsync-api@0.17.2) (2023-09-27)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.17.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.17.0...@ttoss/appsync-api@0.17.1) (2023-09-26)

**Note:** Version bump only for package @ttoss/appsync-api

# 0.17.0 (2023-09-26)

### Features

- generate typescript types ([#415](https://github.com/ttoss/ttoss/issues/415)) ([0b752ce](https://github.com/ttoss/ttoss/commit/0b752ce81cb25eb0144396ddcf916add62c68b5a))

# [0.16.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.15.7...@ttoss/appsync-api@0.16.0) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

### Features

- create ttoss react-icons package ([#404](https://github.com/ttoss/ttoss/issues/404)) ([cd4c990](https://github.com/ttoss/ttoss/commit/cd4c990743da9bfd9d243d84adc38ad778824cc5))

## [0.15.7](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.15.6...@ttoss/appsync-api@0.15.7) (2023-08-11)

### Bug Fixes

- limit stackName length ([#402](https://github.com/ttoss/ttoss/issues/402)) ([11dc8e5](https://github.com/ttoss/ttoss/commit/11dc8e56a128f74c26ecbfee17d64ea6dd64f087))

## [0.15.6](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.15.5...@ttoss/appsync-api@0.15.6) (2023-08-03)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.15.5](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.15.4...@ttoss/appsync-api@0.15.5) (2023-07-13)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.15.4](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.15.3...@ttoss/appsync-api@0.15.4) (2023-06-19)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.15.3](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.15.2...@ttoss/appsync-api@0.15.3) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [0.15.2](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.15.1...@ttoss/appsync-api@0.15.2) (2023-06-12)

**Note:** Version bump only for package @ttoss/appsync-api

## [0.15.1](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.15.0...@ttoss/appsync-api@0.15.1) (2023-06-02)

**Note:** Version bump only for package @ttoss/appsync-api

# [0.15.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.14.0...@ttoss/appsync-api@0.15.0) (2023-05-27)

### Features

- add middlewares to graphql-api ([#368](https://github.com/ttoss/ttoss/issues/368)) ([a2311bc](https://github.com/ttoss/ttoss/commit/a2311bcdd47bb5f7cfabce6410ceacd47997bd17))

# [0.14.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.13.1...@ttoss/appsync-api@0.14.0) (2023-05-25)

### Features

- add graphql-api-server ([#365](https://github.com/ttoss/ttoss/issues/365)) ([1a4b03b](https://github.com/ttoss/ttoss/commit/1a4b03bac44cda154ee117940a92ad26f4e3759c))

## 0.13.1 (2023-05-23)

### Bug Fixes

- no matching export SelectProps ([#348](https://github.com/ttoss/ttoss/issues/348)) ([8c1c279](https://github.com/ttoss/ttoss/commit/8c1c279f4715a8520a2a5448c09e7d107e2f7293))

# [0.13.0](https://github.com/ttoss/ttoss/compare/@ttoss/appsync-api@0.12.0...@ttoss/appsync-api@0.13.0) (2023-05-11)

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
