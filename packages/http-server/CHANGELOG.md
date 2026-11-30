# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.15.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server%400.15.3...%40ttoss%2Fhttp-server%400.15.4) (2026-11-30)

### Bug Fixes

- **http-server:** keep the koa type on app for consumers ([#1478](https://github.com/ttoss/ttoss/issues/1478)) ([fe79bcf](https://github.com/ttoss/ttoss/commit/fe79bcfaa85a755a0c4919915b00ea9324a970b5))
- **http-server:** keep the stream body patch through tree shaking ([#1479](https://github.com/ttoss/ttoss/issues/1479)) ([ea4ae47](https://github.com/ttoss/ttoss/commit/ea4ae470d7b8b6b0faec7296268922cbc7b0a0d4))

## [0.15.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server%400.15.2...%40ttoss%2Fhttp-server%400.15.3) (2026-11-30)

### Bug Fixes

- **http-server:** a stream body erroring on destroy does not crash the process ([#1477](https://github.com/ttoss/ttoss/issues/1477)) ([5efffc4](https://github.com/ttoss/ttoss/commit/5efffc4b7194e4ef0f2dc5d5dd697651b3b06ed1))

## [0.15.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server%400.15.1...%40ttoss%2Fhttp-server%400.15.2) (2026-11-25)

### Bug Fixes

- update vulnerable dependencies (multer 2.5.0 + audit fix) ([#1469](https://github.com/ttoss/ttoss/issues/1469)) ([74d8359](https://github.com/ttoss/ttoss/commit/74d8359e057434516fd85991014769e2b93f73bd))

## 0.15.1 (2026-11-16)

**Note:** Version bump only for package @ttoss/http-server

# 0.15.0 (2026-10-21)

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **errors:** add @ttoss/errors; http-server and auth-core adopt it ([#1306](https://github.com/ttoss/ttoss/issues/1306)) ([b5b7a11](https://github.com/ttoss/ttoss/commit/b5b7a1193c9b5e231a7a8d3ef6362e9ce9e58570))
- **http-server,http-server-mcp:** rate limiting and an MCP surface budget ([#1315](https://github.com/ttoss/ttoss/issues/1315)) ([58962fe](https://github.com/ttoss/ttoss/commit/58962fea89af4f8a7460be4fb8f99f674a8f75b5))
- i18n boundary adapters (appsync-api, http-server, MCP) and LocalizedText ([#1266](https://github.com/ttoss/ttoss/issues/1266)) ([297b436](https://github.com/ttoss/ttoss/commit/297b436523c11809746ee56f8abd6a0463767935)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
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

## [0.14.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server%400.14.1...%40ttoss%2Fhttp-server%400.14.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/http-server

## [0.14.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server%400.14.0...%40ttoss%2Fhttp-server%400.14.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/http-server

# [0.14.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server%400.13.1...%40ttoss%2Fhttp-server%400.14.0) (2026-10-14)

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

## [0.13.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.13.0...@ttoss/http-server@0.13.1) (2026-10-09)

**Note:** Version bump only for package @ttoss/http-server

# [0.13.0](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.12.2...@ttoss/http-server@0.13.0) (2026-10-09)

### Features

- **http-server,http-server-mcp:** rate limiting and an MCP surface budget ([#1315](https://github.com/ttoss/ttoss/issues/1315)) ([58962fe](https://github.com/ttoss/ttoss/commit/58962fea89af4f8a7460be4fb8f99f674a8f75b5))

## [0.12.2](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.12.1...@ttoss/http-server@0.12.2) (2026-10-07)

**Note:** Version bump only for package @ttoss/http-server

## [0.12.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.12.0...@ttoss/http-server@0.12.1) (2026-10-07)

**Note:** Version bump only for package @ttoss/http-server

# 0.12.0 (2026-10-06)

### Features

- **errors:** add @ttoss/errors; http-server and auth-core adopt it ([#1306](https://github.com/ttoss/ttoss/issues/1306)) ([b5b7a11](https://github.com/ttoss/ttoss/commit/b5b7a1193c9b5e231a7a8d3ef6362e9ce9e58570))

## [0.11.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.11.0...@ttoss/http-server@0.11.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/http-server

# 0.11.0 (2026-09-30)

### Features

- **http-server:** add toHttpError and applyHttpErrorHeaders ([#1178](https://github.com/ttoss/ttoss/issues/1178)) ([5cfb144](https://github.com/ttoss/ttoss/commit/5cfb144712ba40d0d16394d39393bc58ba41923c))
- i18n boundary adapters (appsync-api, http-server, MCP) and LocalizedText ([#1266](https://github.com/ttoss/ttoss/issues/1266)) ([297b436](https://github.com/ttoss/ttoss/commit/297b436523c11809746ee56f8abd6a0463767935))
- **ids,postgresdb,http-server,http-server-mcp-openapi:** public ids, atomically, in-process dispatch and full tool schemas ([#1282](https://github.com/ttoss/ttoss/issues/1282)) ([274114c](https://github.com/ttoss/ttoss/commit/274114c689488d51c03f2240b932f860d7eb72ac))

## [0.10.4](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.10.3...@ttoss/http-server@0.10.4) (2026-09-29)

**Note:** Version bump only for package @ttoss/http-server

## [0.10.3](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.10.2...@ttoss/http-server@0.10.3) (2026-09-29)

**Note:** Version bump only for package @ttoss/http-server

## [0.10.2](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.10.1...@ttoss/http-server@0.10.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/http-server

## [0.10.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.10.0...@ttoss/http-server@0.10.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/http-server

# [0.10.0](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.9.0...@ttoss/http-server@0.10.0) (2026-09-28)

### Features

- i18n boundary adapters (appsync-api, http-server, MCP) and LocalizedText ([#1266](https://github.com/ttoss/ttoss/issues/1266)) ([297b436](https://github.com/ttoss/ttoss/commit/297b436523c11809746ee56f8abd6a0463767935))

# 0.9.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.8.1 (2026-08-31)

**Note:** Version bump only for package @ttoss/http-server

# 0.8.0 (2026-07-30)

### Bug Fixes

- **docs/website:** exclude fsl-bench from API doc generation ([#1166](https://github.com/ttoss/ttoss/issues/1166)) ([0fd372f](https://github.com/ttoss/ttoss/commit/0fd372f60fcd787e515d228bf70cc84c1352ce57))

### Features

- **http-server:** add toHttpError and applyHttpErrorHeaders ([#1178](https://github.com/ttoss/ttoss/issues/1178)) ([5cfb144](https://github.com/ttoss/ttoss/commit/5cfb144712ba40d0d16394d39393bc58ba41923c))

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.7.0...@ttoss/http-server@0.7.1) (2026-06-14)

**Note:** Version bump only for package @ttoss/http-server

# 0.7.0 (2026-06-14)

### Features

- **auth-core:** add OAuth 2.1 authorization-server primitives ([#1045](https://github.com/ttoss/ttoss/issues/1045)) ([7b8e90d](https://github.com/ttoss/ttoss/commit/7b8e90d5d47d9d993279f650c22156be6e4eef43))

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.6.0...@ttoss/http-server@0.6.1) (2026-06-10)

**Note:** Version bump only for package @ttoss/http-server

# [0.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.18...@ttoss/http-server@0.6.0) (2026-06-05)

### Features

- **http-server:** re-export Context, Next, and Middleware types from koa ([#1025](https://github.com/ttoss/ttoss/issues/1025)) ([7be08d5](https://github.com/ttoss/ttoss/commit/7be08d57c222f954ecf79119afb2219db5245116))

## [0.5.18](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.17...@ttoss/http-server@0.5.18) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.5.17](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.16...@ttoss/http-server@0.5.17) (2026-06-05)

**Note:** Version bump only for package @ttoss/http-server

## [0.5.16](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.15...@ttoss/http-server@0.5.16) (2026-06-05)

**Note:** Version bump only for package @ttoss/http-server

## [0.5.15](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.14...@ttoss/http-server@0.5.15) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.5.14](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.13...@ttoss/http-server@0.5.14) (2026-06-03)

**Note:** Version bump only for package @ttoss/http-server

## [0.5.13](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.12...@ttoss/http-server@0.5.13) (2026-06-02)

**Note:** Version bump only for package @ttoss/http-server

## 0.5.12 (2026-05-13)

### Bug Fixes

- **forms:** map field.value to checked prop in FormFieldSwitch ([#981](https://github.com/ttoss/ttoss/issues/981)) ([9581d66](https://github.com/ttoss/ttoss/commit/9581d66470293699f775009698e5cc1d0eaeeee1))

## [0.5.11](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.10...@ttoss/http-server@0.5.11) (2026-04-23)

**Note:** Version bump only for package @ttoss/http-server

## 0.5.10 (2026-04-23)

**Note:** Version bump only for package @ttoss/http-server

## [0.5.9](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.5.8...@ttoss/http-server@0.5.9) (2026-04-07)

### Bug Fixes

- **@ttoss/http-server:** RouterContext now exports with full generic signature ([#929](https://github.com/ttoss/ttoss/issues/929)) ([75b6adb](https://github.com/ttoss/ttoss/commit/75b6adb00d6fecd60b4697b46eae46a0c4847709))

## 0.5.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.5.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.5.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/http-server

## 0.5.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/http-server

## 0.5.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/http-server

## 0.5.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/http-server

## 0.5.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.5.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/http-server

# 0.5.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 0.4.1 (2026-02-15)

### Bug Fixes

- disabled auxiliary checkbox ([#857](https://github.com/ttoss/ttoss/issues/857)) ([7704df6](https://github.com/ttoss/ttoss/commit/7704df618093dd60d89f8ba1a866840b51e84e9b))

# 0.4.0 (2026-01-17)

### Features

- **http-server:** export serve middleware for static file serving ([#853](https://github.com/ttoss/ttoss/issues/853)) ([658c331](https://github.com/ttoss/ttoss/commit/658c331780d55d3953f8a7c3f46812221abe3bb2))

## 0.3.2 (2026-01-05)

### Bug Fixes

- http server exports ([66d6010](https://github.com/ttoss/ttoss/commit/66d6010225f18836b2f1930799914924cac08e45))

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.3.0...@ttoss/http-server@0.3.1) (2025-12-28)

### Bug Fixes

- import and require ([4404d5d](https://github.com/ttoss/ttoss/commit/4404d5dd48645e417ca89ff2b959b0f2b526d33b))

# 0.3.0 (2025-12-27)

### Features

- create http-server mcp ([#819](https://github.com/ttoss/ttoss/issues/819)) ([1566679](https://github.com/ttoss/ttoss/commit/156667902440d0de2ae2fc4729b2d5c72ddc8604))

# 0.2.0 (2025-12-27)

### Features

- create http-server mcp ([#819](https://github.com/ttoss/ttoss/issues/819)) ([1566679](https://github.com/ttoss/ttoss/commit/156667902440d0de2ae2fc4729b2d5c72ddc8604))

## [0.1.16](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.15...@ttoss/http-server@0.1.16) (2025-11-22)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.15](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.14...@ttoss/http-server@0.1.15) (2025-11-21)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.14](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.13...@ttoss/http-server@0.1.14) (2025-11-19)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.13](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.12...@ttoss/http-server@0.1.13) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.1.12](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.11...@ttoss/http-server@0.1.12) (2025-10-12)

**Note:** Version bump only for package @ttoss/http-server

## 0.1.11 (2025-10-12)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.10](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.9...@ttoss/http-server@0.1.10) (2025-08-05)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.9](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.8...@ttoss/http-server@0.1.9) (2025-07-04)

**Note:** Version bump only for package @ttoss/http-server

## 0.1.8 (2025-06-20)

**Note:** Version bump only for package @ttoss/http-server

## 0.1.7 (2025-03-02)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.5...@ttoss/http-server@0.1.6) (2024-12-31)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.4...@ttoss/http-server@0.1.5) (2024-12-31)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.3...@ttoss/http-server@0.1.4) (2024-12-04)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.2...@ttoss/http-server@0.1.3) (2024-12-02)

**Note:** Version bump only for package @ttoss/http-server

## 0.1.2 (2024-11-26)

**Note:** Version bump only for package @ttoss/http-server

## [0.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server@0.1.0...@ttoss/http-server@0.1.1) (2024-10-03)

**Note:** Version bump only for package @ttoss/http-server

# 0.1.0 (2024-09-27)

### Features

- create http-server package ([#598](https://github.com/ttoss/ttoss/issues/598)) ([b285dc6](https://github.com/ttoss/ttoss/commit/b285dc6f976cdb8cef916306021d3343146d401e))
