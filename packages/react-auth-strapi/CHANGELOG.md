# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.14.4 (2026-12-04)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.14.3 (2026-11-16)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.14.2 (2026-11-03)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.14.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-strapi%400.14.0...%40ttoss%2Freact-auth-strapi%400.14.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-auth-strapi

# 0.14.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))
- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))
- **react-auth-strapi:** time out the social sign-in callback exchange ([#1273](https://github.com/ttoss/ttoss/issues/1273)) ([2f9acaa](https://github.com/ttoss/ttoss/commit/2f9acaab44374e7046c862151622b0288394ec5d))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **cloud-auth,react-auth:** add Google and Facebook sign-in ([#1214](https://github.com/ttoss/ttoss/issues/1214)) ([c593c06](https://github.com/ttoss/ttoss/commit/c593c063fbd6a60a66438c0f84d6ee299b0a5ed1))
- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- **forms:** render Zod errors in the current locale ([#1272](https://github.com/ttoss/ttoss/issues/1272)) ([2f7579e](https://github.com/ttoss/ttoss/commit/2f7579e67b29f57bc68a48058d8618ee61361e61)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **react-auth-strapi:** support Google/social sign-in via Strapi providers ([#1259](https://github.com/ttoss/ttoss/issues/1259)) ([25bc4d9](https://github.com/ttoss/ttoss/commit/25bc4d94bff4b989457078cb325c3449cb6ec08f))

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

## [0.13.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-strapi%400.13.3...%40ttoss%2Freact-auth-strapi%400.13.4) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.13.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-strapi%400.13.2...%40ttoss%2Freact-auth-strapi%400.13.3) (2026-10-20)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.13.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-strapi%400.13.1...%40ttoss%2Freact-auth-strapi%400.13.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.13.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-strapi%400.13.0...%40ttoss%2Freact-auth-strapi%400.13.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-auth-strapi

# [0.13.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-strapi%400.12.0...%40ttoss%2Freact-auth-strapi%400.13.0) (2026-10-14)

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

# [0.12.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-auth-strapi%400.11.10...%40ttoss%2Freact-auth-strapi%400.12.0) (2026-10-14)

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

## [0.11.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.9...@ttoss/react-auth-strapi@0.11.10) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.11.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.8...@ttoss/react-auth-strapi@0.11.9) (2026-10-11)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))

## [0.11.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.7...@ttoss/react-auth-strapi@0.11.8) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.11.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.6...@ttoss/react-auth-strapi@0.11.7) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.11.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.5...@ttoss/react-auth-strapi@0.11.6) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.11.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.4...@ttoss/react-auth-strapi@0.11.5) (2026-10-06)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.11.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.3...@ttoss/react-auth-strapi@0.11.4) (2026-10-06)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.11.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.2...@ttoss/react-auth-strapi@0.11.3) (2026-10-06)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.11.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.1...@ttoss/react-auth-strapi@0.11.2) (2026-10-05)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.11.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.11.0...@ttoss/react-auth-strapi@0.11.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/react-auth-strapi

# 0.11.0 (2026-09-30)

### Bug Fixes

- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))
- **react-auth-strapi:** time out the social sign-in callback exchange ([#1273](https://github.com/ttoss/ttoss/issues/1273)) ([2f9acaa](https://github.com/ttoss/ttoss/commit/2f9acaab44374e7046c862151622b0288394ec5d))

### Features

- **cloud-auth,react-auth:** add Google and Facebook sign-in ([#1214](https://github.com/ttoss/ttoss/issues/1214)) ([c593c06](https://github.com/ttoss/ttoss/commit/c593c063fbd6a60a66438c0f84d6ee299b0a5ed1))
- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- **forms:** render Zod errors in the current locale ([#1272](https://github.com/ttoss/ttoss/issues/1272)) ([2f7579e](https://github.com/ttoss/ttoss/commit/2f7579e67b29f57bc68a48058d8618ee61361e61)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **react-auth-strapi:** support Google/social sign-in via Strapi providers ([#1259](https://github.com/ttoss/ttoss/issues/1259)) ([25bc4d9](https://github.com/ttoss/ttoss/commit/25bc4d94bff4b989457078cb325c3449cb6ec08f))

## [0.10.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.10.1...@ttoss/react-auth-strapi@0.10.2) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.10.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.10.0...@ttoss/react-auth-strapi@0.10.1) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-auth-strapi

# [0.10.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.9.1...@ttoss/react-auth-strapi@0.10.0) (2026-09-28)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

## [0.9.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.9.0...@ttoss/react-auth-strapi@0.9.1) (2026-09-28)

### Bug Fixes

- **react-auth-strapi:** time out the social sign-in callback exchange ([#1273](https://github.com/ttoss/ttoss/issues/1273)) ([2f9acaa](https://github.com/ttoss/ttoss/commit/2f9acaab44374e7046c862151622b0288394ec5d))

# [0.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.8.6...@ttoss/react-auth-strapi@0.9.0) (2026-09-28)

### Features

- **forms:** render Zod errors in the current locale ([#1272](https://github.com/ttoss/ttoss/issues/1272)) ([2f7579e](https://github.com/ttoss/ttoss/commit/2f7579e67b29f57bc68a48058d8618ee61361e61)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

## [0.8.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.8.5...@ttoss/react-auth-strapi@0.8.6) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.8.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.8.4...@ttoss/react-auth-strapi@0.8.5) (2026-09-28)

### Bug Fixes

- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))

## [0.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.8.3...@ttoss/react-auth-strapi@0.8.4) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.8.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.8.2...@ttoss/react-auth-strapi@0.8.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.8.1...@ttoss/react-auth-strapi@0.8.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.8.0...@ttoss/react-auth-strapi@0.8.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-auth-strapi

# 0.8.0 (2026-09-26)

### Bug Fixes

- **openapi-codegen:** stop silently dropping header and cookie parameters ([#1246](https://github.com/ttoss/ttoss/issues/1246)) ([96be791](https://github.com/ttoss/ttoss/commit/96be791cfcb12c9d7521c60091a2b76303fa3924))

### Features

- **react-auth-strapi:** support Google/social sign-in via Strapi providers ([#1259](https://github.com/ttoss/ttoss/issues/1259)) ([25bc4d9](https://github.com/ttoss/ttoss/commit/25bc4d94bff4b989457078cb325c3449cb6ec08f))

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.7.0...@ttoss/react-auth-strapi@0.7.1) (2026-09-04)

**Note:** Version bump only for package @ttoss/react-auth-strapi

# [0.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.6.0...@ttoss/react-auth-strapi@0.7.0) (2026-09-01)

### Features

- **cloud-auth,react-auth:** add Google and Facebook sign-in ([#1214](https://github.com/ttoss/ttoss/issues/1214)) ([c593c06](https://github.com/ttoss/ttoss/commit/c593c063fbd6a60a66438c0f84d6ee299b0a5ed1))

# 0.6.0 (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [0.5.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.5.3...@ttoss/react-auth-strapi@0.5.4) (2026-06-28)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.5.2...@ttoss/react-auth-strapi@0.5.3) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.5.1...@ttoss/react-auth-strapi@0.5.2) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.5.0...@ttoss/react-auth-strapi@0.5.1) (2026-06-19)

**Note:** Version bump only for package @ttoss/react-auth-strapi

# [0.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.40...@ttoss/react-auth-strapi@0.5.0) (2026-06-19)

### Features

- **react-notifications:** add actions support and render as buttons ([#1080](https://github.com/ttoss/ttoss/issues/1080)) ([0c8c32a](https://github.com/ttoss/ttoss/commit/0c8c32a2c6e35f740955580b72b4d0131c5ad983)), closes [#1079](https://github.com/ttoss/ttoss/issues/1079)

## 0.4.40 (2026-06-15)

### Bug Fixes

- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [0.4.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.38...@ttoss/react-auth-strapi@0.4.39) (2026-06-12)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.37...@ttoss/react-auth-strapi@0.4.38) (2026-06-10)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.36...@ttoss/react-auth-strapi@0.4.37) (2026-06-09)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.35...@ttoss/react-auth-strapi@0.4.36) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [0.4.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.34...@ttoss/react-auth-strapi@0.4.35) (2026-06-09)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.33...@ttoss/react-auth-strapi@0.4.34) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.4.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.32...@ttoss/react-auth-strapi@0.4.33) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.31...@ttoss/react-auth-strapi@0.4.32) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.30...@ttoss/react-auth-strapi@0.4.31) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.4.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.29...@ttoss/react-auth-strapi@0.4.30) (2026-06-03)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.28...@ttoss/react-auth-strapi@0.4.29) (2026-06-02)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.27...@ttoss/react-auth-strapi@0.4.28) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.26...@ttoss/react-auth-strapi@0.4.27) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.25...@ttoss/react-auth-strapi@0.4.26) (2026-05-11)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.24...@ttoss/react-auth-strapi@0.4.25) (2026-05-04)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.23...@ttoss/react-auth-strapi@0.4.24) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.22...@ttoss/react-auth-strapi@0.4.23) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.4.22 (2026-04-23)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.16...@ttoss/react-auth-strapi@0.4.21) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.16...@ttoss/react-auth-strapi@0.4.20) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.16...@ttoss/react-auth-strapi@0.4.19) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.16...@ttoss/react-auth-strapi@0.4.18) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.16...@ttoss/react-auth-strapi@0.4.17) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.4.16 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.4.15 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.4.14 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.4.13 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.4.12 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.4.11 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.4.10 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.4.9 (2026-03-31)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.7...@ttoss/react-auth-strapi@0.4.8) (2026-03-31)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.6...@ttoss/react-auth-strapi@0.4.7) (2026-03-24)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.5...@ttoss/react-auth-strapi@0.4.6) (2026-03-23)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.4...@ttoss/react-auth-strapi@0.4.5) (2026-03-20)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.3...@ttoss/react-auth-strapi@0.4.4) (2026-03-19)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## 0.4.3 (2026-03-19)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.1...@ttoss/react-auth-strapi@0.4.2) (2026-02-23)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.4.0...@ttoss/react-auth-strapi@0.4.1) (2026-02-21)

