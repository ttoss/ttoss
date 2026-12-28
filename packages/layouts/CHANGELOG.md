# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.17.6 (2026-12-28)

### Bug Fixes

- **layouts:** know a desktop screen in the first render ([#1522](https://github.com/ttoss/ttoss/issues/1522)) ([89829ee](https://github.com/ttoss/ttoss/commit/89829ee1576373c23e2b08e637bf8d76c5b14a20))

## 0.17.5 (2026-12-04)

**Note:** Version bump only for package @ttoss/layouts

## 0.17.4 (2026-11-16)

**Note:** Version bump only for package @ttoss/layouts

## 0.17.3 (2026-11-10)

### Bug Fixes

- **layouts:** 44px tap area for the sidebar toggle on a phone ([#1436](https://github.com/ttoss/ttoss/issues/1436)) ([af1dff3](https://github.com/ttoss/ttoss/commit/af1dff325212aac78a0421877e65c39324af88d1))

## 0.17.2 (2026-11-03)

**Note:** Version bump only for package @ttoss/layouts

## [0.17.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flayouts%400.17.0...%40ttoss%2Flayouts%400.17.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/layouts

# 0.17.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **layouts:** keep the muted border color on the open desktop sidebar ([#1333](https://github.com/ttoss/ttoss/issues/1333)) ([725d836](https://github.com/ttoss/ttoss/commit/725d836c90b02911e5c2ac559f2d207741b248d1))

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

## [0.16.5](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flayouts%400.16.4...%40ttoss%2Flayouts%400.16.5) (2026-10-21)

**Note:** Version bump only for package @ttoss/layouts

## [0.16.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flayouts%400.16.3...%40ttoss%2Flayouts%400.16.4) (2026-10-20)

**Note:** Version bump only for package @ttoss/layouts

## [0.16.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flayouts%400.16.2...%40ttoss%2Flayouts%400.16.3) (2026-10-16)

### Bug Fixes

- **layouts:** keep the muted border color on the open desktop sidebar ([#1333](https://github.com/ttoss/ttoss/issues/1333)) ([725d836](https://github.com/ttoss/ttoss/commit/725d836c90b02911e5c2ac559f2d207741b248d1))

## [0.16.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flayouts%400.16.1...%40ttoss%2Flayouts%400.16.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/layouts

## [0.16.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flayouts%400.16.0...%40ttoss%2Flayouts%400.16.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/layouts

# [0.16.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flayouts%400.15.0...%40ttoss%2Flayouts%400.16.0) (2026-10-14)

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

# [0.15.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Flayouts%400.14.8...%40ttoss%2Flayouts%400.15.0) (2026-10-14)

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

## [0.14.8](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.14.7...@ttoss/layouts@0.14.8) (2026-10-14)

**Note:** Version bump only for package @ttoss/layouts

## [0.14.7](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.14.6...@ttoss/layouts@0.14.7) (2026-10-11)

**Note:** Version bump only for package @ttoss/layouts

## [0.14.6](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.14.5...@ttoss/layouts@0.14.6) (2026-10-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.14.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.14.4...@ttoss/layouts@0.14.5) (2026-10-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.14.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.14.3...@ttoss/layouts@0.14.4) (2026-10-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.14.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.14.2...@ttoss/layouts@0.14.3) (2026-10-06)

**Note:** Version bump only for package @ttoss/layouts

## [0.14.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.14.1...@ttoss/layouts@0.14.2) (2026-10-05)

**Note:** Version bump only for package @ttoss/layouts

## [0.14.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.14.0...@ttoss/layouts@0.14.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/layouts

# 0.14.0 (2026-09-30)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [0.13.8](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.13.7...@ttoss/layouts@0.13.8) (2026-09-29)

**Note:** Version bump only for package @ttoss/layouts

## [0.13.7](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.13.6...@ttoss/layouts@0.13.7) (2026-09-29)

**Note:** Version bump only for package @ttoss/layouts

## [0.13.6](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.13.5...@ttoss/layouts@0.13.6) (2026-09-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.13.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.13.4...@ttoss/layouts@0.13.5) (2026-09-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.13.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.13.3...@ttoss/layouts@0.13.4) (2026-09-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.13.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.13.2...@ttoss/layouts@0.13.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.13.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.13.1...@ttoss/layouts@0.13.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.13.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.13.0...@ttoss/layouts@0.13.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/layouts

# 0.13.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 0.12.1 (2026-09-04)

**Note:** Version bump only for package @ttoss/layouts

# 0.12.0 (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [0.11.37](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.36...@ttoss/layouts@0.11.37) (2026-06-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.36](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.35...@ttoss/layouts@0.11.36) (2026-06-22)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.35](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.34...@ttoss/layouts@0.11.35) (2026-06-22)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.34](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.33...@ttoss/layouts@0.11.34) (2026-06-19)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.33](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.32...@ttoss/layouts@0.11.33) (2026-06-19)

**Note:** Version bump only for package @ttoss/layouts

## 0.11.32 (2026-06-15)

### Bug Fixes

- **components:** remove redundant nav element from Menu ([#1076](https://github.com/ttoss/ttoss/issues/1076)) ([52f11c8](https://github.com/ttoss/ttoss/commit/52f11c8468eb6ada306a8930271ac299a43ca9ff))
- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [0.11.31](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.30...@ttoss/layouts@0.11.31) (2026-06-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.30](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.29...@ttoss/layouts@0.11.30) (2026-06-10)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.29](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.28...@ttoss/layouts@0.11.29) (2026-06-09)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.28](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.27...@ttoss/layouts@0.11.28) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [0.11.27](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.26...@ttoss/layouts@0.11.27) (2026-06-09)

### Bug Fixes

- **@ttoss/react-notifications:** move @ttoss/components to dependencies ([#1029](https://github.com/ttoss/ttoss/issues/1029)) ([51c5d30](https://github.com/ttoss/ttoss/commit/51c5d30602c44d3620fab2072969c7b12d6243d0)), closes [#1028](https://github.com/ttoss/ttoss/issues/1028)

## [0.11.26](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.25...@ttoss/layouts@0.11.26) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.11.25](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.24...@ttoss/layouts@0.11.25) (2026-06-05)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.24](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.23...@ttoss/layouts@0.11.24) (2026-06-05)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.23](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.22...@ttoss/layouts@0.11.23) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.11.22](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.21...@ttoss/layouts@0.11.22) (2026-06-04)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.21](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.20...@ttoss/layouts@0.11.21) (2026-06-03)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.20](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.19...@ttoss/layouts@0.11.20) (2026-06-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.19](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.18...@ttoss/layouts@0.11.19) (2026-05-13)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.18](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.17...@ttoss/layouts@0.11.18) (2026-05-13)

**Note:** Version bump only for package @ttoss/layouts

## 0.11.17 (2026-05-11)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.16](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.15...@ttoss/layouts@0.11.16) (2026-04-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.15](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.14...@ttoss/layouts@0.11.15) (2026-04-23)

**Note:** Version bump only for package @ttoss/layouts

## 0.11.14 (2026-04-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.13](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.8...@ttoss/layouts@0.11.13) (2026-04-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.12](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.8...@ttoss/layouts@0.11.12) (2026-04-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.11](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.8...@ttoss/layouts@0.11.11) (2026-04-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.10](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.8...@ttoss/layouts@0.11.10) (2026-04-04)

**Note:** Version bump only for package @ttoss/layouts

## [0.11.9](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.11.8...@ttoss/layouts@0.11.9) (2026-04-04)

**Note:** Version bump only for package @ttoss/layouts

## 0.11.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.11.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.11.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/layouts

## 0.11.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/layouts

## 0.11.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/layouts

## 0.11.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/layouts

## 0.11.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.11.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/layouts

# 0.11.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 0.10.2 (2026-03-19)

**Note:** Version bump only for package @ttoss/layouts

## [0.10.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.10.0...@ttoss/layouts@0.10.1) (2026-02-23)

**Note:** Version bump only for package @ttoss/layouts

# [0.10.0](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.9.5...@ttoss/layouts@0.10.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## [0.9.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.9.4...@ttoss/layouts@0.9.5) (2026-02-03)

**Note:** Version bump only for package @ttoss/layouts

## [0.9.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.9.3...@ttoss/layouts@0.9.4) (2026-01-21)

**Note:** Version bump only for package @ttoss/layouts

## [0.9.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.9.2...@ttoss/layouts@0.9.3) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [0.9.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.9.1...@ttoss/layouts@0.9.2) (2026-01-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.9.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.9.0...@ttoss/layouts@0.9.1) (2026-01-01)

**Note:** Version bump only for package @ttoss/layouts

# [0.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.8.1...@ttoss/layouts@0.9.0) (2025-12-30)

### Features

- implement theme-controlled padding for layout components ([#821](https://github.com/ttoss/ttoss/issues/821)) ([fad18ed](https://github.com/ttoss/ttoss/commit/fad18edd6f29e2dc3e17e4cb363e567899dbea18))

## [0.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.8.0...@ttoss/layouts@0.8.1) (2025-12-29)

**Note:** Version bump only for package @ttoss/layouts

# [0.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.7.5...@ttoss/layouts@0.8.0) (2025-12-29)

### Features

- create lockedOverlay component ([#815](https://github.com/ttoss/ttoss/issues/815)) ([958cd24](https://github.com/ttoss/ttoss/commit/958cd24c90e77ff34fa6a2b4fbace8f08be383ae))

## [0.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.7.4...@ttoss/layouts@0.7.5) (2025-12-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.7.3...@ttoss/layouts@0.7.4) (2025-12-22)

**Note:** Version bump only for package @ttoss/layouts

## [0.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.7.2...@ttoss/layouts@0.7.3) (2025-12-22)

**Note:** Version bump only for package @ttoss/layouts

## [0.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.7.1...@ttoss/layouts@0.7.2) (2025-12-18)

**Note:** Version bump only for package @ttoss/layouts

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.7.0...@ttoss/layouts@0.7.1) (2025-12-15)

**Note:** Version bump only for package @ttoss/layouts

# [0.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.6.1...@ttoss/layouts@0.7.0) (2025-12-10)

### Features

- fixed width layout ([#800](https://github.com/ttoss/ttoss/issues/800)) ([84ed3c6](https://github.com/ttoss/ttoss/commit/84ed3c63399cb2d163748cc29276acd9ee0617ec))

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.6.0...@ttoss/layouts@0.6.1) (2025-12-08)

**Note:** Version bump only for package @ttoss/layouts

# 0.6.0 (2025-12-08)

### Features

- enhance selected option styling ([#796](https://github.com/ttoss/ttoss/issues/796)) ([9a740bd](https://github.com/ttoss/ttoss/commit/9a740bd78376852ecd85a020dd7307ea3f7d121e))

## [0.5.36](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.35...@ttoss/layouts@0.5.36) (2025-12-04)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.35](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.34...@ttoss/layouts@0.5.35) (2025-12-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.34](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.33...@ttoss/layouts@0.5.34) (2025-12-01)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.33](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.32...@ttoss/layouts@0.5.33) (2025-11-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.32](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.31...@ttoss/layouts@0.5.32) (2025-11-27)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.31](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.30...@ttoss/layouts@0.5.31) (2025-11-26)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.30](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.29...@ttoss/layouts@0.5.30) (2025-11-26)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.29](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.28...@ttoss/layouts@0.5.29) (2025-11-24)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.28](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.27...@ttoss/layouts@0.5.28) (2025-11-24)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.27](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.26...@ttoss/layouts@0.5.27) (2025-11-24)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.26](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.25...@ttoss/layouts@0.5.26) (2025-11-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.25](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.24...@ttoss/layouts@0.5.25) (2025-11-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.24](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.23...@ttoss/layouts@0.5.24) (2025-11-22)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.23](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.22...@ttoss/layouts@0.5.23) (2025-11-21)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.22](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.21...@ttoss/layouts@0.5.22) (2025-11-19)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.21](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.20...@ttoss/layouts@0.5.21) (2025-11-17)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.20](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.19...@ttoss/layouts@0.5.20) (2025-11-14)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.19](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.18...@ttoss/layouts@0.5.19) (2025-11-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.18](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.17...@ttoss/layouts@0.5.18) (2025-11-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.17](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.16...@ttoss/layouts@0.5.17) (2025-11-11)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.16](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.15...@ttoss/layouts@0.5.16) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.5.15](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.14...@ttoss/layouts@0.5.15) (2025-10-16)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.14](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.13...@ttoss/layouts@0.5.14) (2025-10-14)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.13](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.12...@ttoss/layouts@0.5.13) (2025-10-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.12](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.11...@ttoss/layouts@0.5.12) (2025-10-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.11](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.10...@ttoss/layouts@0.5.11) (2025-10-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.10](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.9...@ttoss/layouts@0.5.10) (2025-10-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.9](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.8...@ttoss/layouts@0.5.9) (2025-10-11)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.8](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.7...@ttoss/layouts@0.5.8) (2025-10-10)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.7](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.6...@ttoss/layouts@0.5.7) (2025-10-09)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.6](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.5...@ttoss/layouts@0.5.6) (2025-10-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.4...@ttoss/layouts@0.5.5) (2025-10-06)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.3...@ttoss/layouts@0.5.4) (2025-10-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.2...@ttoss/layouts@0.5.3) (2025-10-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.5.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.1...@ttoss/layouts@0.5.2) (2025-10-01)

### Bug Fixes

- add main header,main body and main foot in collapse layout ([#731](https://github.com/ttoss/ttoss/issues/731)) ([6865756](https://github.com/ttoss/ttoss/commit/68657564eae36c7d38d8faa1206d03c342466d94))

## [0.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.5.0...@ttoss/layouts@0.5.1) (2025-09-24)

**Note:** Version bump only for package @ttoss/layouts

# [0.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.37...@ttoss/layouts@0.5.0) (2025-09-18)

### Features

- layouts main ([#729](https://github.com/ttoss/ttoss/issues/729)) ([35b143a](https://github.com/ttoss/ttoss/commit/35b143a9fa127ba8157b8a0715089a912a73a6b7))

## [0.4.37](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.36...@ttoss/layouts@0.4.37) (2025-08-05)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.36](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.35...@ttoss/layouts@0.4.36) (2025-08-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.35](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.34...@ttoss/layouts@0.4.35) (2025-07-04)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.34](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.33...@ttoss/layouts@0.4.34) (2025-06-30)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.33](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.32...@ttoss/layouts@0.4.33) (2025-06-20)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.32](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.31...@ttoss/layouts@0.4.32) (2025-06-13)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.31](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.30...@ttoss/layouts@0.4.31) (2025-06-11)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.30](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.29...@ttoss/layouts@0.4.30) (2025-06-10)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.29](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.28...@ttoss/layouts@0.4.29) (2025-06-06)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.28](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.27...@ttoss/layouts@0.4.28) (2025-06-06)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.27](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.26...@ttoss/layouts@0.4.27) (2025-06-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.26](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.25...@ttoss/layouts@0.4.26) (2025-04-30)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.25](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.24...@ttoss/layouts@0.4.25) (2025-04-29)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.24](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.23...@ttoss/layouts@0.4.24) (2025-04-29)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.23](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.22...@ttoss/layouts@0.4.23) (2025-04-29)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.22](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.21...@ttoss/layouts@0.4.22) (2025-03-26)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.21](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.20...@ttoss/layouts@0.4.21) (2025-03-05)

### Bug Fixes

- parse sidebar open when isDesktop is true ([#680](https://github.com/ttoss/ttoss/issues/680)) ([e85ca8d](https://github.com/ttoss/ttoss/commit/e85ca8de6db359aa2079e544dc2b0f3432f5113e))

## [0.4.20](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.19...@ttoss/layouts@0.4.20) (2025-03-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.19](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.18...@ttoss/layouts@0.4.19) (2025-02-27)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.18](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.17...@ttoss/layouts@0.4.18) (2025-02-27)

### Bug Fixes

- responsive header ([#675](https://github.com/ttoss/ttoss/issues/675)) ([debb74e](https://github.com/ttoss/ttoss/commit/debb74ee3feb61c7e67d74320b98cc73e19e15df))

## [0.4.17](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.16...@ttoss/layouts@0.4.17) (2025-02-26)

### Bug Fixes

- add zindex in sidebar mobile and remove unecessary margin right … ([#674](https://github.com/ttoss/ttoss/issues/674)) ([db595b9](https://github.com/ttoss/ttoss/commit/db595b9997e2110616e7f24422bf67cb567c6c39))

## [0.4.16](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.15...@ttoss/layouts@0.4.16) (2025-02-26)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.15](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.14...@ttoss/layouts@0.4.15) (2025-02-26)

### Bug Fixes

- drawer and implement side bar in mobile mode ([#672](https://github.com/ttoss/ttoss/issues/672)) ([ebb963a](https://github.com/ttoss/ttoss/commit/ebb963a20b749743bdb06bf14586f1b016cd78a9))

## [0.4.14](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.13...@ttoss/layouts@0.4.14) (2025-02-11)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.13](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.12...@ttoss/layouts@0.4.13) (2025-02-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.12](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.11...@ttoss/layouts@0.4.12) (2025-02-03)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.11](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.10...@ttoss/layouts@0.4.11) (2025-02-03)

### Bug Fixes

- spacing tokens from auth card, collapse layout and tooltip message ([#661](https://github.com/ttoss/ttoss/issues/661)) ([2e9d57a](https://github.com/ttoss/ttoss/commit/2e9d57a418d58daec4601a0c9e584e114bcbca04))

## [0.4.10](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.9...@ttoss/layouts@0.4.10) (2025-01-31)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.9](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.8...@ttoss/layouts@0.4.9) (2025-01-27)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.8](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.7...@ttoss/layouts@0.4.8) (2025-01-24)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.7](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.6...@ttoss/layouts@0.4.7) (2025-01-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.6](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.5...@ttoss/layouts@0.4.6) (2025-01-19)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.4...@ttoss/layouts@0.4.5) (2025-01-18)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.3...@ttoss/layouts@0.4.4) (2025-01-13)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.2...@ttoss/layouts@0.4.3) (2025-01-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.1...@ttoss/layouts@0.4.2) (2025-01-10)

### Bug Fixes

- header width from sidebar collapse layout ([#645](https://github.com/ttoss/ttoss/issues/645)) ([da917de](https://github.com/ttoss/ttoss/commit/da917debfb9f7b512298bccac4cee17d0c07fd7b))

## [0.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.4.0...@ttoss/layouts@0.4.1) (2025-01-09)

**Note:** Version bump only for package @ttoss/layouts

# [0.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.18...@ttoss/layouts@0.4.0) (2025-01-09)

### Features

- add collapse sidebar layout ([#642](https://github.com/ttoss/ttoss/issues/642)) ([8f5fd3e](https://github.com/ttoss/ttoss/commit/8f5fd3ec3def570b56f3c1b2b491ad229ba7649a))

## [0.3.18](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.17...@ttoss/layouts@0.3.18) (2025-01-08)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.17](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.16...@ttoss/layouts@0.3.17) (2025-01-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.16](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.15...@ttoss/layouts@0.3.16) (2025-01-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.15](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.14...@ttoss/layouts@0.3.15) (2025-01-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.14](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.13...@ttoss/layouts@0.3.14) (2024-12-31)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.13](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.12...@ttoss/layouts@0.3.13) (2024-12-31)

**Note:** Version bump only for package @ttoss/layouts

## 0.3.12 (2024-12-27)

### Bug Fixes

- add postgresdb to postgresdb-cli dep ([eb574dc](https://github.com/ttoss/ttoss/commit/eb574dcb29fb37c71a9fa378da413f95c68b656a))

## [0.3.11](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.10...@ttoss/layouts@0.3.11) (2024-12-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.10](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.9...@ttoss/layouts@0.3.10) (2024-11-26)

**Note:** Version bump only for package @ttoss/layouts

## 0.3.9 (2024-11-22)

### Bug Fixes

- docs ([37143b2](https://github.com/ttoss/ttoss/commit/37143b2dfb515479c825e8eb42542cb306beab10))

## [0.3.8](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.7...@ttoss/layouts@0.3.8) (2024-10-03)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.7](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.6...@ttoss/layouts@0.3.7) (2024-09-27)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.6](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.5...@ttoss/layouts@0.3.6) (2024-09-26)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.4...@ttoss/layouts@0.3.5) (2024-09-17)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.3...@ttoss/layouts@0.3.4) (2024-09-17)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.2...@ttoss/layouts@0.3.3) (2024-09-17)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.1...@ttoss/layouts@0.3.2) (2024-09-11)

**Note:** Version bump only for package @ttoss/layouts

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.3.0...@ttoss/layouts@0.3.1) (2024-09-11)

**Note:** Version bump only for package @ttoss/layouts

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.17...@ttoss/layouts@0.3.0) (2024-08-29)

### chore

- packages esm only ([#580](https://github.com/ttoss/ttoss/issues/580)) ([6fb3f9b](https://github.com/ttoss/ttoss/commit/6fb3f9b859ceb1c2b89dd5a97465ac7d7dd4f3a2))

### BREAKING CHANGES

- react packages is esm only now

## [0.2.17](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.16...@ttoss/layouts@0.2.17) (2024-08-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.16](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.15...@ttoss/layouts@0.2.16) (2024-08-20)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.15](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.14...@ttoss/layouts@0.2.15) (2024-08-20)

**Note:** Version bump only for package @ttoss/layouts

## 0.2.14 (2024-08-15)

### Bug Fixes

- change package name ([223ac3c](https://github.com/ttoss/ttoss/commit/223ac3cebe0c047e9a91e464de2151fc06187eee))

## [0.2.13](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.12...@ttoss/layouts@0.2.13) (2024-06-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.12](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.11...@ttoss/layouts@0.2.12) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))
- remove workspace protocol from peerdeps ([31314d7](https://github.com/ttoss/ttoss/commit/31314d7a0c300751993f8558f21e37c8152f0483))

## [0.2.11](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.10...@ttoss/layouts@0.2.11) (2024-05-31)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.10](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.9...@ttoss/layouts@0.2.10) (2024-05-18)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.9](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.8...@ttoss/layouts@0.2.9) (2024-05-04)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.8](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.7...@ttoss/layouts@0.2.8) (2024-04-27)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.7](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.6...@ttoss/layouts@0.2.7) (2024-04-17)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.6](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.5...@ttoss/layouts@0.2.6) (2024-04-17)

**Note:** Version bump only for package @ttoss/layouts

## 0.2.5 (2024-04-11)

### Bug Fixes

- return correct user email ([#523](https://github.com/ttoss/ttoss/issues/523)) ([0db4935](https://github.com/ttoss/ttoss/commit/0db493553f8b9c748b7edf4cd47bdbeeb5f53ee0))

## [0.2.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.3...@ttoss/layouts@0.2.4) (2024-03-07)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.2...@ttoss/layouts@0.2.3) (2024-02-29)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.1...@ttoss/layouts@0.2.2) (2024-02-24)

**Note:** Version bump only for package @ttoss/layouts

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.2.0...@ttoss/layouts@0.2.1) (2024-02-22)

**Note:** Version bump only for package @ttoss/layouts

# 0.2.0 (2024-01-30)

### Features

- principal tag mapping ([#468](https://github.com/ttoss/ttoss/issues/468)) ([cb9a135](https://github.com/ttoss/ttoss/commit/cb9a1355a179e65939aa8b215dfa0d624268b2b0))

## [0.1.27](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.26...@ttoss/layouts@0.1.27) (2023-12-12)

### Bug Fixes

- upload template when size is big ([#453](https://github.com/ttoss/ttoss/issues/453)) ([59371b7](https://github.com/ttoss/ttoss/commit/59371b7eb9befa006ffe316541f60dfc534dcbd4))

## [0.1.26](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.25...@ttoss/layouts@0.1.26) (2023-12-05)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.25](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.24...@ttoss/layouts@0.1.25) (2023-12-01)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.24](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.23...@ttoss/layouts@0.1.24) (2023-11-28)

### Bug Fixes

- remove exports and change to module ([#435](https://github.com/ttoss/ttoss/issues/435)) ([4e6ea74](https://github.com/ttoss/ttoss/commit/4e6ea74fbf646df3f677221ebad78becca2c26d4))

## [0.1.23](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.22...@ttoss/layouts@0.1.23) (2023-11-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.22](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.21...@ttoss/layouts@0.1.22) (2023-11-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.21](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.20...@ttoss/layouts@0.1.21) (2023-11-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.20](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.19...@ttoss/layouts@0.1.20) (2023-11-22)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.19](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.18...@ttoss/layouts@0.1.19) (2023-10-19)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.18](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.17...@ttoss/layouts@0.1.18) (2023-10-10)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.17](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.16...@ttoss/layouts@0.1.17) (2023-09-13)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.16](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.15...@ttoss/layouts@0.1.16) (2023-08-28)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.15](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.14...@ttoss/layouts@0.1.15) (2023-08-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.14](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.13...@ttoss/layouts@0.1.14) (2023-08-22)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.13](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.12...@ttoss/layouts@0.1.13) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

## [0.1.12](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.11...@ttoss/layouts@0.1.12) (2023-08-15)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.11](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.10...@ttoss/layouts@0.1.11) (2023-08-15)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.10](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.9...@ttoss/layouts@0.1.10) (2023-07-17)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.9](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.8...@ttoss/layouts@0.1.9) (2023-07-13)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.8](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.7...@ttoss/layouts@0.1.8) (2023-07-05)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.7](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.6...@ttoss/layouts@0.1.7) (2023-06-19)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.5...@ttoss/layouts@0.1.6) (2023-06-19)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.4...@ttoss/layouts@0.1.5) (2023-06-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.3...@ttoss/layouts@0.1.4) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [0.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.2...@ttoss/layouts@0.1.3) (2023-06-12)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.1...@ttoss/layouts@0.1.2) (2023-06-06)

**Note:** Version bump only for package @ttoss/layouts

## [0.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.1.0...@ttoss/layouts@0.1.1) (2023-06-06)

### Bug Fixes

- remove stacked layout from layout ([#379](https://github.com/ttoss/ttoss/issues/379)) ([b3ab61c](https://github.com/ttoss/ttoss/commit/b3ab61cf9a61578a495869b04820c0602f2a1952))

# [0.1.0](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.10...@ttoss/layouts@0.1.0) (2023-06-05)

### Features

- improve layouts module ([#377](https://github.com/ttoss/ttoss/issues/377)) ([f1d1578](https://github.com/ttoss/ttoss/commit/f1d15781930a8ec7d86e8f8c92f42335157ce7e2))

## [0.0.10](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.9...@ttoss/layouts@0.0.10) (2023-06-02)

**Note:** Version bump only for package @ttoss/layouts

## [0.0.9](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.8...@ttoss/layouts@0.0.9) (2023-05-30)

**Note:** Version bump only for package @ttoss/layouts

## [0.0.8](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.7...@ttoss/layouts@0.0.8) (2023-05-26)

**Note:** Version bump only for package @ttoss/layouts

## [0.0.7](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.6...@ttoss/layouts@0.0.7) (2023-05-24)

**Note:** Version bump only for package @ttoss/layouts

## [0.0.6](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.5...@ttoss/layouts@0.0.6) (2023-05-23)

### Bug Fixes

- add dotenv to deploy app ([#363](https://github.com/ttoss/ttoss/issues/363)) ([351e985](https://github.com/ttoss/ttoss/commit/351e9853b6efce90f8bbf012098bfa5c8fd071a8))

## [0.0.5](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.4...@ttoss/layouts@0.0.5) (2023-05-23)

**Note:** Version bump only for package @ttoss/layouts

## [0.0.4](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.3...@ttoss/layouts@0.0.4) (2023-05-16)

**Note:** Version bump only for package @ttoss/layouts

## [0.0.3](https://github.com/ttoss/ttoss/compare/@ttoss/layouts@0.0.2...@ttoss/layouts@0.0.3) (2023-05-16)

**Note:** Version bump only for package @ttoss/layouts

## 0.0.2 (2023-05-14)

**Note:** Version bump only for package @ttoss/layouts
