# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.2.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%405.2.0...%40ttoss%2Freact-auth-cognito%405.2.1) (2026-12-04)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# 5.2.0 (2026-12-01)

### Features

- **react-auth-cognito:** resolveErrorMessage lets the app explain a failed sign-in or sign-up ([#1481](https://github.com/ttoss/ttoss/issues/1481)) ([8ce796a](https://github.com/ttoss/ttoss/commit/8ce796ac9046494666280410c7afb702be37c52e))

# [5.1.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%405.0.4...%40ttoss%2Freact-auth-cognito%405.1.0) (2026-11-23)

### Features

- **cloud-auth:** configurable user-existence errors and password policy ([#1465](https://github.com/ttoss/ttoss/issues/1465)) ([4b2378c](https://github.com/ttoss/ttoss/commit/4b2378c92528e09ff5e116bc5e082cbb93fed523))

## 5.0.4 (2026-11-16)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 5.0.3 (2026-11-03)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 5.0.2 (2026-10-29)

### Bug Fixes

- **react-auth-cognito:** return the refresh token from getAuthData ([#1374](https://github.com/ttoss/ttoss/issues/1374)) ([54f77dc](https://github.com/ttoss/ttoss/commit/54f77dce05dbfebb621b7e2b8042fd4631e8c938))

## [5.0.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%405.0.0...%40ttoss%2Freact-auth-cognito%405.0.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# 5.0.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))
- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))
- **react-auth-cognito:** do not call onError for a signed-out visitor ([#1307](https://github.com/ttoss/ttoss/issues/1307)) ([824ff71](https://github.com/ttoss/ttoss/commit/824ff7172bc2ed4a5ed91f74df7e9c1445c6f103))
- **react-auth-cognito:** sign out a stored session Cognito rejects ([#1304](https://github.com/ttoss/ttoss/issues/1304)) ([e5f409d](https://github.com/ttoss/ttoss/commit/e5f409daf0f1e64c13556f80103ac119415db812))
- Tabs onSelect leak, AuthProvider onError, TagVariant export ([#1305](https://github.com/ttoss/ttoss/issues/1305)) ([529d1c9](https://github.com/ttoss/ttoss/commit/529d1c9ad1a92318974c984c1c010ac749e89496))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **cloud-auth,react-auth:** add Google and Facebook sign-in ([#1214](https://github.com/ttoss/ttoss/issues/1214)) ([c593c06](https://github.com/ttoss/ttoss/commit/c593c063fbd6a60a66438c0f84d6ee299b0a5ed1))
- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- **forms:** render Zod errors in the current locale ([#1272](https://github.com/ttoss/ttoss/issues/1272)) ([2f7579e](https://github.com/ttoss/ttoss/commit/2f7579e67b29f57bc68a48058d8618ee61361e61)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **react-auth-cognito:** initialScreen, onAuthEvent and auto sign-in after sign-up ([#1295](https://github.com/ttoss/ttoss/issues/1295)) ([22d9711](https://github.com/ttoss/ttoss/commit/22d9711a85b63c5bbc8a83c5a78520995ac78a7d))
- **react-auth-cognito:** ship pt-BR translations ([#1271](https://github.com/ttoss/ttoss/issues/1271)) ([b9e4eec](https://github.com/ttoss/ttoss/commit/b9e4eec8984d1f622a983250c45a09c43ea61e75))
- **react-auth-core:** ErrorBoundary reports through onError; auth packages and geovis drop @ttoss/logger ([#1309](https://github.com/ttoss/ttoss/issues/1309)) ([5eca2c7](https://github.com/ttoss/ttoss/commit/5eca2c725d04e261d97589549a4d28dd816fdf8a))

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

## [4.0.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%404.0.3...%40ttoss%2Freact-auth-cognito%404.0.4) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [4.0.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%404.0.2...%40ttoss%2Freact-auth-cognito%404.0.3) (2026-10-20)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [4.0.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%404.0.1...%40ttoss%2Freact-auth-cognito%404.0.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [4.0.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%404.0.0...%40ttoss%2Freact-auth-cognito%404.0.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# [4.0.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%403.0.0...%40ttoss%2Freact-auth-cognito%404.0.0) (2026-10-14)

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

# [3.0.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-cognito%402.18.5...%40ttoss%2Freact-auth-cognito%403.0.0) (2026-10-14)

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

## [2.18.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.18.4...@ttoss/react-auth-cognito@2.18.5) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.18.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.18.3...@ttoss/react-auth-cognito@2.18.4) (2026-10-11)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))

## [2.18.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.18.2...@ttoss/react-auth-cognito@2.18.3) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.18.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.18.1...@ttoss/react-auth-cognito@2.18.2) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.18.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.18.0...@ttoss/react-auth-cognito@2.18.1) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# [2.18.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.17.5...@ttoss/react-auth-cognito@2.18.0) (2026-10-06)

### Features

- **react-auth-core:** ErrorBoundary reports through onError; auth packages and geovis drop @ttoss/logger ([#1309](https://github.com/ttoss/ttoss/issues/1309)) ([5eca2c7](https://github.com/ttoss/ttoss/commit/5eca2c725d04e261d97589549a4d28dd816fdf8a))

## [2.17.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.17.4...@ttoss/react-auth-cognito@2.17.5) (2026-10-06)

### Bug Fixes

- **react-auth-cognito:** do not call onError for a signed-out visitor ([#1307](https://github.com/ttoss/ttoss/issues/1307)) ([824ff71](https://github.com/ttoss/ttoss/commit/824ff7172bc2ed4a5ed91f74df7e9c1445c6f103))

## [2.17.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.17.3...@ttoss/react-auth-cognito@2.17.4) (2026-10-06)

### Bug Fixes

- Tabs onSelect leak, AuthProvider onError, TagVariant export ([#1305](https://github.com/ttoss/ttoss/issues/1305)) ([529d1c9](https://github.com/ttoss/ttoss/commit/529d1c9ad1a92318974c984c1c010ac749e89496))

## [2.17.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.17.2...@ttoss/react-auth-cognito@2.17.3) (2026-10-06)

### Bug Fixes

- **react-auth-cognito:** sign out a stored session Cognito rejects ([#1304](https://github.com/ttoss/ttoss/issues/1304)) ([e5f409d](https://github.com/ttoss/ttoss/commit/e5f409daf0f1e64c13556f80103ac119415db812))

## [2.17.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.17.1...@ttoss/react-auth-cognito@2.17.2) (2026-10-06)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.17.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.17.0...@ttoss/react-auth-cognito@2.17.1) (2026-10-05)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# [2.17.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.16.1...@ttoss/react-auth-cognito@2.17.0) (2026-10-02)

### Features

- **react-auth-cognito:** initialScreen, onAuthEvent and auto sign-in after sign-up ([#1295](https://github.com/ttoss/ttoss/issues/1295)) ([22d9711](https://github.com/ttoss/ttoss/commit/22d9711a85b63c5bbc8a83c5a78520995ac78a7d))

## [2.16.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.16.0...@ttoss/react-auth-cognito@2.16.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# 2.16.0 (2026-09-30)

### Bug Fixes

- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))

### Features

- **cloud-auth,react-auth:** add Google and Facebook sign-in ([#1214](https://github.com/ttoss/ttoss/issues/1214)) ([c593c06](https://github.com/ttoss/ttoss/commit/c593c063fbd6a60a66438c0f84d6ee299b0a5ed1))
- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- **forms:** render Zod errors in the current locale ([#1272](https://github.com/ttoss/ttoss/issues/1272)) ([2f7579e](https://github.com/ttoss/ttoss/commit/2f7579e67b29f57bc68a48058d8618ee61361e61)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **react-auth-cognito:** ship pt-BR translations ([#1271](https://github.com/ttoss/ttoss/issues/1271)) ([b9e4eec](https://github.com/ttoss/ttoss/commit/b9e4eec8984d1f622a983250c45a09c43ea61e75))

## [2.15.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.15.1...@ttoss/react-auth-cognito@2.15.2) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.15.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.15.0...@ttoss/react-auth-cognito@2.15.1) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# [2.15.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.14.0...@ttoss/react-auth-cognito@2.15.0) (2026-09-28)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

# [2.14.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.13.0...@ttoss/react-auth-cognito@2.14.0) (2026-09-28)

### Features

- **forms:** render Zod errors in the current locale ([#1272](https://github.com/ttoss/ttoss/issues/1272)) ([2f7579e](https://github.com/ttoss/ttoss/commit/2f7579e67b29f57bc68a48058d8618ee61361e61)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

# [2.13.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.12.5...@ttoss/react-auth-cognito@2.13.0) (2026-09-28)

### Features

- **react-auth-cognito:** ship pt-BR translations ([#1271](https://github.com/ttoss/ttoss/issues/1271)) ([b9e4eec](https://github.com/ttoss/ttoss/commit/b9e4eec8984d1f622a983250c45a09c43ea61e75))

## [2.12.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.12.4...@ttoss/react-auth-cognito@2.12.5) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.12.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.12.3...@ttoss/react-auth-cognito@2.12.4) (2026-09-28)

### Bug Fixes

- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))

## [2.12.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.12.2...@ttoss/react-auth-cognito@2.12.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.12.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.12.1...@ttoss/react-auth-cognito@2.12.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.12.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.12.0...@ttoss/react-auth-cognito@2.12.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# 2.12.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## [2.11.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.11.1...@ttoss/react-auth-cognito@2.11.2) (2026-09-06)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.11.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.11.0...@ttoss/react-auth-cognito@2.11.1) (2026-09-04)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# [2.11.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.10.0...@ttoss/react-auth-cognito@2.11.0) (2026-09-01)

### Features

- **cloud-auth,react-auth:** add Google and Facebook sign-in ([#1214](https://github.com/ttoss/ttoss/issues/1214)) ([c593c06](https://github.com/ttoss/ttoss/commit/c593c063fbd6a60a66438c0f84d6ee299b0a5ed1))

# 2.10.0 (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [2.9.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.9.3...@ttoss/react-auth-cognito@2.9.4) (2026-06-28)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.9.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.9.2...@ttoss/react-auth-cognito@2.9.3) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.9.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.9.1...@ttoss/react-auth-cognito@2.9.2) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.9.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.9.0...@ttoss/react-auth-cognito@2.9.1) (2026-06-19)

**Note:** Version bump only for package @ttoss/react-auth-cognito

# [2.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.45...@ttoss/react-auth-cognito@2.9.0) (2026-06-19)

### Features

- **react-notifications:** add actions support and render as buttons ([#1080](https://github.com/ttoss/ttoss/issues/1080)) ([0c8c32a](https://github.com/ttoss/ttoss/commit/0c8c32a2c6e35f740955580b72b4d0131c5ad983)), closes [#1079](https://github.com/ttoss/ttoss/issues/1079)

## 2.8.45 (2026-06-15)

### Bug Fixes

- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [2.8.44](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.43...@ttoss/react-auth-cognito@2.8.44) (2026-06-12)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.43](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.42...@ttoss/react-auth-cognito@2.8.43) (2026-06-10)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.42](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.41...@ttoss/react-auth-cognito@2.8.42) (2026-06-10)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.41](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.40...@ttoss/react-auth-cognito@2.8.41) (2026-06-09)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.40](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.39...@ttoss/react-auth-cognito@2.8.40) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [2.8.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.38...@ttoss/react-auth-cognito@2.8.39) (2026-06-09)

### Bug Fixes

- **@ttoss/react-notifications:** move @ttoss/components to dependencies ([#1029](https://github.com/ttoss/ttoss/issues/1029)) ([51c5d30](https://github.com/ttoss/ttoss/commit/51c5d30602c44d3620fab2072969c7b12d6243d0)), closes [#1028](https://github.com/ttoss/ttoss/issues/1028)
- **react-auth-cognito:** handle Cognito exceptions gracefully ([#1032](https://github.com/ttoss/ttoss/issues/1032)) ([c1ecb35](https://github.com/ttoss/ttoss/commit/c1ecb354753a7e1aa14557d5f7b8a3e6611e1bf6)), closes [#1031](https://github.com/ttoss/ttoss/issues/1031)

## [2.8.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.37...@ttoss/react-auth-cognito@2.8.38) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [2.8.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.36...@ttoss/react-auth-cognito@2.8.37) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.35...@ttoss/react-auth-cognito@2.8.36) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.34...@ttoss/react-auth-cognito@2.8.35) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [2.8.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.33...@ttoss/react-auth-cognito@2.8.34) (2026-06-03)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.32...@ttoss/react-auth-cognito@2.8.33) (2026-06-02)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.31...@ttoss/react-auth-cognito@2.8.32) (2026-05-18)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.30...@ttoss/react-auth-cognito@2.8.31) (2026-05-14)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.29...@ttoss/react-auth-cognito@2.8.30) (2026-05-14)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.28...@ttoss/react-auth-cognito@2.8.29) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.27...@ttoss/react-auth-cognito@2.8.28) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.26...@ttoss/react-auth-cognito@2.8.27) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.25...@ttoss/react-auth-cognito@2.8.26) (2026-05-11)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.24...@ttoss/react-auth-cognito@2.8.25) (2026-05-04)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.23...@ttoss/react-auth-cognito@2.8.24) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.22...@ttoss/react-auth-cognito@2.8.23) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 2.8.22 (2026-04-23)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.16...@ttoss/react-auth-cognito@2.8.21) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.16...@ttoss/react-auth-cognito@2.8.20) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.16...@ttoss/react-auth-cognito@2.8.19) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.16...@ttoss/react-auth-cognito@2.8.18) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.16...@ttoss/react-auth-cognito@2.8.17) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 2.8.16 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 2.8.15 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 2.8.14 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 2.8.13 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 2.8.12 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 2.8.11 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 2.8.10 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 2.8.9 (2026-03-31)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.7...@ttoss/react-auth-cognito@2.8.8) (2026-03-31)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.6...@ttoss/react-auth-cognito@2.8.7) (2026-03-24)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.5...@ttoss/react-auth-cognito@2.8.6) (2026-03-23)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.4...@ttoss/react-auth-cognito@2.8.5) (2026-03-20)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.3...@ttoss/react-auth-cognito@2.8.4) (2026-03-19)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 2.8.3 (2026-03-19)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.1...@ttoss/react-auth-cognito@2.8.2) (2026-02-23)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## [2.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.8.0...@ttoss/react-auth-cognito@2.8.1) (2026-02-21)

### Bug Fixes

- auth strapi forgot password ([#873](https://github.com/ttoss/ttoss/issues/873)) ([409d6a6](https://github.com/ttoss/ttoss/commit/409d6a60f976fd84444758431a5514389eea77da))

# [2.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.7.7...@ttoss/react-auth-cognito@2.8.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## [2.7.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-cognito@2.7.6...@ttoss/react-auth-cognito@2.7.7) (2026-02-03)

**Note:** Version bump only for package @ttoss/react-auth-cognito

## 2.7.6 (2026-01-26)

### Bug Fixes

- rename react auth to react auth cognito ([#861](https://github.com/ttoss/ttoss/issues/861)) ([1cb08c9](https://github.com/ttoss/ttoss/commit/1cb08c936dad54904f3b817998974d299444f97f))

## [2.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.7.4...@ttoss/react-auth@2.7.5) (2026-01-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.7.3...@ttoss/react-auth@2.7.4) (2026-01-22)

**Note:** Version bump only for package @ttoss/react-auth

## [2.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.7.2...@ttoss/react-auth@2.7.3) (2026-01-22)

**Note:** Version bump only for package @ttoss/react-auth

## [2.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.7.1...@ttoss/react-auth@2.7.2) (2026-01-21)

**Note:** Version bump only for package @ttoss/react-auth

## [2.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.7.0...@ttoss/react-auth@2.7.1) (2026-01-17)

**Note:** Version bump only for package @ttoss/react-auth

# [2.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.90...@ttoss/react-auth@2.7.0) (2026-01-16)

### Features

- **forms:** consolidate i18n separator logic in FormFieldNumericFormat ([#849](https://github.com/ttoss/ttoss/issues/849)) ([7c87bca](https://github.com/ttoss/ttoss/commit/7c87bca059ab6e454b48fb3439774c2498c8a44b))

## [2.6.90](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.89...@ttoss/react-auth@2.6.90) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [2.6.89](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.88...@ttoss/react-auth@2.6.89) (2026-01-07)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.88](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.87...@ttoss/react-auth@2.6.88) (2026-01-01)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.87](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.86...@ttoss/react-auth@2.6.87) (2025-12-30)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.86](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.85...@ttoss/react-auth@2.6.86) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.85](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.84...@ttoss/react-auth@2.6.85) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.84](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.83...@ttoss/react-auth@2.6.84) (2025-12-23)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.83](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.82...@ttoss/react-auth@2.6.83) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.82](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.81...@ttoss/react-auth@2.6.82) (2025-12-22)

### Bug Fixes

- i18n pr problem ([#812](https://github.com/ttoss/ttoss/issues/812)) ([e927a25](https://github.com/ttoss/ttoss/commit/e927a25e376b15c43c4454f53f3956441fcfab14))

## [2.6.81](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.80...@ttoss/react-auth@2.6.81) (2025-12-18)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.80](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.79...@ttoss/react-auth@2.6.80) (2025-12-15)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.79](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.78...@ttoss/react-auth@2.6.79) (2025-12-10)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.78](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.77...@ttoss/react-auth@2.6.78) (2025-12-08)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.77](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.76...@ttoss/react-auth@2.6.77) (2025-12-08)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.76](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.75...@ttoss/react-auth@2.6.76) (2025-12-05)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.75](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.74...@ttoss/react-auth@2.6.75) (2025-12-04)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.74](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.73...@ttoss/react-auth@2.6.74) (2025-12-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.73](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.72...@ttoss/react-auth@2.6.73) (2025-12-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.72](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.71...@ttoss/react-auth@2.6.72) (2025-12-01)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.71](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.70...@ttoss/react-auth@2.6.71) (2025-12-01)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.70](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.69...@ttoss/react-auth@2.6.70) (2025-11-28)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.69](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.68...@ttoss/react-auth@2.6.69) (2025-11-28)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.68](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.67...@ttoss/react-auth@2.6.68) (2025-11-27)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.67](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.66...@ttoss/react-auth@2.6.67) (2025-11-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.66](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.65...@ttoss/react-auth@2.6.66) (2025-11-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.65](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.64...@ttoss/react-auth@2.6.65) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.64](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.63...@ttoss/react-auth@2.6.64) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.63](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.62...@ttoss/react-auth@2.6.63) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.62](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.61...@ttoss/react-auth@2.6.62) (2025-11-23)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.61](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.60...@ttoss/react-auth@2.6.61) (2025-11-23)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.60](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.59...@ttoss/react-auth@2.6.60) (2025-11-22)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.59](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.58...@ttoss/react-auth@2.6.59) (2025-11-22)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.58](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.57...@ttoss/react-auth@2.6.58) (2025-11-22)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.57](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.56...@ttoss/react-auth@2.6.57) (2025-11-21)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.56](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.55...@ttoss/react-auth@2.6.56) (2025-11-21)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.55](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.54...@ttoss/react-auth@2.6.55) (2025-11-21)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.54](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.53...@ttoss/react-auth@2.6.54) (2025-11-19)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.53](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.52...@ttoss/react-auth@2.6.53) (2025-11-17)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.52](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.51...@ttoss/react-auth@2.6.52) (2025-11-17)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.51](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.50...@ttoss/react-auth@2.6.51) (2025-11-14)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.50](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.49...@ttoss/react-auth@2.6.50) (2025-11-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.49](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.48...@ttoss/react-auth@2.6.49) (2025-11-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.48](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.47...@ttoss/react-auth@2.6.48) (2025-11-11)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.47](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.46...@ttoss/react-auth@2.6.47) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [2.6.46](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.45...@ttoss/react-auth@2.6.46) (2025-10-16)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.45](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.44...@ttoss/react-auth@2.6.45) (2025-10-14)

### Bug Fixes

- file uploader ([#742](https://github.com/ttoss/ttoss/issues/742)) ([28b5d4f](https://github.com/ttoss/ttoss/commit/28b5d4f87e3233a7efa523eb9c9ee01dbb7727e2))

## [2.6.44](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.43...@ttoss/react-auth@2.6.44) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.43](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.42...@ttoss/react-auth@2.6.43) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.42](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.41...@ttoss/react-auth@2.6.42) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.41](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.40...@ttoss/react-auth@2.6.41) (2025-10-12)

### Bug Fixes

- i18n ([#739](https://github.com/ttoss/ttoss/issues/739)) ([e54f571](https://github.com/ttoss/ttoss/commit/e54f57143ac7c2bc974737b91c76658a13f4ee72))

## [2.6.40](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.39...@ttoss/react-auth@2.6.40) (2025-10-11)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.38...@ttoss/react-auth@2.6.39) (2025-10-10)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.37...@ttoss/react-auth@2.6.38) (2025-10-09)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.36...@ttoss/react-auth@2.6.37) (2025-10-07)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.35...@ttoss/react-auth@2.6.36) (2025-10-06)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.34...@ttoss/react-auth@2.6.35) (2025-10-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.33...@ttoss/react-auth@2.6.34) (2025-10-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.32...@ttoss/react-auth@2.6.33) (2025-09-24)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.31...@ttoss/react-auth@2.6.32) (2025-09-19)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.30...@ttoss/react-auth@2.6.31) (2025-09-19)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.29...@ttoss/react-auth@2.6.30) (2025-09-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.28...@ttoss/react-auth@2.6.29) (2025-09-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.27...@ttoss/react-auth@2.6.28) (2025-09-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.26...@ttoss/react-auth@2.6.27) (2025-08-05)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.25...@ttoss/react-auth@2.6.26) (2025-08-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.24...@ttoss/react-auth@2.6.25) (2025-07-29)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.23...@ttoss/react-auth@2.6.24) (2025-07-25)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.22...@ttoss/react-auth@2.6.23) (2025-07-04)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.21...@ttoss/react-auth@2.6.22) (2025-06-30)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.20...@ttoss/react-auth@2.6.21) (2025-06-27)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.19...@ttoss/react-auth@2.6.20) (2025-06-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.18...@ttoss/react-auth@2.6.19) (2025-06-25)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.17...@ttoss/react-auth@2.6.18) (2025-06-20)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.16...@ttoss/react-auth@2.6.17) (2025-06-13)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.15...@ttoss/react-auth@2.6.16) (2025-06-11)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.14...@ttoss/react-auth@2.6.15) (2025-06-10)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.13...@ttoss/react-auth@2.6.14) (2025-06-06)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.12...@ttoss/react-auth@2.6.13) (2025-06-06)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.11...@ttoss/react-auth@2.6.12) (2025-06-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.10...@ttoss/react-auth@2.6.11) (2025-04-30)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.9...@ttoss/react-auth@2.6.10) (2025-04-29)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.8...@ttoss/react-auth@2.6.9) (2025-04-29)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.7...@ttoss/react-auth@2.6.8) (2025-04-29)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.6...@ttoss/react-auth@2.6.7) (2025-03-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.5...@ttoss/react-auth@2.6.6) (2025-03-24)

### Bug Fixes

- add screen in auth provider to render with specific step ([#681](https://github.com/ttoss/ttoss/issues/681)) ([a492c79](https://github.com/ttoss/ttoss/commit/a492c79c96da1d3ddfc25897e54bbf884c0a2811))

## [2.6.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.4...@ttoss/react-auth@2.6.5) (2025-03-02)

### Bug Fixes

- eslint config ([#679](https://github.com/ttoss/ttoss/issues/679)) ([060a8d4](https://github.com/ttoss/ttoss/commit/060a8d44c2acbeb63074ed1513b198c160488df7))

## [2.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.3...@ttoss/react-auth@2.6.4) (2025-03-01)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.2...@ttoss/react-auth@2.6.3) (2025-02-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.1...@ttoss/react-auth@2.6.2) (2025-02-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.6.0...@ttoss/react-auth@2.6.1) (2025-02-26)

**Note:** Version bump only for package @ttoss/react-auth

# [2.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.13...@ttoss/react-auth@2.6.0) (2025-02-24)

### Features

- add notifications to react-auth ([#671](https://github.com/ttoss/ttoss/issues/671)) ([b0cd4ef](https://github.com/ttoss/ttoss/commit/b0cd4ef687e3c372d3c378d12adefbae931a34e4))

## [2.5.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.12...@ttoss/react-auth@2.5.13) (2025-02-11)

### Bug Fixes

- react auth error ([#666](https://github.com/ttoss/ttoss/issues/666)) ([0c17ff8](https://github.com/ttoss/ttoss/commit/0c17ff86db39fdcc8229c09b35635e49546d274b))

## [2.5.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.11...@ttoss/react-auth@2.5.12) (2025-02-11)

### Bug Fixes

- confirmation code auth ([#664](https://github.com/ttoss/ttoss/issues/664)) ([defcc8a](https://github.com/ttoss/ttoss/commit/defcc8a1c0e493e6c1583a8055b463ed85b6b773))

## [2.5.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.10...@ttoss/react-auth@2.5.11) (2025-02-07)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.9...@ttoss/react-auth@2.5.10) (2025-02-03)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.8...@ttoss/react-auth@2.5.9) (2025-02-03)

### Bug Fixes

- spacing tokens from auth card, collapse layout and tooltip message ([#661](https://github.com/ttoss/ttoss/issues/661)) ([2e9d57a](https://github.com/ttoss/ttoss/commit/2e9d57a418d58daec4601a0c9e584e114bcbca04))

## [2.5.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.7...@ttoss/react-auth@2.5.8) (2025-01-31)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.6...@ttoss/react-auth@2.5.7) (2025-01-27)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.5...@ttoss/react-auth@2.5.6) (2025-01-27)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.4...@ttoss/react-auth@2.5.5) (2025-01-24)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.3...@ttoss/react-auth@2.5.4) (2025-01-23)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.2...@ttoss/react-auth@2.5.3) (2025-01-20)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.1...@ttoss/react-auth@2.5.2) (2025-01-19)

**Note:** Version bump only for package @ttoss/react-auth

## [2.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.5.0...@ttoss/react-auth@2.5.1) (2025-01-18)

### Bug Fixes

- react-auth notifications ([#650](https://github.com/ttoss/ttoss/issues/650)) ([6eed312](https://github.com/ttoss/ttoss/commit/6eed3128d17633d7d9555f3dcd7705f050107c6c))

# [2.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.10...@ttoss/react-auth@2.5.0) (2025-01-18)

### Features

- react notifications v2 ([#649](https://github.com/ttoss/ttoss/issues/649)) ([5cc3237](https://github.com/ttoss/ttoss/commit/5cc3237ecdb48b03b46c1b0fe4bef43d2e3f5046))

## [2.4.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.9...@ttoss/react-auth@2.4.10) (2025-01-13)

**Note:** Version bump only for package @ttoss/react-auth

## [2.4.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.8...@ttoss/react-auth@2.4.9) (2025-01-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.4.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.7...@ttoss/react-auth@2.4.8) (2025-01-09)

**Note:** Version bump only for package @ttoss/react-auth

## [2.4.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.6...@ttoss/react-auth@2.4.7) (2025-01-09)

**Note:** Version bump only for package @ttoss/react-auth

## [2.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.5...@ttoss/react-auth@2.4.6) (2025-01-09)

### Bug Fixes

- authcard color and border tokens and storybook ([#643](https://github.com/ttoss/ttoss/issues/643)) ([a0992f0](https://github.com/ttoss/ttoss/commit/a0992f03e7b1707b93f01d91a239c4f8da6baf23))

## [2.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.4...@ttoss/react-auth@2.4.5) (2025-01-08)

**Note:** Version bump only for package @ttoss/react-auth

## [2.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.3...@ttoss/react-auth@2.4.4) (2025-01-08)

**Note:** Version bump only for package @ttoss/react-auth

## [2.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.2...@ttoss/react-auth@2.4.3) (2025-01-07)

**Note:** Version bump only for package @ttoss/react-auth

## [2.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.1...@ttoss/react-auth@2.4.2) (2025-01-07)

### Bug Fixes

- i18n ([12cffa2](https://github.com/ttoss/ttoss/commit/12cffa27cc4780e561e594af869c36bd64d045d3))
- react-auth tests ([709af7f](https://github.com/ttoss/ttoss/commit/709af7f944bd3ace1f04f33a1733ea9ab3a72c7a))

## [2.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.4.0...@ttoss/react-auth@2.4.1) (2025-01-03)

### Bug Fixes

- termsAndConditions props ([#638](https://github.com/ttoss/ttoss/issues/638)) ([7e63806](https://github.com/ttoss/ttoss/commit/7e638063b1a4df06015df85dff8f5f34d6f79cc3))

# [2.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.3.6...@ttoss/react-auth@2.4.0) (2025-01-02)

### Features

- add signup terms ([#637](https://github.com/ttoss/ttoss/issues/637)) ([3cd8905](https://github.com/ttoss/ttoss/commit/3cd8905eb7b5181208087a980a38877f675b722c))

## [2.3.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.3.5...@ttoss/react-auth@2.3.6) (2025-01-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.3.4...@ttoss/react-auth@2.3.5) (2024-12-31)

**Note:** Version bump only for package @ttoss/react-auth

## [2.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.3.3...@ttoss/react-auth@2.3.4) (2024-12-31)

**Note:** Version bump only for package @ttoss/react-auth

## 2.3.3 (2024-12-27)

### Bug Fixes

- add postgresdb to postgresdb-cli dep ([eb574dc](https://github.com/ttoss/ttoss/commit/eb574dcb29fb37c71a9fa378da413f95c68b656a))

## [2.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.3.1...@ttoss/react-auth@2.3.2) (2024-12-02)

**Note:** Version bump only for package @ttoss/react-auth

## [2.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.3.0...@ttoss/react-auth@2.3.1) (2024-11-28)

**Note:** Version bump only for package @ttoss/react-auth

# [2.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.2.2...@ttoss/react-auth@2.3.0) (2024-11-28)

### Features

- add side image react auth ([#618](https://github.com/ttoss/ttoss/issues/618)) ([9faf012](https://github.com/ttoss/ttoss/commit/9faf01222160213b844c21d2e739b561b50fbaa8))

## [2.2.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.2.1...@ttoss/react-auth@2.2.2) (2024-11-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.2.0...@ttoss/react-auth@2.2.1) (2024-11-22)

**Note:** Version bump only for package @ttoss/react-auth

# [2.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.1.1...@ttoss/react-auth@2.2.0) (2024-10-14)

### Features

- add verify if sign in result is reset password ([#588](https://github.com/ttoss/ttoss/issues/588)) ([ab4f75c](https://github.com/ttoss/ttoss/commit/ab4f75cd14eb5bd9cd593e1c1abbba8aa4440165))

## [2.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.1.0...@ttoss/react-auth@2.1.1) (2024-10-03)

**Note:** Version bump only for package @ttoss/react-auth

# [2.1.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.9...@ttoss/react-auth@2.1.0) (2024-09-27)

### Features

- create http-server package ([#598](https://github.com/ttoss/ttoss/issues/598)) ([b285dc6](https://github.com/ttoss/ttoss/commit/b285dc6f976cdb8cef916306021d3343146d401e))

## [2.0.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.8...@ttoss/react-auth@2.0.9) (2024-09-26)

**Note:** Version bump only for package @ttoss/react-auth

## [2.0.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.7...@ttoss/react-auth@2.0.8) (2024-09-17)

**Note:** Version bump only for package @ttoss/react-auth

## [2.0.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.6...@ttoss/react-auth@2.0.7) (2024-09-17)

**Note:** Version bump only for package @ttoss/react-auth

## [2.0.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.5...@ttoss/react-auth@2.0.6) (2024-09-17)

**Note:** Version bump only for package @ttoss/react-auth

## [2.0.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.4...@ttoss/react-auth@2.0.5) (2024-09-17)

**Note:** Version bump only for package @ttoss/react-auth

## [2.0.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.3...@ttoss/react-auth@2.0.4) (2024-09-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.0.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.2...@ttoss/react-auth@2.0.3) (2024-09-12)

**Note:** Version bump only for package @ttoss/react-auth

## [2.0.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.1...@ttoss/react-auth@2.0.2) (2024-09-11)

**Note:** Version bump only for package @ttoss/react-auth

## [2.0.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@2.0.0...@ttoss/react-auth@2.0.1) (2024-09-11)

**Note:** Version bump only for package @ttoss/react-auth

# [2.0.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.58...@ttoss/react-auth@2.0.0) (2024-08-29)

### chore

- packages esm only ([#580](https://github.com/ttoss/ttoss/issues/580)) ([6fb3f9b](https://github.com/ttoss/ttoss/commit/6fb3f9b859ceb1c2b89dd5a97465ac7d7dd4f3a2))

### BREAKING CHANGES

- react packages is esm only now

## [1.7.58](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.57...@ttoss/react-auth@1.7.58) (2024-08-28)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.57](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.56...@ttoss/react-auth@1.7.57) (2024-08-20)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.56](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.55...@ttoss/react-auth@1.7.56) (2024-08-20)

**Note:** Version bump only for package @ttoss/react-auth

## 1.7.55 (2024-08-15)

### Bug Fixes

- change package name ([223ac3c](https://github.com/ttoss/ttoss/commit/223ac3cebe0c047e9a91e464de2151fc06187eee))

## [1.7.54](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.53...@ttoss/react-auth@1.7.54) (2024-06-28)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.53](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.52...@ttoss/react-auth@1.7.53) (2024-06-10)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.52](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.51...@ttoss/react-auth@1.7.52) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))
- remove workspace protocol from peerdeps ([31314d7](https://github.com/ttoss/ttoss/commit/31314d7a0c300751993f8558f21e37c8152f0483))

## [1.7.51](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.50...@ttoss/react-auth@1.7.51) (2024-05-31)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.50](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.49...@ttoss/react-auth@1.7.50) (2024-05-20)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.49](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.48...@ttoss/react-auth@1.7.49) (2024-05-18)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.48](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.47...@ttoss/react-auth@1.7.48) (2024-05-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.47](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.46...@ttoss/react-auth@1.7.47) (2024-05-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.46](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.45...@ttoss/react-auth@1.7.46) (2024-05-04)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.45](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.44...@ttoss/react-auth@1.7.45) (2024-05-04)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.44](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.43...@ttoss/react-auth@1.7.44) (2024-04-27)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.43](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.42...@ttoss/react-auth@1.7.43) (2024-04-17)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.42](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.41...@ttoss/react-auth@1.7.42) (2024-04-17)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.41](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.40...@ttoss/react-auth@1.7.41) (2024-04-15)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.40](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.39...@ttoss/react-auth@1.7.40) (2024-04-11)

### Bug Fixes

- return correct user email ([#523](https://github.com/ttoss/ttoss/issues/523)) ([0db4935](https://github.com/ttoss/ttoss/commit/0db493553f8b9c748b7edf4cd47bdbeeb5f53ee0))

## [1.7.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.38...@ttoss/react-auth@1.7.39) (2024-04-09)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.37...@ttoss/react-auth@1.7.38) (2024-04-08)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.36...@ttoss/react-auth@1.7.37) (2024-04-08)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.35...@ttoss/react-auth@1.7.36) (2024-04-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.34...@ttoss/react-auth@1.7.35) (2024-04-02)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.33...@ttoss/react-auth@1.7.34) (2024-03-27)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.32...@ttoss/react-auth@1.7.33) (2024-03-07)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.31...@ttoss/react-auth@1.7.32) (2024-03-06)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.30...@ttoss/react-auth@1.7.31) (2024-02-29)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.29...@ttoss/react-auth@1.7.30) (2024-02-24)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.28...@ttoss/react-auth@1.7.29) (2024-02-23)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.27...@ttoss/react-auth@1.7.28) (2024-02-22)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.26...@ttoss/react-auth@1.7.27) (2024-02-01)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.25...@ttoss/react-auth@1.7.26) (2024-01-30)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.24...@ttoss/react-auth@1.7.25) (2024-01-29)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.23...@ttoss/react-auth@1.7.24) (2024-01-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.22...@ttoss/react-auth@1.7.23) (2024-01-10)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.21...@ttoss/react-auth@1.7.22) (2024-01-02)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.20...@ttoss/react-auth@1.7.21) (2023-12-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.19...@ttoss/react-auth@1.7.20) (2023-12-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.18...@ttoss/react-auth@1.7.19) (2023-12-08)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.17...@ttoss/react-auth@1.7.18) (2023-12-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.16...@ttoss/react-auth@1.7.17) (2023-12-04)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.15...@ttoss/react-auth@1.7.16) (2023-12-01)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.14...@ttoss/react-auth@1.7.15) (2023-12-01)

### Bug Fixes

- package.json config error ([#436](https://github.com/ttoss/ttoss/issues/436)) ([868a3dd](https://github.com/ttoss/ttoss/commit/868a3dd033061d82edfc5a93497d0b91ac2e98e8))

## [1.7.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.13...@ttoss/react-auth@1.7.14) (2023-11-28)

### Bug Fixes

- remove exports and change to module ([#435](https://github.com/ttoss/ttoss/issues/435)) ([4e6ea74](https://github.com/ttoss/ttoss/commit/4e6ea74fbf646df3f677221ebad78becca2c26d4))

## [1.7.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.12...@ttoss/react-auth@1.7.13) (2023-11-23)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.11...@ttoss/react-auth@1.7.12) (2023-11-23)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.10...@ttoss/react-auth@1.7.11) (2023-11-23)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.9...@ttoss/react-auth@1.7.10) (2023-11-22)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.8...@ttoss/react-auth@1.7.9) (2023-10-30)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.7...@ttoss/react-auth@1.7.8) (2023-10-26)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.6...@ttoss/react-auth@1.7.7) (2023-10-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.5...@ttoss/react-auth@1.7.6) (2023-10-16)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.4...@ttoss/react-auth@1.7.5) (2023-10-13)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.3...@ttoss/react-auth@1.7.4) (2023-10-10)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.2...@ttoss/react-auth@1.7.3) (2023-10-04)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.1...@ttoss/react-auth@1.7.2) (2023-09-13)

**Note:** Version bump only for package @ttoss/react-auth

## [1.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.7.0...@ttoss/react-auth@1.7.1) (2023-08-28)

**Note:** Version bump only for package @ttoss/react-auth

# [1.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.42...@ttoss/react-auth@1.7.0) (2023-08-26)

### Features

- forgot password working ([#412](https://github.com/ttoss/ttoss/issues/412)) ([0fbe416](https://github.com/ttoss/ttoss/commit/0fbe416da19d65f72fa572fe949128b60002ed4b))

## [1.6.42](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.41...@ttoss/react-auth@1.6.42) (2023-08-23)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.41](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.40...@ttoss/react-auth@1.6.41) (2023-08-22)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.40](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.39...@ttoss/react-auth@1.6.40) (2023-08-22)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.38...@ttoss/react-auth@1.6.39) (2023-08-21)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.37...@ttoss/react-auth@1.6.38) (2023-08-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.36...@ttoss/react-auth@1.6.37) (2023-08-16)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.35...@ttoss/react-auth@1.6.36) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

## [1.6.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.34...@ttoss/react-auth@1.6.35) (2023-08-15)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.33...@ttoss/react-auth@1.6.34) (2023-08-15)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.32...@ttoss/react-auth@1.6.33) (2023-08-03)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.31...@ttoss/react-auth@1.6.32) (2023-07-30)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.30...@ttoss/react-auth@1.6.31) (2023-07-17)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.29...@ttoss/react-auth@1.6.30) (2023-07-13)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.28...@ttoss/react-auth@1.6.29) (2023-07-06)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.27...@ttoss/react-auth@1.6.28) (2023-07-06)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.26...@ttoss/react-auth@1.6.27) (2023-07-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.25...@ttoss/react-auth@1.6.26) (2023-07-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.24...@ttoss/react-auth@1.6.25) (2023-06-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.23...@ttoss/react-auth@1.6.24) (2023-06-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.22...@ttoss/react-auth@1.6.23) (2023-06-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.21...@ttoss/react-auth@1.6.22) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [1.6.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.20...@ttoss/react-auth@1.6.21) (2023-06-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.19...@ttoss/react-auth@1.6.20) (2023-06-09)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.18...@ttoss/react-auth@1.6.19) (2023-06-06)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.17...@ttoss/react-auth@1.6.18) (2023-06-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.16...@ttoss/react-auth@1.6.17) (2023-06-02)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.15...@ttoss/react-auth@1.6.16) (2023-06-02)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.14...@ttoss/react-auth@1.6.15) (2023-06-01)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.13...@ttoss/react-auth@1.6.14) (2023-05-30)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.12...@ttoss/react-auth@1.6.13) (2023-05-26)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.11...@ttoss/react-auth@1.6.12) (2023-05-24)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.10...@ttoss/react-auth@1.6.11) (2023-05-23)

### Bug Fixes

- add dotenv to deploy app ([#363](https://github.com/ttoss/ttoss/issues/363)) ([351e985](https://github.com/ttoss/ttoss/commit/351e9853b6efce90f8bbf012098bfa5c8fd071a8))

## [1.6.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.9...@ttoss/react-auth@1.6.10) (2023-05-23)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.8...@ttoss/react-auth@1.6.9) (2023-05-22)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.7...@ttoss/react-auth@1.6.8) (2023-05-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.6...@ttoss/react-auth@1.6.7) (2023-05-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.5...@ttoss/react-auth@1.6.6) (2023-05-17)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.4...@ttoss/react-auth@1.6.5) (2023-05-16)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.3...@ttoss/react-auth@1.6.4) (2023-05-16)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.2...@ttoss/react-auth@1.6.3) (2023-05-14)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.1...@ttoss/react-auth@1.6.2) (2023-05-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.6.0...@ttoss/react-auth@1.6.1) (2023-05-12)

**Note:** Version bump only for package @ttoss/react-auth

# [1.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.5.1...@ttoss/react-auth@1.6.0) (2023-05-10)

### Features

- configure terezinha farm url ([#337](https://github.com/ttoss/ttoss/issues/337)) ([c83f5aa](https://github.com/ttoss/ttoss/commit/c83f5aa36daf153ae8fba30b79c02cebf3bda429))

## [1.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.5.0...@ttoss/react-auth@1.5.1) (2023-05-10)

**Note:** Version bump only for package @ttoss/react-auth

# [1.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.4.6...@ttoss/react-auth@1.5.0) (2023-05-06)

### Features

- modal component working ([#333](https://github.com/ttoss/ttoss/issues/333)) ([adbf424](https://github.com/ttoss/ttoss/commit/adbf424b46aead19028b998c6e99ed8b2b7a8eb8))

## [1.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.4.5...@ttoss/react-auth@1.4.6) (2023-05-03)

**Note:** Version bump only for package @ttoss/react-auth

## [1.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.4.4...@ttoss/react-auth@1.4.5) (2023-05-03)

**Note:** Version bump only for package @ttoss/react-auth

## [1.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.4.3...@ttoss/react-auth@1.4.4) (2023-05-02)

**Note:** Version bump only for package @ttoss/react-auth

## [1.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.4.2...@ttoss/react-auth@1.4.3) (2023-05-02)

**Note:** Version bump only for package @ttoss/react-auth

## [1.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.4.1...@ttoss/react-auth@1.4.2) (2023-05-01)

**Note:** Version bump only for package @ttoss/react-auth

## [1.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.4.0...@ttoss/react-auth@1.4.1) (2023-04-28)

**Note:** Version bump only for package @ttoss/react-auth

# [1.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.38...@ttoss/react-auth@1.4.0) (2023-04-28)

### Features

- add retain to critical resources ([#312](https://github.com/ttoss/ttoss/issues/312)) ([288e9de](https://github.com/ttoss/ttoss/commit/288e9de4021f7b8109487e593d5a55c8f4798b92))

## [1.3.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.37...@ttoss/react-auth@1.3.38) (2023-04-27)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.36...@ttoss/react-auth@1.3.37) (2023-04-27)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.35...@ttoss/react-auth@1.3.36) (2023-04-26)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.34...@ttoss/react-auth@1.3.35) (2023-04-26)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.33...@ttoss/react-auth@1.3.34) (2023-04-26)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.32...@ttoss/react-auth@1.3.33) (2023-04-25)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.31...@ttoss/react-auth@1.3.32) (2023-04-25)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.30...@ttoss/react-auth@1.3.31) (2023-04-25)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.29...@ttoss/react-auth@1.3.30) (2023-04-24)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.28...@ttoss/react-auth@1.3.29) (2023-04-21)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.27...@ttoss/react-auth@1.3.28) (2023-04-20)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.26...@ttoss/react-auth@1.3.27) (2023-04-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.25...@ttoss/react-auth@1.3.26) (2023-04-18)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.24...@ttoss/react-auth@1.3.25) (2023-04-18)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.23...@ttoss/react-auth@1.3.24) (2023-04-18)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.22...@ttoss/react-auth@1.3.23) (2023-04-16)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.21...@ttoss/react-auth@1.3.22) (2023-04-16)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.20...@ttoss/react-auth@1.3.21) (2023-04-14)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.19...@ttoss/react-auth@1.3.20) (2023-04-13)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.18...@ttoss/react-auth@1.3.19) (2023-04-13)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.17...@ttoss/react-auth@1.3.18) (2023-04-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.16...@ttoss/react-auth@1.3.17) (2023-04-12)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.15...@ttoss/react-auth@1.3.16) (2023-04-06)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.14...@ttoss/react-auth@1.3.15) (2023-04-06)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.13...@ttoss/react-auth@1.3.14) (2023-04-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.12...@ttoss/react-auth@1.3.13) (2023-04-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.11...@ttoss/react-auth@1.3.12) (2023-04-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.10...@ttoss/react-auth@1.3.11) (2023-04-04)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.9...@ttoss/react-auth@1.3.10) (2023-04-03)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.8...@ttoss/react-auth@1.3.9) (2023-04-03)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.7...@ttoss/react-auth@1.3.8) (2023-03-31)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.6...@ttoss/react-auth@1.3.7) (2023-03-31)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.5...@ttoss/react-auth@1.3.6) (2023-03-30)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.4...@ttoss/react-auth@1.3.5) (2023-03-29)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.3...@ttoss/react-auth@1.3.4) (2023-03-26)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.2...@ttoss/react-auth@1.3.3) (2023-03-26)

### Bug Fixes

- add i18n id to builds ([#253](https://github.com/ttoss/ttoss/issues/253)) ([a50d288](https://github.com/ttoss/ttoss/commit/a50d288250a5a8d71aee4027f6d41f6e1f0f374d))

## [1.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.1...@ttoss/react-auth@1.3.2) (2023-03-22)

**Note:** Version bump only for package @ttoss/react-auth

## [1.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.3.0...@ttoss/react-auth@1.3.1) (2023-03-20)

**Note:** Version bump only for package @ttoss/react-auth

# [1.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.24...@ttoss/react-auth@1.3.0) (2023-03-19)

### Features

- improve i18n ([#248](https://github.com/ttoss/ttoss/issues/248)) ([ac8629d](https://github.com/ttoss/ttoss/commit/ac8629d24c83076aa39f8bff5188ee74e1a4de9d))

## [1.2.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.23...@ttoss/react-auth@1.2.24) (2023-03-17)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.22...@ttoss/react-auth@1.2.23) (2023-03-16)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.21...@ttoss/react-auth@1.2.22) (2023-03-15)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.19...@ttoss/react-auth@1.2.21) (2023-03-14)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.19...@ttoss/react-auth@1.2.20) (2023-03-14)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.18...@ttoss/react-auth@1.2.19) (2023-03-07)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.17...@ttoss/react-auth@1.2.18) (2023-03-05)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.16...@ttoss/react-auth@1.2.17) (2023-03-03)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.15...@ttoss/react-auth@1.2.16) (2023-03-01)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.14...@ttoss/react-auth@1.2.15) (2023-02-26)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.13...@ttoss/react-auth@1.2.14) (2023-02-23)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.12...@ttoss/react-auth@1.2.13) (2023-02-23)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.11...@ttoss/react-auth@1.2.12) (2023-02-19)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.10...@ttoss/react-auth@1.2.11) (2023-02-15)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.9...@ttoss/react-auth@1.2.10) (2023-02-09)

**Note:** Version bump only for package @ttoss/react-auth

## 1.2.9 (2023-02-02)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.7...@ttoss/react-auth@1.2.8) (2023-01-14)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.6...@ttoss/react-auth@1.2.7) (2023-01-12)

### Bug Fixes

- render nothing when is authenticated is undefined ([#149](https://github.com/ttoss/ttoss/issues/149)) ([086b0c4](https://github.com/ttoss/ttoss/commit/086b0c484a71a41aa8d2a58c3f0c9e1aa9a55969))

## [1.2.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.5...@ttoss/react-auth@1.2.6) (2023-01-11)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.4...@ttoss/react-auth@1.2.5) (2022-12-30)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.3...@ttoss/react-auth@1.2.4) (2022-12-30)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.2...@ttoss/react-auth@1.2.3) (2022-12-24)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.1...@ttoss/react-auth@1.2.2) (2022-12-22)

**Note:** Version bump only for package @ttoss/react-auth

## [1.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.2.0...@ttoss/react-auth@1.2.1) (2022-12-19)

### Bug Fixes

- add side effects to false ([#108](https://github.com/ttoss/ttoss/issues/108)) ([859e083](https://github.com/ttoss/ttoss/commit/859e083c2dbdb6ede32f449df9341343c6de995e))

# [1.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth@1.1.0...@ttoss/react-auth@1.2.0) (2022-12-19)

### Features

- add cloud auth ([#103](https://github.com/ttoss/ttoss/issues/103)) ([eba9df0](https://github.com/ttoss/ttoss/commit/eba9df065563c65db711e5615b54a08b28e645c1))

# 1.1.0 (2022-12-18)

### Features

- add react-auth ([#97](https://github.com/ttoss/ttoss/issues/97)) ([6686ef6](https://github.com/ttoss/ttoss/commit/6686ef6f31f2125dff3fed45aaf8b8250b4ff32c))
