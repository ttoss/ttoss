# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.3 (2026-12-04)

### Bug Fixes

- **theme:** the Oca layout.container no longer forces a 1200px minimum width ([#1484](https://github.com/ttoss/ttoss/issues/1484)) ([f6451fa](https://github.com/ttoss/ttoss/commit/f6451fa058931fc6441a8a349ca159a1e2056278))

## 5.0.2 (2026-11-16)

**Note:** Version bump only for package @ttoss/theme

## [5.0.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Ftheme%405.0.0...%40ttoss%2Ftheme%405.0.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/theme

# 5.0.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **theme:** give checkbox/radio icons a fixed size instead of min-content ([#1225](https://github.com/ttoss/ttoss/issues/1225)) ([46f61b2](https://github.com/ttoss/ttoss/commit/46f61b24719e796a9fb74174f32a8463ccbdd55d))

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

# [4.0.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Ftheme%403.0.0...%40ttoss%2Ftheme%404.0.0) (2026-10-14)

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

# [3.0.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Ftheme%402.15.0...%40ttoss%2Ftheme%403.0.0) (2026-10-14)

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

# 2.15.0 (2026-10-14)

### Features

- **geovis,geovis-workspace:** 3D polygon extrusion, a view-mode choi… ([#1308](https://github.com/ttoss/ttoss/issues/1308)) ([8ecea5c](https://github.com/ttoss/ttoss/commit/8ecea5c8167762c009c8c62c9d0dc004519e021e))

# 2.14.0 (2026-10-01)

### Features

- **i18n-core:** tell whether a reference renders in the instance's locale ([#1276](https://github.com/ttoss/ttoss/issues/1276)) ([21f046f](https://github.com/ttoss/ttoss/commit/21f046ffde3266f6a4180d0ea080f860a3a10327))

## 2.13.3 (2026-09-30)

### Bug Fixes

- **theme:** give checkbox/radio icons a fixed size instead of min-content ([#1225](https://github.com/ttoss/ttoss/issues/1225)) ([46f61b2](https://github.com/ttoss/ttoss/commit/46f61b24719e796a9fb74174f32a8463ccbdd55d))

## [2.13.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.13.1...@ttoss/theme@2.13.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/theme

## [2.13.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.13.0...@ttoss/theme@2.13.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/theme

# 2.13.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 2.12.2 (2026-09-04)

### Bug Fixes

- **theme:** give checkbox/radio icons a fixed size instead of min-content ([#1225](https://github.com/ttoss/ttoss/issues/1225)) ([46f61b2](https://github.com/ttoss/ttoss/commit/46f61b24719e796a9fb74174f32a8463ccbdd55d))

## 2.12.1 (2026-08-31)

**Note:** Version bump only for package @ttoss/theme

# 2.12.0 (2026-06-19)

### Features

- **react-notifications:** add actions support and render as buttons ([#1080](https://github.com/ttoss/ttoss/issues/1080)) ([0c8c32a](https://github.com/ttoss/ttoss/commit/0c8c32a2c6e35f740955580b72b4d0131c5ad983)), closes [#1079](https://github.com/ttoss/ttoss/issues/1079)

## [2.11.27](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.26...@ttoss/theme@2.11.27) (2026-06-10)

**Note:** Version bump only for package @ttoss/theme

## [2.11.26](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.25...@ttoss/theme@2.11.26) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [2.11.25](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.24...@ttoss/theme@2.11.25) (2026-06-09)

**Note:** Version bump only for package @ttoss/theme

## [2.11.24](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.23...@ttoss/theme@2.11.24) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [2.11.23](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.22...@ttoss/theme@2.11.23) (2026-06-05)

**Note:** Version bump only for package @ttoss/theme

## [2.11.22](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.21...@ttoss/theme@2.11.22) (2026-06-05)

**Note:** Version bump only for package @ttoss/theme

## [2.11.21](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.20...@ttoss/theme@2.11.21) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [2.11.20](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.19...@ttoss/theme@2.11.20) (2026-06-03)

**Note:** Version bump only for package @ttoss/theme

## [2.11.19](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.18...@ttoss/theme@2.11.19) (2026-06-02)

**Note:** Version bump only for package @ttoss/theme

## [2.11.18](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.17...@ttoss/theme@2.11.18) (2026-05-13)

**Note:** Version bump only for package @ttoss/theme

## [2.11.17](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.16...@ttoss/theme@2.11.17) (2026-05-13)

**Note:** Version bump only for package @ttoss/theme

## 2.11.16 (2026-05-11)

### Bug Fixes

- visited link text color ([#982](https://github.com/ttoss/ttoss/issues/982)) ([7d8d233](https://github.com/ttoss/ttoss/commit/7d8d233893bdb10c3140600f4d5e750137b11723))

## [2.11.15](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.14...@ttoss/theme@2.11.15) (2026-04-23)

**Note:** Version bump only for package @ttoss/theme

## 2.11.14 (2026-04-23)

**Note:** Version bump only for package @ttoss/theme

## [2.11.13](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.8...@ttoss/theme@2.11.13) (2026-04-07)

**Note:** Version bump only for package @ttoss/theme

## [2.11.12](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.8...@ttoss/theme@2.11.12) (2026-04-07)

**Note:** Version bump only for package @ttoss/theme

## [2.11.11](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.8...@ttoss/theme@2.11.11) (2026-04-07)

**Note:** Version bump only for package @ttoss/theme

## [2.11.10](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.8...@ttoss/theme@2.11.10) (2026-04-04)

**Note:** Version bump only for package @ttoss/theme

## [2.11.9](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.11.8...@ttoss/theme@2.11.9) (2026-04-04)

**Note:** Version bump only for package @ttoss/theme

## 2.11.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 2.11.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 2.11.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/theme

## 2.11.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/theme

## 2.11.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/theme

## 2.11.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/theme

## 2.11.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 2.11.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/theme

# 2.11.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

# 2.10.0 (2026-03-19)

### Features

- **forms:** generic FormFieldPhone with configurable and editable country code ([#892](https://github.com/ttoss/ttoss/issues/892)) ([0ef9c71](https://github.com/ttoss/ttoss/commit/0ef9c71efbf902ce94312068c5995dcfdb6df4e4))

## 2.9.2 (2026-02-15)

### Bug Fixes

- disabled auxiliary checkbox ([#857](https://github.com/ttoss/ttoss/issues/857)) ([7704df6](https://github.com/ttoss/ttoss/commit/7704df618093dd60d89f8ba1a866840b51e84e9b))

## 2.9.1 (2026-01-12)

### Bug Fixes

- lambda postgres query ([5f83de8](https://github.com/ttoss/ttoss/commit/5f83de840ddbd7789343ca2aeb81c981a6266303))

# 2.9.0 (2025-12-30)

### Features

- implement theme-controlled padding for layout components ([#821](https://github.com/ttoss/ttoss/issues/821)) ([fad18ed](https://github.com/ttoss/ttoss/commit/fad18edd6f29e2dc3e17e4cb363e567899dbea18))

## 2.8.1 (2025-12-18)

### Bug Fixes

- react duplicate using PlanCard component ([#804](https://github.com/ttoss/ttoss/issues/804)) ([4b9202d](https://github.com/ttoss/ttoss/commit/4b9202de74304b2b21fe06925dd30be24910f026))

# [2.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.7.5...@ttoss/theme@2.8.0) (2025-12-10)

### Features

- fixed width layout ([#800](https://github.com/ttoss/ttoss/issues/800)) ([84ed3c6](https://github.com/ttoss/ttoss/commit/84ed3c63399cb2d163748cc29276acd9ee0617ec))

## 2.7.5 (2025-12-08)

### Bug Fixes

- deploy theme ([f3a2746](https://github.com/ttoss/ttoss/commit/f3a2746a6e68d1a52af89ed9baf8c3e9b796778c))

## [2.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.7.3...@ttoss/theme@2.7.4) (2025-12-04)

**Note:** Version bump only for package @ttoss/theme

## [2.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.7.2...@ttoss/theme@2.7.3) (2025-11-26)

### Bug Fixes

- **forms:** make FormFieldCheckbox and FormFieldSwitch fully clickable ([#778](https://github.com/ttoss/ttoss/issues/778)) ([ffd04d5](https://github.com/ttoss/ttoss/commit/ffd04d53a08d04473dc17527d4dfad26f27692b2))

## [2.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.7.1...@ttoss/theme@2.7.2) (2025-11-24)

**Note:** Version bump only for package @ttoss/theme

## [2.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.7.0...@ttoss/theme@2.7.1) (2025-11-24)

**Note:** Version bump only for package @ttoss/theme

# [2.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.11...@ttoss/theme@2.7.0) (2025-11-23)

### Features

- add icon input tooltip ([#767](https://github.com/ttoss/ttoss/issues/767)) ([e86c9da](https://github.com/ttoss/ttoss/commit/e86c9da68d8b09ef57f55305693f923b2291d312))

## [2.6.11](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.10...@ttoss/theme@2.6.11) (2025-11-22)

**Note:** Version bump only for package @ttoss/theme

## [2.6.10](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.9...@ttoss/theme@2.6.10) (2025-11-21)

**Note:** Version bump only for package @ttoss/theme

## [2.6.9](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.8...@ttoss/theme@2.6.9) (2025-11-19)

**Note:** Version bump only for package @ttoss/theme

## [2.6.8](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.7...@ttoss/theme@2.6.8) (2025-11-11)

**Note:** Version bump only for package @ttoss/theme

## [2.6.7](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.6...@ttoss/theme@2.6.7) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [2.6.6](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.5...@ttoss/theme@2.6.6) (2025-10-12)

**Note:** Version bump only for package @ttoss/theme

## 2.6.5 (2025-10-12)

**Note:** Version bump only for package @ttoss/theme

## [2.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.3...@ttoss/theme@2.6.4) (2025-08-05)

**Note:** Version bump only for package @ttoss/theme

## [2.6.3](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.2...@ttoss/theme@2.6.3) (2025-08-02)

**Note:** Version bump only for package @ttoss/theme

## [2.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.1...@ttoss/theme@2.6.2) (2025-07-04)

**Note:** Version bump only for package @ttoss/theme

## [2.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.6.0...@ttoss/theme@2.6.1) (2025-06-20)

**Note:** Version bump only for package @ttoss/theme

# [2.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.8...@ttoss/theme@2.6.0) (2025-06-06)

### Features

- add variants to tooltip component and new props ([#696](https://github.com/ttoss/ttoss/issues/696)) ([db4e440](https://github.com/ttoss/ttoss/commit/db4e440afc14cb7d1444a78e574dee2133de1405))

## [2.5.8](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.7...@ttoss/theme@2.5.8) (2025-06-06)

**Note:** Version bump only for package @ttoss/theme

## [2.5.7](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.6...@ttoss/theme@2.5.7) (2025-04-29)

### Bug Fixes

- action button status ([#686](https://github.com/ttoss/ttoss/issues/686)) ([d90af52](https://github.com/ttoss/ttoss/commit/d90af52c88f1224d354ef35880e104cef5f202c9))

## [2.5.6](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.5...@ttoss/theme@2.5.6) (2025-04-29)

### Bug Fixes

- add settings icon ([#685](https://github.com/ttoss/ttoss/issues/685)) ([bb5d2aa](https://github.com/ttoss/ttoss/commit/bb5d2aa1f9e7a3e74d576bd6d9e3e7db1f06802a))

## [2.5.5](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.4...@ttoss/theme@2.5.5) (2025-03-02)

**Note:** Version bump only for package @ttoss/theme

## [2.5.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.3...@ttoss/theme@2.5.4) (2025-02-26)

### Bug Fixes

- drawer and implement side bar in mobile mode ([#672](https://github.com/ttoss/ttoss/issues/672)) ([ebb963a](https://github.com/ttoss/ttoss/commit/ebb963a20b749743bdb06bf14586f1b016cd78a9))

## [2.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.2...@ttoss/theme@2.5.3) (2025-02-11)

### Bug Fixes

- confirmation code auth ([#664](https://github.com/ttoss/ttoss/issues/664)) ([defcc8a](https://github.com/ttoss/ttoss/commit/defcc8a1c0e493e6c1583a8055b463ed85b6b773))

## [2.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.1...@ttoss/theme@2.5.2) (2025-02-07)

### Bug Fixes

- parse pnpm to 10v, change tooltip style and add style to 'a' com… ([#663](https://github.com/ttoss/ttoss/issues/663)) ([43216bc](https://github.com/ttoss/ttoss/commit/43216bc45ec3a693981155bb930362e8f961bc96))

## [2.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.5.0...@ttoss/theme@2.5.1) (2025-02-03)

**Note:** Version bump only for package @ttoss/theme

# [2.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.4.0...@ttoss/theme@2.5.0) (2025-01-31)

### Features

- new spacing to oca theme ([#660](https://github.com/ttoss/ttoss/issues/660)) ([2d43c1e](https://github.com/ttoss/ttoss/commit/2d43c1e750d3bd51870be54b357d1b1c9fb06868))

# [2.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.3.0...@ttoss/theme@2.4.0) (2025-01-27)

### Features

- add tab component unfinished yet integration with chakra ([#656](https://github.com/ttoss/ttoss/issues/656)) ([c9fe522](https://github.com/ttoss/ttoss/commit/c9fe522637d1ba271457ed20ffff2e84f3bebf45))

# [2.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.2.1...@ttoss/theme@2.3.0) (2025-01-23)

### Features

- add a new tooltip ([#652](https://github.com/ttoss/ttoss/issues/652)) ([a331fc1](https://github.com/ttoss/ttoss/commit/a331fc11cd83fb4f4cca96142a0bc136dc914d0f))

## [2.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.2.0...@ttoss/theme@2.2.1) (2025-01-19)

### Bug Fixes

- notifications card theme ([#651](https://github.com/ttoss/ttoss/issues/651)) ([a93cf22](https://github.com/ttoss/ttoss/commit/a93cf22fb50f5da9248ffaef94589ead346d4cb5))

# [2.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.1.1...@ttoss/theme@2.2.0) (2025-01-18)

### Features

- react notifications v2 ([#649](https://github.com/ttoss/ttoss/issues/649)) ([5cc3237](https://github.com/ttoss/ttoss/commit/5cc3237ecdb48b03b46c1b0fe4bef43d2e3f5046))

## [2.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.1.0...@ttoss/theme@2.1.1) (2025-01-12)

### Bug Fixes

- remove card from theme and style in component ([#646](https://github.com/ttoss/ttoss/issues/646)) ([964addc](https://github.com/ttoss/ttoss/commit/964addc34f04585712493f9953fb92305a21d88a))

# [2.1.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.0.2...@ttoss/theme@2.1.0) (2025-01-09)

### Features

- add collapse sidebar layout ([#642](https://github.com/ttoss/ttoss/issues/642)) ([8f5fd3e](https://github.com/ttoss/ttoss/commit/8f5fd3ec3def570b56f3c1b2b491ad229ba7649a))

## [2.0.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@2.0.1...@ttoss/theme@2.0.2) (2025-01-08)

### Bug Fixes

- export oca theme ([fdbef75](https://github.com/ttoss/ttoss/commit/fdbef752521920e20775d51f3b638c1a56edb369))

## [2.0.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.8.6...@ttoss/theme@2.0.1) (2025-01-07)

**Note:** Version bump only for package @ttoss/theme

## [1.8.6](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.8.5...@ttoss/theme@1.8.6) (2025-01-02)

### Bug Fixes

- eslint import rule ([#636](https://github.com/ttoss/ttoss/issues/636)) ([acb178f](https://github.com/ttoss/ttoss/commit/acb178f0a92b236b86af044b305ddea02bf0a714))

## [1.8.5](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.8.4...@ttoss/theme@1.8.5) (2024-12-31)

**Note:** Version bump only for package @ttoss/theme

## [1.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.8.3...@ttoss/theme@1.8.4) (2024-12-31)

**Note:** Version bump only for package @ttoss/theme

## 1.8.3 (2024-12-27)

### Bug Fixes

- add postgresdb to postgresdb-cli dep ([eb574dc](https://github.com/ttoss/ttoss/commit/eb574dcb29fb37c71a9fa378da413f95c68b656a))
- storybook themes ([#629](https://github.com/ttoss/ttoss/issues/629)) ([d5d993a](https://github.com/ttoss/ttoss/commit/d5d993a943bed7a148efa4095f3f240d63965e82))

## [1.8.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.8.1...@ttoss/theme@1.8.2) (2024-12-02)

**Note:** Version bump only for package @ttoss/theme

## [1.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.8.0...@ttoss/theme@1.8.1) (2024-11-26)

**Note:** Version bump only for package @ttoss/theme

# 1.8.0 (2024-11-22)

### Bug Fixes

- docs ([37143b2](https://github.com/ttoss/ttoss/commit/37143b2dfb515479c825e8eb42542cb306beab10))
- import ([75cb91e](https://github.com/ttoss/ttoss/commit/75cb91e818a8d173a59c8fb59cfc012dea6f815a))

### Features

- add default tokens ([#613](https://github.com/ttoss/ttoss/issues/613)) ([21a4256](https://github.com/ttoss/ttoss/commit/21a4256dd16a69bf3fa5ad90ae682ad1a44f6b0a))

## [1.7.23](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.22...@ttoss/theme@1.7.23) (2024-10-03)

**Note:** Version bump only for package @ttoss/theme

## [1.7.22](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.21...@ttoss/theme@1.7.22) (2024-09-27)

**Note:** Version bump only for package @ttoss/theme

## [1.7.21](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.20...@ttoss/theme@1.7.21) (2024-09-26)

**Note:** Version bump only for package @ttoss/theme

## [1.7.20](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.19...@ttoss/theme@1.7.20) (2024-09-17)

### Bug Fixes

- import icons error ([#594](https://github.com/ttoss/ttoss/issues/594)) ([7f73852](https://github.com/ttoss/ttoss/commit/7f73852cc038050abcf08099fe71f4afd057f9c8))

## [1.7.19](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.18...@ttoss/theme@1.7.19) (2024-09-17)

### Bug Fixes

- icons not displaying ([#593](https://github.com/ttoss/ttoss/issues/593)) ([56b1725](https://github.com/ttoss/ttoss/commit/56b17252ad30ec8151979983e2f67d644fe67b83))

## [1.7.18](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.17...@ttoss/theme@1.7.18) (2024-09-17)

**Note:** Version bump only for package @ttoss/theme

## [1.7.17](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.16...@ttoss/theme@1.7.17) (2024-09-11)

### Bug Fixes

- import icons ([#584](https://github.com/ttoss/ttoss/issues/584)) ([a647c32](https://github.com/ttoss/ttoss/commit/a647c32182fd5fe4f771284111d9caaae7704170))

## [1.7.16](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.15...@ttoss/theme@1.7.16) (2024-09-11)

### Bug Fixes

- remove css import and theme change to esm only ([#583](https://github.com/ttoss/ttoss/issues/583)) ([8dd1192](https://github.com/ttoss/ttoss/commit/8dd1192d98d7fc1a18f5885dc1ec1d18ed10a0a5))

## [1.7.15](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.14...@ttoss/theme@1.7.15) (2024-08-29)

**Note:** Version bump only for package @ttoss/theme

## [1.7.14](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.13...@ttoss/theme@1.7.14) (2024-08-28)

**Note:** Version bump only for package @ttoss/theme

## [1.7.13](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.12...@ttoss/theme@1.7.13) (2024-08-20)

**Note:** Version bump only for package @ttoss/theme

## 1.7.12 (2024-08-20)

**Note:** Version bump only for package @ttoss/theme

## [1.7.11](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.10...@ttoss/theme@1.7.11) (2024-06-28)

**Note:** Version bump only for package @ttoss/theme

## [1.7.10](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.9...@ttoss/theme@1.7.10) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))
- remove workspace protocol from peerdeps ([31314d7](https://github.com/ttoss/ttoss/commit/31314d7a0c300751993f8558f21e37c8152f0483))

## [1.7.9](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.8...@ttoss/theme@1.7.9) (2024-05-31)

**Note:** Version bump only for package @ttoss/theme

## [1.7.8](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.7...@ttoss/theme@1.7.8) (2024-05-18)

**Note:** Version bump only for package @ttoss/theme

## [1.7.7](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.6...@ttoss/theme@1.7.7) (2024-05-04)

**Note:** Version bump only for package @ttoss/theme

## [1.7.6](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.5...@ttoss/theme@1.7.6) (2024-04-27)

**Note:** Version bump only for package @ttoss/theme

## [1.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.4...@ttoss/theme@1.7.5) (2024-04-17)

**Note:** Version bump only for package @ttoss/theme

## [1.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.3...@ttoss/theme@1.7.4) (2024-04-17)

**Note:** Version bump only for package @ttoss/theme

## 1.7.3 (2024-04-11)

**Note:** Version bump only for package @ttoss/theme

## [1.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.1...@ttoss/theme@1.7.2) (2024-03-07)

**Note:** Version bump only for package @ttoss/theme

## [1.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.7.0...@ttoss/theme@1.7.1) (2024-02-24)

**Note:** Version bump only for package @ttoss/theme

# 1.7.0 (2024-01-30)

### Features

- principal tag mapping ([#468](https://github.com/ttoss/ttoss/issues/468)) ([cb9a135](https://github.com/ttoss/ttoss/commit/cb9a1355a179e65939aa8b215dfa0d624268b2b0))

## [1.6.12](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.11...@ttoss/theme@1.6.12) (2023-12-12)

**Note:** Version bump only for package @ttoss/theme

## [1.6.11](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.10...@ttoss/theme@1.6.11) (2023-12-05)

**Note:** Version bump only for package @ttoss/theme

## [1.6.10](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.9...@ttoss/theme@1.6.10) (2023-12-01)

### Bug Fixes

- package.json config error ([#436](https://github.com/ttoss/ttoss/issues/436)) ([868a3dd](https://github.com/ttoss/ttoss/commit/868a3dd033061d82edfc5a93497d0b91ac2e98e8))

## [1.6.9](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.8...@ttoss/theme@1.6.9) (2023-11-28)

### Bug Fixes

- remove exports and change to module ([#435](https://github.com/ttoss/ttoss/issues/435)) ([4e6ea74](https://github.com/ttoss/ttoss/commit/4e6ea74fbf646df3f677221ebad78becca2c26d4))

## [1.6.8](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.7...@ttoss/theme@1.6.8) (2023-11-23)

### Bug Fixes

- add disable to FormFieldSelect ([#432](https://github.com/ttoss/ttoss/issues/432)) ([aa14f74](https://github.com/ttoss/ttoss/commit/aa14f746c58035983391a367284f246b3ffb78f4))

## [1.6.7](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.6...@ttoss/theme@1.6.7) (2023-11-23)

**Note:** Version bump only for package @ttoss/theme

## [1.6.6](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.5...@ttoss/theme@1.6.6) (2023-10-19)

**Note:** Version bump only for package @ttoss/theme

## [1.6.5](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.4...@ttoss/theme@1.6.5) (2023-10-10)

**Note:** Version bump only for package @ttoss/theme

## [1.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.3...@ttoss/theme@1.6.4) (2023-09-13)

**Note:** Version bump only for package @ttoss/theme

## [1.6.3](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.2...@ttoss/theme@1.6.3) (2023-08-23)

**Note:** Version bump only for package @ttoss/theme

## [1.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.1...@ttoss/theme@1.6.2) (2023-08-22)

**Note:** Version bump only for package @ttoss/theme

## [1.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.6.0...@ttoss/theme@1.6.1) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

# [1.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.5.6...@ttoss/theme@1.6.0) (2023-08-15)

### Features

- create ttoss react-icons package ([#404](https://github.com/ttoss/ttoss/issues/404)) ([cd4c990](https://github.com/ttoss/ttoss/commit/cd4c990743da9bfd9d243d84adc38ad778824cc5))

## [1.5.6](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.5.5...@ttoss/theme@1.5.6) (2023-08-15)

**Note:** Version bump only for package @ttoss/theme

## [1.5.5](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.5.4...@ttoss/theme@1.5.5) (2023-07-13)

**Note:** Version bump only for package @ttoss/theme

## [1.5.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.5.3...@ttoss/theme@1.5.4) (2023-06-19)

**Note:** Version bump only for package @ttoss/theme

## [1.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.5.2...@ttoss/theme@1.5.3) (2023-06-12)

**Note:** Version bump only for package @ttoss/theme

## [1.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.5.1...@ttoss/theme@1.5.2) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [1.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.5.0...@ttoss/theme@1.5.1) (2023-06-12)

**Note:** Version bump only for package @ttoss/theme

# [1.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.39...@ttoss/theme@1.5.0) (2023-06-06)

### Features

- zindices tokens ([#381](https://github.com/ttoss/ttoss/issues/381)) ([4662ae7](https://github.com/ttoss/ttoss/commit/4662ae7c6469c20f4f77ebf0e73a7c037ea071a5))

## [1.4.39](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.38...@ttoss/theme@1.4.39) (2023-06-02)

**Note:** Version bump only for package @ttoss/theme

## [1.4.38](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.37...@ttoss/theme@1.4.38) (2023-05-30)

**Note:** Version bump only for package @ttoss/theme

## [1.4.37](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.36...@ttoss/theme@1.4.37) (2023-05-26)

**Note:** Version bump only for package @ttoss/theme

## [1.4.36](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.35...@ttoss/theme@1.4.36) (2023-05-24)

**Note:** Version bump only for package @ttoss/theme

## [1.4.35](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.34...@ttoss/theme@1.4.35) (2023-05-23)

**Note:** Version bump only for package @ttoss/theme

## [1.4.34](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.33...@ttoss/theme@1.4.34) (2023-05-23)

**Note:** Version bump only for package @ttoss/theme

## [1.4.33](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.32...@ttoss/theme@1.4.33) (2023-05-16)

**Note:** Version bump only for package @ttoss/theme

## [1.4.32](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.31...@ttoss/theme@1.4.32) (2023-05-12)

### Bug Fixes

- adjusted label style ([#344](https://github.com/ttoss/ttoss/issues/344)) ([0b641e7](https://github.com/ttoss/ttoss/commit/0b641e7ed29550da08ef2e6313ab573291207f80))

## [1.4.31](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.30...@ttoss/theme@1.4.31) (2023-05-10)

**Note:** Version bump only for package @ttoss/theme

## [1.4.30](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.29...@ttoss/theme@1.4.30) (2023-05-06)

**Note:** Version bump only for package @ttoss/theme

## [1.4.29](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.28...@ttoss/theme@1.4.29) (2023-05-03)

### Bug Fixes

- UI issues ([#327](https://github.com/ttoss/ttoss/issues/327)) ([c0c0b0f](https://github.com/ttoss/ttoss/commit/c0c0b0f531fe785495dca89f6309e92c1ec9c59e))

## [1.4.28](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.27...@ttoss/theme@1.4.28) (2023-05-02)

**Note:** Version bump only for package @ttoss/theme

## [1.4.27](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.26...@ttoss/theme@1.4.27) (2023-04-28)

**Note:** Version bump only for package @ttoss/theme

## [1.4.26](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.25...@ttoss/theme@1.4.26) (2023-04-28)

**Note:** Version bump only for package @ttoss/theme

## [1.4.25](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.24...@ttoss/theme@1.4.25) (2023-04-27)

**Note:** Version bump only for package @ttoss/theme

## 1.4.24 (2023-04-27)

**Note:** Version bump only for package @ttoss/theme

## [1.4.23](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.22...@ttoss/theme@1.4.23) (2023-04-24)

**Note:** Version bump only for package @ttoss/theme

## [1.4.22](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.21...@ttoss/theme@1.4.22) (2023-04-21)

**Note:** Version bump only for package @ttoss/theme

## [1.4.21](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.20...@ttoss/theme@1.4.21) (2023-04-20)

**Note:** Version bump only for package @ttoss/theme

## [1.4.20](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.19...@ttoss/theme@1.4.20) (2023-04-19)

**Note:** Version bump only for package @ttoss/theme

## [1.4.19](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.18...@ttoss/theme@1.4.19) (2023-04-18)

**Note:** Version bump only for package @ttoss/theme

## [1.4.18](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.17...@ttoss/theme@1.4.18) (2023-04-18)

**Note:** Version bump only for package @ttoss/theme

## [1.4.17](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.16...@ttoss/theme@1.4.17) (2023-04-18)

**Note:** Version bump only for package @ttoss/theme

## [1.4.16](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.15...@ttoss/theme@1.4.16) (2023-04-16)

**Note:** Version bump only for package @ttoss/theme

## [1.4.15](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.14...@ttoss/theme@1.4.15) (2023-04-13)

**Note:** Version bump only for package @ttoss/theme

## [1.4.14](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.13...@ttoss/theme@1.4.14) (2023-04-13)

**Note:** Version bump only for package @ttoss/theme

## [1.4.13](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.12...@ttoss/theme@1.4.13) (2023-04-06)

**Note:** Version bump only for package @ttoss/theme

## [1.4.12](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.11...@ttoss/theme@1.4.12) (2023-04-05)

**Note:** Version bump only for package @ttoss/theme

## [1.4.11](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.10...@ttoss/theme@1.4.11) (2023-04-05)

**Note:** Version bump only for package @ttoss/theme

## [1.4.10](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.9...@ttoss/theme@1.4.10) (2023-04-05)

**Note:** Version bump only for package @ttoss/theme

## [1.4.9](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.8...@ttoss/theme@1.4.9) (2023-04-03)

**Note:** Version bump only for package @ttoss/theme

## [1.4.8](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.7...@ttoss/theme@1.4.8) (2023-04-03)

**Note:** Version bump only for package @ttoss/theme

## [1.4.7](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.6...@ttoss/theme@1.4.7) (2023-03-31)

**Note:** Version bump only for package @ttoss/theme

## [1.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.5...@ttoss/theme@1.4.6) (2023-03-31)

**Note:** Version bump only for package @ttoss/theme

## [1.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.4...@ttoss/theme@1.4.5) (2023-03-30)

**Note:** Version bump only for package @ttoss/theme

## [1.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.3...@ttoss/theme@1.4.4) (2023-03-29)

**Note:** Version bump only for package @ttoss/theme

## [1.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.2...@ttoss/theme@1.4.3) (2023-03-26)

### Bug Fixes

- @ttoss/theme exports ([3fd2243](https://github.com/ttoss/ttoss/commit/3fd2243d8dbb2735ba8126d5da7604a0629ef9cd))

## [1.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.1...@ttoss/theme@1.4.2) (2023-03-26)

**Note:** Version bump only for package @ttoss/theme

## [1.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.4.0...@ttoss/theme@1.4.1) (2023-03-22)

**Note:** Version bump only for package @ttoss/theme

# [1.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.3.0...@ttoss/theme@1.4.0) (2023-03-20)

### Features

- add bruttal theme icons ([#249](https://github.com/ttoss/ttoss/issues/249)) ([df3d245](https://github.com/ttoss/ttoss/commit/df3d245901ea806b847bcce4af627c2c94fa12b3))

# [1.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.10...@ttoss/theme@1.3.0) (2023-03-17)

### Features

- add root styles ([#247](https://github.com/ttoss/ttoss/issues/247)) ([d6381e5](https://github.com/ttoss/ttoss/commit/d6381e51f74cabae4b5b8b49568fa1c3622a955b))

## [1.2.10](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.9...@ttoss/theme@1.2.10) (2023-03-16)

**Note:** Version bump only for package @ttoss/theme

## [1.2.9](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.8...@ttoss/theme@1.2.9) (2023-03-15)

**Note:** Version bump only for package @ttoss/theme

## [1.2.8](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.6...@ttoss/theme@1.2.8) (2023-03-14)

**Note:** Version bump only for package @ttoss/theme

## [1.2.7](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.6...@ttoss/theme@1.2.7) (2023-03-14)

**Note:** Version bump only for package @ttoss/theme

## [1.2.6](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.5...@ttoss/theme@1.2.6) (2023-03-07)

**Note:** Version bump only for package @ttoss/theme

## [1.2.5](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.4...@ttoss/theme@1.2.5) (2023-02-23)

**Note:** Version bump only for package @ttoss/theme

## [1.2.4](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.3...@ttoss/theme@1.2.4) (2023-02-15)

**Note:** Version bump only for package @ttoss/theme

## 1.2.3 (2023-02-02)

**Note:** Version bump only for package @ttoss/theme

## 1.2.2 (2023-01-11)

**Note:** Version bump only for package @ttoss/theme

## [1.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.2.0...@ttoss/theme@1.2.1) (2022-12-30)

**Note:** Version bump only for package @ttoss/theme

# 1.2.0 (2022-12-24)

### Features

- add react-auth ([#97](https://github.com/ttoss/ttoss/issues/97)) ([6686ef6](https://github.com/ttoss/ttoss/commit/6686ef6f31f2125dff3fed45aaf8b8250b4ff32c))

## [1.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.1.1...@ttoss/theme@1.1.2) (2022-12-17)

### Bug Fixes

- make terezinha farm config private ([5a35424](https://github.com/ttoss/ttoss/commit/5a354243dc236a17e865500ea8ac0ba09d5b2cd2))
- manually update published packages ([8f891be](https://github.com/ttoss/ttoss/commit/8f891bee55997a9455c45299a6eee58811a556f2))

## [1.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.1.0...@ttoss/theme@1.1.1) (2022-12-16)

### Bug Fixes

- theme deps ([c28e313](https://github.com/ttoss/ttoss/commit/c28e31382369b7ac74c5a262dec6c6a664cf4051))

# 1.1.0 (2022-12-13)

### Features

- ui infinite linear progress ([#79](https://github.com/ttoss/ttoss/issues/79)) ([5a9d0a5](https://github.com/ttoss/ttoss/commit/5a9d0a5f6ea2475590ea46f57571bc9208f9c2c5))

## [1.0.3](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.0.2...@ttoss/theme@1.0.3) (2022-11-11)

**Note:** Version bump only for package @ttoss/theme

## [1.0.2](https://github.com/ttoss/ttoss/compare/@ttoss/theme@1.0.1...@ttoss/theme@1.0.2) (2022-11-04)

**Note:** Version bump only for package @ttoss/theme

## 1.0.1 (2022-10-31)

**Note:** Version bump only for package @ttoss/theme
