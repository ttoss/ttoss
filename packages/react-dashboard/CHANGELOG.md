# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.20.5 (2026-12-04)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.20.4 (2026-11-16)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.20.3 (2026-11-10)

### Bug Fixes

- **react-dashboard:** two quarter-width cards per row on a phone, values fit the card ([#1432](https://github.com/ttoss/ttoss/issues/1432)) ([25d9191](https://github.com/ttoss/ttoss/commit/25d9191d5bf9615a578360a260421982f1550cdf))

## 0.20.2 (2026-11-03)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.20.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-dashboard%400.20.0...%40ttoss%2Freact-dashboard%400.20.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-dashboard

# 0.20.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))
- **deps:** bump vulnerable and deprecated dependencies within existing ranges ([#1324](https://github.com/ttoss/ttoss/issues/1324)) ([a633312](https://github.com/ttoss/ttoss/commit/a633312f71bc515cf15135f2a1caae6835a4d155))
- **react-dashboard:** messages shipped without ids, and a build guard in @ttoss/config ([#1270](https://github.com/ttoss/ttoss/issues/1270)) ([98fc6b7](https://github.com/ttoss/ttoss/commit/98fc6b7d5baef98b111c6e5e5551df6ee0b4a615))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- **react-dashboard,react-billing:** translatable copy and locale-aware percentages ([#1274](https://github.com/ttoss/ttoss/issues/1274)) ([38f2003](https://github.com/ttoss/ttoss/commit/38f200388b07d711ff62f6acc227b27854fde9dd)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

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

## [0.19.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-dashboard%400.19.3...%40ttoss%2Freact-dashboard%400.19.4) (2026-10-21)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.19.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-dashboard%400.19.2...%40ttoss%2Freact-dashboard%400.19.3) (2026-10-20)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.19.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-dashboard%400.19.1...%40ttoss%2Freact-dashboard%400.19.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.19.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-dashboard%400.19.0...%40ttoss%2Freact-dashboard%400.19.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/react-dashboard

# [0.19.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-dashboard%400.18.0...%40ttoss%2Freact-dashboard%400.19.0) (2026-10-14)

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

# [0.18.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Freact-dashboard%400.17.8...%40ttoss%2Freact-dashboard%400.18.0) (2026-10-14)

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

## [0.17.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.17.7...@ttoss/react-dashboard@0.17.8) (2026-10-14)

### Bug Fixes

- **deps:** bump vulnerable and deprecated dependencies within existing ranges ([#1324](https://github.com/ttoss/ttoss/issues/1324)) ([a633312](https://github.com/ttoss/ttoss/commit/a633312f71bc515cf15135f2a1caae6835a4d155))

## [0.17.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.17.6...@ttoss/react-dashboard@0.17.7) (2026-10-11)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))

## [0.17.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.17.5...@ttoss/react-dashboard@0.17.6) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.17.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.17.4...@ttoss/react-dashboard@0.17.5) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.17.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.17.3...@ttoss/react-dashboard@0.17.4) (2026-10-07)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.17.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.17.2...@ttoss/react-dashboard@0.17.3) (2026-10-06)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.17.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.17.1...@ttoss/react-dashboard@0.17.2) (2026-10-05)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.17.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.17.0...@ttoss/react-dashboard@0.17.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/react-dashboard

# 0.17.0 (2026-09-30)

### Bug Fixes

- **react-dashboard:** messages shipped without ids, and a build guard in @ttoss/config ([#1270](https://github.com/ttoss/ttoss/issues/1270)) ([98fc6b7](https://github.com/ttoss/ttoss/commit/98fc6b7d5baef98b111c6e5e5551df6ee0b4a615))

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- **react-dashboard,react-billing:** translatable copy and locale-aware percentages ([#1274](https://github.com/ttoss/ttoss/issues/1274)) ([38f2003](https://github.com/ttoss/ttoss/commit/38f200388b07d711ff62f6acc227b27854fde9dd)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **react-dashboard:** add renderCardDetail and clickableCardFilter for in-grid card expansion ([#1139](https://github.com/ttoss/ttoss/issues/1139)) ([8c4ebf4](https://github.com/ttoss/ttoss/commit/8c4ebf4ae0bad6934473a70c3e40e13e938cf104)), closes [#1138](https://github.com/ttoss/ttoss/issues/1138)
- **react-dashboard:** controlled selection, configurable slot height, and multi-slot mode ([#1151](https://github.com/ttoss/ttoss/issues/1151)) ([f4f0c2d](https://github.com/ttoss/ttoss/commit/f4f0c2dff94d8355c85754cf8a9a0a7965ea7891))

## [0.16.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.16.1...@ttoss/react-dashboard@0.16.2) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.16.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.16.0...@ttoss/react-dashboard@0.16.1) (2026-09-29)

**Note:** Version bump only for package @ttoss/react-dashboard

# [0.16.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.15.0...@ttoss/react-dashboard@0.16.0) (2026-09-28)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

# [0.15.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.14.6...@ttoss/react-dashboard@0.15.0) (2026-09-28)

### Features

- **react-dashboard,react-billing:** translatable copy and locale-aware percentages ([#1274](https://github.com/ttoss/ttoss/issues/1274)) ([38f2003](https://github.com/ttoss/ttoss/commit/38f200388b07d711ff62f6acc227b27854fde9dd)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

## [0.14.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.14.5...@ttoss/react-dashboard@0.14.6) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.14.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.14.4...@ttoss/react-dashboard@0.14.5) (2026-09-28)

### Bug Fixes

- **react-dashboard:** messages shipped without ids, and a build guard in @ttoss/config ([#1270](https://github.com/ttoss/ttoss/issues/1270)) ([98fc6b7](https://github.com/ttoss/ttoss/commit/98fc6b7d5baef98b111c6e5e5551df6ee0b4a615))

## [0.14.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.14.3...@ttoss/react-dashboard@0.14.4) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.14.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.14.2...@ttoss/react-dashboard@0.14.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.14.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.14.1...@ttoss/react-dashboard@0.14.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.14.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.14.0...@ttoss/react-dashboard@0.14.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/react-dashboard

# 0.14.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.13.1 (2026-09-04)

**Note:** Version bump only for package @ttoss/react-dashboard

# 0.13.0 (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

# [0.12.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.11.0...@ttoss/react-dashboard@0.12.0) (2026-07-20)

### Features

- **react-dashboard:** controlled selection, configurable slot height, and multi-slot mode ([#1151](https://github.com/ttoss/ttoss/issues/1151)) ([f4f0c2d](https://github.com/ttoss/ttoss/commit/f4f0c2dff94d8355c85754cf8a9a0a7965ea7891))

# [0.11.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.9.0...@ttoss/react-dashboard@0.11.0) (2026-07-17)

### Features

- **react-dashboard:** add renderCardDetail and clickableCardFilter for in-grid card expansion ([#1139](https://github.com/ttoss/ttoss/issues/1139)) ([8c4ebf4](https://github.com/ttoss/ttoss/commit/8c4ebf4ae0bad6934473a70c3e40e13e938cf104)), closes [#1138](https://github.com/ttoss/ttoss/issues/1138)

# 0.9.0 (2026-07-14)

### Features

- **react-dashboard:** add BigNumberSparkline card for lineChart type ([#1124](https://github.com/ttoss/ttoss/issues/1124)) ([3917371](https://github.com/ttoss/ttoss/commit/3917371afeb9e8bde26cabe13d7284119948786d))

## [0.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.8.3...@ttoss/react-dashboard@0.8.4) (2026-06-28)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.8.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.8.2...@ttoss/react-dashboard@0.8.3) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.8.1...@ttoss/react-dashboard@0.8.2) (2026-06-22)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.8.0...@ttoss/react-dashboard@0.8.1) (2026-06-19)

**Note:** Version bump only for package @ttoss/react-dashboard

# [0.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.21...@ttoss/react-dashboard@0.8.0) (2026-06-19)

### Features

- **react-dashboard:** composable filters, sx passthrough, type fix, conditional divider ([#1087](https://github.com/ttoss/ttoss/issues/1087)) ([c93f5d4](https://github.com/ttoss/ttoss/commit/c93f5d46db448f1e164cdd1fcd8243e063e9cea5))

## [0.7.21](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.20...@ttoss/react-dashboard@0.7.21) (2026-06-19)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.7.20 (2026-06-15)

### Bug Fixes

- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [0.7.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.18...@ttoss/react-dashboard@0.7.19) (2026-06-12)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.17...@ttoss/react-dashboard@0.7.18) (2026-06-10)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.16...@ttoss/react-dashboard@0.7.17) (2026-06-09)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.15...@ttoss/react-dashboard@0.7.16) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [0.7.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.14...@ttoss/react-dashboard@0.7.15) (2026-06-09)

### Bug Fixes

- **@ttoss/react-notifications:** move @ttoss/components to dependencies ([#1029](https://github.com/ttoss/ttoss/issues/1029)) ([51c5d30](https://github.com/ttoss/ttoss/commit/51c5d30602c44d3620fab2072969c7b12d6243d0)), closes [#1028](https://github.com/ttoss/ttoss/issues/1028)

## [0.7.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.13...@ttoss/react-dashboard@0.7.14) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.7.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.12...@ttoss/react-dashboard@0.7.13) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.11...@ttoss/react-dashboard@0.7.12) (2026-06-05)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.10...@ttoss/react-dashboard@0.7.11) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.7.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.9...@ttoss/react-dashboard@0.7.10) (2026-06-03)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.8...@ttoss/react-dashboard@0.7.9) (2026-06-02)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.7...@ttoss/react-dashboard@0.7.8) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.6...@ttoss/react-dashboard@0.7.7) (2026-05-13)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.5...@ttoss/react-dashboard@0.7.6) (2026-05-11)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.4...@ttoss/react-dashboard@0.7.5) (2026-05-04)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.3...@ttoss/react-dashboard@0.7.4) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.2...@ttoss/react-dashboard@0.7.3) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.1...@ttoss/react-dashboard@0.7.2) (2026-04-23)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.7.0...@ttoss/react-dashboard@0.7.1) (2026-04-17)

### Bug Fixes

- buttons on dashboard ([#951](https://github.com/ttoss/ttoss/issues/951)) ([c2101e0](https://github.com/ttoss/ttoss/commit/c2101e06ff55597aa3f774e74c30169a516b742b))

# [0.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.20...@ttoss/react-dashboard@0.7.0) (2026-04-17)

### Features

- **react-dashboard:** add onEditingGridChange, card utils, period presets, currency prop ([#947](https://github.com/ttoss/ttoss/issues/947)) ([8c4d4a2](https://github.com/ttoss/ttoss/commit/8c4d4a206956fd6a2237055dbae7036db1324d9d))

## [0.6.20](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.15...@ttoss/react-dashboard@0.6.20) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.15...@ttoss/react-dashboard@0.6.19) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.15...@ttoss/react-dashboard@0.6.18) (2026-04-07)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.15...@ttoss/react-dashboard@0.6.17) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.15...@ttoss/react-dashboard@0.6.16) (2026-04-04)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.6.15 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.6.14 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.6.13 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.6.12 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.6.11 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.6.10 (2026-04-01)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.6.9 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.6.8 (2026-03-31)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.6...@ttoss/react-dashboard@0.6.7) (2026-03-31)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.5...@ttoss/react-dashboard@0.6.6) (2026-03-24)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.4...@ttoss/react-dashboard@0.6.5) (2026-03-23)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.3...@ttoss/react-dashboard@0.6.4) (2026-03-20)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.2...@ttoss/react-dashboard@0.6.3) (2026-03-19)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.1...@ttoss/react-dashboard@0.6.2) (2026-03-19)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.6.0...@ttoss/react-dashboard@0.6.1) (2026-03-04)

### Bug Fixes

- dashboard styles ([#882](https://github.com/ttoss/ttoss/issues/882)) ([4c966e0](https://github.com/ttoss/ttoss/commit/4c966e02e4bba4b82032c35fba9f378f922146e4))

# [0.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.5.1...@ttoss/react-dashboard@0.6.0) (2026-02-26)

### Features

- dashboard cards with id ([#877](https://github.com/ttoss/ttoss/issues/877)) ([1285246](https://github.com/ttoss/ttoss/commit/128524605d51b70d180f551d0b2f092297cf3c34))

## [0.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.5.0...@ttoss/react-dashboard@0.5.1) (2026-02-23)

**Note:** Version bump only for package @ttoss/react-dashboard

# [0.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.4.0...@ttoss/react-dashboard@0.5.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

# [0.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.3.7...@ttoss/react-dashboard@0.4.0) (2026-02-10)

### Features

- add optional suffix to dashboard card value ([#868](https://github.com/ttoss/ttoss/issues/868)) ([247725c](https://github.com/ttoss/ttoss/commit/247725c28b09ee5c305318e8c8666d0bbea2f477))

## [0.3.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.3.6...@ttoss/react-dashboard@0.3.7) (2026-02-03)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.3.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.3.5...@ttoss/react-dashboard@0.3.6) (2026-01-28)

### Bug Fixes

- dashboard trend icon ([#864](https://github.com/ttoss/ttoss/issues/864)) ([25b6557](https://github.com/ttoss/ttoss/commit/25b65579b21f5312dd521a8982ec3fad9659cb8b))

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.3.4...@ttoss/react-dashboard@0.3.5) (2026-01-27)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.3.3...@ttoss/react-dashboard@0.3.4) (2026-01-26)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.3.2...@ttoss/react-dashboard@0.3.3) (2026-01-22)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.3.1...@ttoss/react-dashboard@0.3.2) (2026-01-22)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.3.0...@ttoss/react-dashboard@0.3.1) (2026-01-21)

**Note:** Version bump only for package @ttoss/react-dashboard

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.2.4...@ttoss/react-dashboard@0.3.0) (2026-01-20)

### Features

- add section divisor to dashboard grid ([#854](https://github.com/ttoss/ttoss/issues/854)) ([1ddf75a](https://github.com/ttoss/ttoss/commit/1ddf75a254bf95588182af230ba94b66e09d0443))

## [0.2.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.2.3...@ttoss/react-dashboard@0.2.4) (2026-01-16)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.2.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.2.2...@ttoss/react-dashboard@0.2.3) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [0.2.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.2.1...@ttoss/react-dashboard@0.2.2) (2026-01-12)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.2.0...@ttoss/react-dashboard@0.2.1) (2026-01-09)

**Note:** Version bump only for package @ttoss/react-dashboard

# [0.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.19...@ttoss/react-dashboard@0.2.0) (2026-01-07)

### Features

- add decimals places control to dashboard cards ([#838](https://github.com/ttoss/ttoss/issues/838)) ([88daaae](https://github.com/ttoss/ttoss/commit/88daaae69a3e829bd2680e7e1cc938d9eff94561))

## [0.1.19](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.18...@ttoss/react-dashboard@0.1.19) (2026-01-07)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.18](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.17...@ttoss/react-dashboard@0.1.18) (2026-01-01)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.17](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.16...@ttoss/react-dashboard@0.1.17) (2025-12-30)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.16](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.15...@ttoss/react-dashboard@0.1.16) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.15](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.14...@ttoss/react-dashboard@0.1.15) (2025-12-29)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.14](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.13...@ttoss/react-dashboard@0.1.14) (2025-12-23)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.13](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.12...@ttoss/react-dashboard@0.1.13) (2025-12-23)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.12](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.11...@ttoss/react-dashboard@0.1.12) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.11](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.10...@ttoss/react-dashboard@0.1.11) (2025-12-22)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.10](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.9...@ttoss/react-dashboard@0.1.10) (2025-12-18)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.9](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.8...@ttoss/react-dashboard@0.1.9) (2025-12-15)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.8](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.7...@ttoss/react-dashboard@0.1.8) (2025-12-15)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.7](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.6...@ttoss/react-dashboard@0.1.7) (2025-12-15)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.5...@ttoss/react-dashboard@0.1.6) (2025-12-10)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.4...@ttoss/react-dashboard@0.1.5) (2025-12-08)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.3...@ttoss/react-dashboard@0.1.4) (2025-12-08)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.2...@ttoss/react-dashboard@0.1.3) (2025-12-05)

**Note:** Version bump only for package @ttoss/react-dashboard

## [0.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/react-dashboard@0.1.1...@ttoss/react-dashboard@0.1.2) (2025-12-04)

**Note:** Version bump only for package @ttoss/react-dashboard

## 0.1.1 (2025-12-02)

**Note:** Version bump only for package @ttoss/react-dashboard