### Bug Fixes

- auth strapi forgot password ([#873](https://github.com/ttoss/ttoss/issues/873)) ([409d6a6](https://github.com/ttoss/ttoss/commit/409d6a60f976fd84444758431a5514389eea77da))

# [0.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.3.5...@ttoss/react-auth-strapi@0.4.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.3.4...@ttoss/react-auth-strapi@0.3.5) (2026-02-03)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.3.3...@ttoss/react-auth-strapi@0.3.4) (2026-01-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.3.2...@ttoss/react-auth-strapi@0.3.3) (2026-01-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.3.1...@ttoss/react-auth-strapi@0.3.2) (2026-01-21)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.3.0...@ttoss/react-auth-strapi@0.3.1) (2026-01-17)

**Note:** Version bump only for package @ttoss/react-auth-strapi

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.60...@ttoss/react-auth-strapi@0.3.0) (2026-01-16)

### Features

- **forms:** consolidate i18n separator logic in FormFieldNumericFormat ([#849](https://github.com/ttoss/ttoss/issues/849)) ([7c87bca](https://github.com/ttoss/ttoss/commit/7c87bca059ab6e454b48fb3439774c2498c8a44b))

## [0.2.60](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.59...@ttoss/react-auth-strapi@0.2.60) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [0.2.59](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.58...@ttoss/react-auth-strapi@0.2.59) (2026-01-07)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.58](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.57...@ttoss/react-auth-strapi@0.2.58) (2026-01-01)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.57](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.56...@ttoss/react-auth-strapi@0.2.57) (2025-12-30)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.56](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.55...@ttoss/react-auth-strapi@0.2.56) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.55](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.54...@ttoss/react-auth-strapi@0.2.55) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.54](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.53...@ttoss/react-auth-strapi@0.2.54) (2025-12-23)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.53](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.52...@ttoss/react-auth-strapi@0.2.53) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.52](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.51...@ttoss/react-auth-strapi@0.2.52) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.51](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.50...@ttoss/react-auth-strapi@0.2.51) (2025-12-18)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.50](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.49...@ttoss/react-auth-strapi@0.2.50) (2025-12-15)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.49](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.48...@ttoss/react-auth-strapi@0.2.49) (2025-12-10)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.48](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.47...@ttoss/react-auth-strapi@0.2.48) (2025-12-08)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.47](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.46...@ttoss/react-auth-strapi@0.2.47) (2025-12-08)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.46](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.45...@ttoss/react-auth-strapi@0.2.46) (2025-12-05)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.45](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.44...@ttoss/react-auth-strapi@0.2.45) (2025-12-04)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.44](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.43...@ttoss/react-auth-strapi@0.2.44) (2025-12-02)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.43](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.42...@ttoss/react-auth-strapi@0.2.43) (2025-12-02)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.42](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.41...@ttoss/react-auth-strapi@0.2.42) (2025-12-01)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.41](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.40...@ttoss/react-auth-strapi@0.2.41) (2025-12-01)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.40](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.39...@ttoss/react-auth-strapi@0.2.40) (2025-11-28)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.39](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.38...@ttoss/react-auth-strapi@0.2.39) (2025-11-28)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.38](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.37...@ttoss/react-auth-strapi@0.2.38) (2025-11-27)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.37](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.36...@ttoss/react-auth-strapi@0.2.37) (2025-11-26)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.36](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.35...@ttoss/react-auth-strapi@0.2.36) (2025-11-26)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.35](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.34...@ttoss/react-auth-strapi@0.2.35) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.34](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.33...@ttoss/react-auth-strapi@0.2.34) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.33](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.32...@ttoss/react-auth-strapi@0.2.33) (2025-11-24)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.32](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.31...@ttoss/react-auth-strapi@0.2.32) (2025-11-23)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.31](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.30...@ttoss/react-auth-strapi@0.2.31) (2025-11-23)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.30](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.29...@ttoss/react-auth-strapi@0.2.30) (2025-11-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.29](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.28...@ttoss/react-auth-strapi@0.2.29) (2025-11-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.28](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.27...@ttoss/react-auth-strapi@0.2.28) (2025-11-22)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.27](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.26...@ttoss/react-auth-strapi@0.2.27) (2025-11-21)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.26](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.25...@ttoss/react-auth-strapi@0.2.26) (2025-11-21)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.25](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.24...@ttoss/react-auth-strapi@0.2.25) (2025-11-21)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.24](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.23...@ttoss/react-auth-strapi@0.2.24) (2025-11-19)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.23](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.22...@ttoss/react-auth-strapi@0.2.23) (2025-11-17)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.22](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.21...@ttoss/react-auth-strapi@0.2.22) (2025-11-17)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.20...@ttoss/react-auth-strapi@0.2.21) (2025-11-14)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.19...@ttoss/react-auth-strapi@0.2.20) (2025-11-12)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.18...@ttoss/react-auth-strapi@0.2.19) (2025-11-12)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.17...@ttoss/react-auth-strapi@0.2.18) (2025-11-11)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.16...@ttoss/react-auth-strapi@0.2.17) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.2.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.15...@ttoss/react-auth-strapi@0.2.16) (2025-10-16)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.14...@ttoss/react-auth-strapi@0.2.15) (2025-10-14)

### Bug Fixes

- file uploader ([#742](https://github.com/ttoss/ttoss/issues/742)) ([28b5d4f](https://github.com/ttoss/ttoss/commit/28b5d4f87e3233a7efa523eb9c9ee01dbb7727e2))

## [0.2.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.13...@ttoss/react-auth-strapi@0.2.14) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.12...@ttoss/react-auth-strapi@0.2.13) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.11...@ttoss/react-auth-strapi@0.2.12) (2025-10-12)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.10...@ttoss/react-auth-strapi@0.2.11) (2025-10-12)

### Bug Fixes

- i18n ([#739](https://github.com/ttoss/ttoss/issues/739)) ([e54f571](https://github.com/ttoss/ttoss/commit/e54f57143ac7c2bc974737b91c76658a13f4ee72))

## [0.2.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.9...@ttoss/react-auth-strapi@0.2.10) (2025-10-11)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.8...@ttoss/react-auth-strapi@0.2.9) (2025-10-10)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.7...@ttoss/react-auth-strapi@0.2.8) (2025-10-09)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.6...@ttoss/react-auth-strapi@0.2.7) (2025-10-07)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.5...@ttoss/react-auth-strapi@0.2.6) (2025-10-06)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.4...@ttoss/react-auth-strapi@0.2.5) (2025-10-02)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.3...@ttoss/react-auth-strapi@0.2.4) (2025-10-02)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.2...@ttoss/react-auth-strapi@0.2.3) (2025-09-24)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.1...@ttoss/react-auth-strapi@0.2.2) (2025-09-19)

**Note:** Version bump only for package @ttoss/react-auth-strapi

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-auth-strapi@0.2.0...@ttoss/react-auth-strapi@0.2.1) (2025-08-16)

### Bug Fixes

- auth strapi ([#723](https://github.com/ttoss/ttoss/issues/723)) ([645b845](https://github.com/ttoss/ttoss/commit/645b8452612a970780f6a92fc9dc4a2a5cfe9e26))

# 0.2.0 (2025-08-15)

### Features

- react auth core ([#722](https://github.com/ttoss/ttoss/issues/722)) ([027faed](https://github.com/ttoss/ttoss/commit/027faedc769a2449f1b92a51472106ba116fbcf6))
