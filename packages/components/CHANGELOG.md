# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.4 (2026-12-04)

**Note:** Version bump only for package @ttoss/components

## 5.0.3 (2026-11-16)

**Note:** Version bump only for package @ttoss/components

## 5.0.2 (2026-11-03)

### Bug Fixes

- **components:** keep EnhancedTitle frontTitle on one line ([#1403](https://github.com/ttoss/ttoss/issues/1403)) ([0d8e45b](https://github.com/ttoss/ttoss/commit/0d8e45b77cfc99de89b8176c2337fe5428741a9a)), closes [oneclickads/monorepo#5373](https://github.com/oneclickads/monorepo/issues/5373)

## [5.0.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcomponents%405.0.0...%40ttoss%2Fcomponents%405.0.1) (2026-10-21)

**Note:** Version bump only for package @ttoss/components

# 5.0.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))
- **components,react-billing:** spotlight card and plan card title fit a phone ([#1302](https://github.com/ttoss/ttoss/issues/1302)) ([8733e60](https://github.com/ttoss/ttoss/commit/8733e601e13a82894470e7e287daeb5f6cc978a3))
- **components:** SpotlightCard title wraps on a phone instead of being cut ([#1312](https://github.com/ttoss/ttoss/issues/1312)) ([99364d8](https://github.com/ttoss/ttoss/commit/99364d80f5b1ee34aab030fe10b62bcbe5dd41ac))
- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))
- Tabs onSelect leak, AuthProvider onError, TagVariant export ([#1305](https://github.com/ttoss/ttoss/issues/1305)) ([529d1c9](https://github.com/ttoss/ttoss/commit/529d1c9ad1a92318974c984c1c010ac749e89496))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- explicit ids in *.persisted.messages files, and pt-BR for components, forms, react-auth-core ([#1267](https://github.com/ttoss/ttoss/issues/1267)) ([6333695](https://github.com/ttoss/ttoss/commit/63336959e3e06e8e0ba9d244291bc897440c74e3)), closes [#1266](https://github.com/ttoss/ttoss/issues/1266)
- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)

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

## [4.0.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcomponents%404.0.3...%40ttoss%2Fcomponents%404.0.4) (2026-10-21)

**Note:** Version bump only for package @ttoss/components

## [4.0.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcomponents%404.0.2...%40ttoss%2Fcomponents%404.0.3) (2026-10-20)

**Note:** Version bump only for package @ttoss/components

## [4.0.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcomponents%404.0.1...%40ttoss%2Fcomponents%404.0.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/components

## [4.0.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcomponents%404.0.0...%40ttoss%2Fcomponents%404.0.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/components

# [4.0.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcomponents%403.0.0...%40ttoss%2Fcomponents%404.0.0) (2026-10-14)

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

# [3.0.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fcomponents%402.23.8...%40ttoss%2Fcomponents%403.0.0) (2026-10-14)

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

## [2.23.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.23.7...@ttoss/components@2.23.8) (2026-10-14)

**Note:** Version bump only for package @ttoss/components

## [2.23.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.23.6...@ttoss/components@2.23.7) (2026-10-11)

### Bug Fixes

- **components,react-billing,react-wizard:** translate hardcoded UI labels ([#1319](https://github.com/ttoss/ttoss/issues/1319)) ([1e1e87d](https://github.com/ttoss/ttoss/commit/1e1e87dd69ac54502c520be595f9545e0fd28df4))

## [2.23.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.23.5...@ttoss/components@2.23.6) (2026-10-07)

**Note:** Version bump only for package @ttoss/components

## [2.23.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.23.4...@ttoss/components@2.23.5) (2026-10-07)

### Bug Fixes

- **components:** SpotlightCard title wraps on a phone instead of being cut ([#1312](https://github.com/ttoss/ttoss/issues/1312)) ([99364d8](https://github.com/ttoss/ttoss/commit/99364d80f5b1ee34aab030fe10b62bcbe5dd41ac))

## [2.23.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.23.3...@ttoss/components@2.23.4) (2026-10-07)

**Note:** Version bump only for package @ttoss/components

## [2.23.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.23.2...@ttoss/components@2.23.3) (2026-10-06)

### Bug Fixes

- Tabs onSelect leak, AuthProvider onError, TagVariant export ([#1305](https://github.com/ttoss/ttoss/issues/1305)) ([529d1c9](https://github.com/ttoss/ttoss/commit/529d1c9ad1a92318974c984c1c010ac749e89496))

## [2.23.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.23.1...@ttoss/components@2.23.2) (2026-10-05)

### Bug Fixes

- **components,react-billing:** spotlight card and plan card title fit a phone ([#1302](https://github.com/ttoss/ttoss/issues/1302)) ([8733e60](https://github.com/ttoss/ttoss/commit/8733e601e13a82894470e7e287daeb5f6cc978a3))

## [2.23.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.23.0...@ttoss/components@2.23.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/components

# 2.23.0 (2026-09-30)

### Bug Fixes

- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- explicit ids in \*.persisted.messages files, and pt-BR for components, forms, react-auth-core ([#1267](https://github.com/ttoss/ttoss/issues/1267)) ([6333695](https://github.com/ttoss/ttoss/commit/63336959e3e06e8e0ba9d244291bc897440c74e3))
- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)

## [2.22.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.22.1...@ttoss/components@2.22.2) (2026-09-29)

**Note:** Version bump only for package @ttoss/components

## [2.22.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.22.0...@ttoss/components@2.22.1) (2026-09-29)

**Note:** Version bump only for package @ttoss/components

# [2.22.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.21.2...@ttoss/components@2.22.0) (2026-09-28)

### Features

- **components:** make the date picker follow the I18nProvider locale ([#1275](https://github.com/ttoss/ttoss/issues/1275)) ([d877468](https://github.com/ttoss/ttoss/commit/d8774686b39aa7b1f45df282fbc65ced4a9c6197)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262)

## [2.21.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.21.1...@ttoss/components@2.21.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/components

## [2.21.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.21.0...@ttoss/components@2.21.1) (2026-09-28)

### Bug Fixes

- **components:** write the NotificationsMenu and InstallPwa sources in English ([#1268](https://github.com/ttoss/ttoss/issues/1268)) ([7bf67c6](https://github.com/ttoss/ttoss/commit/7bf67c6b2462ffcc295126e97065150cf0bd4059))

# [2.21.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.20.2...@ttoss/components@2.21.0) (2026-09-28)

### Features

- explicit ids in \*.persisted.messages files, and pt-BR for components, forms, react-auth-core ([#1267](https://github.com/ttoss/ttoss/issues/1267)) ([6333695](https://github.com/ttoss/ttoss/commit/63336959e3e06e8e0ba9d244291bc897440c74e3))

## [2.20.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.20.1...@ttoss/components@2.20.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/components

## [2.20.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.20.0...@ttoss/components@2.20.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/components

# 2.20.0 (2026-09-28)

### Features

- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)
- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## 2.19.1 (2026-09-04)

**Note:** Version bump only for package @ttoss/components

# 2.19.0 (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

# [2.18.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.17.0...@ttoss/components@2.18.0) (2026-06-28)

### Features

- gated MCP tool registrar, consent enrichment, logoUri prop, token primitives ([#1108](https://github.com/ttoss/ttoss/issues/1108)) ([710fdf8](https://github.com/ttoss/ttoss/commit/710fdf86effd3b2a4c6b22bb07187d3cbaf74bd9))

# [2.17.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.16.1...@ttoss/components@2.17.0) (2026-06-22)

### Features

- **components:** add clientLogoUrl prop to OAuthConsent ([#1097](https://github.com/ttoss/ttoss/issues/1097)) ([5291de7](https://github.com/ttoss/ttoss/commit/5291de715cf53476f6c3d4d3c409e8241659be76))

## [2.16.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.16.0...@ttoss/components@2.16.1) (2026-06-22)

### Bug Fixes

- **components:** make entire OAuthConsent scope row toggle the checkbox ([#1096](https://github.com/ttoss/ttoss/issues/1096)) ([5a7a82f](https://github.com/ttoss/ttoss/commit/5a7a82f9d1817d10f803419fb3a95575fedcdbf1))

# [2.16.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.15.0...@ttoss/components@2.16.0) (2026-06-19)

### Features

- **components:** add OAuthConsent component with hierarchical scope support ([#1093](https://github.com/ttoss/ttoss/issues/1093)) ([da9b0e4](https://github.com/ttoss/ttoss/commit/da9b0e4b9bf839123cb6560402fda4f150fb8f08))

# [2.15.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.31...@ttoss/components@2.15.0) (2026-06-19)

### Features

- **react-notifications:** add actions support and render as buttons ([#1080](https://github.com/ttoss/ttoss/issues/1080)) ([0c8c32a](https://github.com/ttoss/ttoss/commit/0c8c32a2c6e35f740955580b72b4d0131c5ad983)), closes [#1079](https://github.com/ttoss/ttoss/issues/1079)

## 2.14.31 (2026-06-15)

### Bug Fixes

- **components:** remove redundant nav element from Menu ([#1076](https://github.com/ttoss/ttoss/issues/1076)) ([52f11c8](https://github.com/ttoss/ttoss/commit/52f11c8468eb6ada306a8930271ac299a43ca9ff))
- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [2.14.30](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.29...@ttoss/components@2.14.30) (2026-06-12)

### Bug Fixes

- **components:** hide Menu panel during first-frame position calculation ([#1054](https://github.com/ttoss/ttoss/issues/1054)) ([5e8d7a9](https://github.com/ttoss/ttoss/commit/5e8d7a91fd4652499455bb538581bb3ce79ea3c4)), closes [#1053](https://github.com/ttoss/ttoss/issues/1053)

## [2.14.29](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.28...@ttoss/components@2.14.29) (2026-06-10)

**Note:** Version bump only for package @ttoss/components

## [2.14.28](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.27...@ttoss/components@2.14.28) (2026-06-09)

**Note:** Version bump only for package @ttoss/components

## [2.14.27](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.26...@ttoss/components@2.14.27) (2026-06-09)

### Bug Fixes

- add rolldown/vite 8 export conditions and move @ttoss/components to peerDep ([c85efe3](https://github.com/ttoss/ttoss/commit/c85efe3b91f4af2405515bd6fa20227579869583))

## [2.14.26](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.25...@ttoss/components@2.14.26) (2026-06-09)

### Bug Fixes

- **@ttoss/react-notifications:** move @ttoss/components to dependencies ([#1029](https://github.com/ttoss/ttoss/issues/1029)) ([51c5d30](https://github.com/ttoss/ttoss/commit/51c5d30602c44d3620fab2072969c7b12d6243d0)), closes [#1028](https://github.com/ttoss/ttoss/issues/1028)

## [2.14.25](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.24...@ttoss/components@2.14.25) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [2.14.24](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.23...@ttoss/components@2.14.24) (2026-06-05)

**Note:** Version bump only for package @ttoss/components

## [2.14.23](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.22...@ttoss/components@2.14.23) (2026-06-05)

**Note:** Version bump only for package @ttoss/components

## [2.14.22](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.21...@ttoss/components@2.14.22) (2026-06-05)

### Bug Fixes

- tests ([6334efa](https://github.com/ttoss/ttoss/commit/6334efa97d6991e10cd852f1a72526a954760063))
- tests ([916117b](https://github.com/ttoss/ttoss/commit/916117b7939f0557c5c1dbbfa78346f3763e8e21))
- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [2.14.21](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.20...@ttoss/components@2.14.21) (2026-06-03)

**Note:** Version bump only for package @ttoss/components

## [2.14.20](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.19...@ttoss/components@2.14.20) (2026-06-02)

**Note:** Version bump only for package @ttoss/components

## [2.14.19](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.18...@ttoss/components@2.14.19) (2026-05-13)

**Note:** Version bump only for package @ttoss/components

## [2.14.18](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.17...@ttoss/components@2.14.18) (2026-05-13)

**Note:** Version bump only for package @ttoss/components

## 2.14.17 (2026-05-11)

**Note:** Version bump only for package @ttoss/components

## [2.14.16](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.15...@ttoss/components@2.14.16) (2026-04-23)

**Note:** Version bump only for package @ttoss/components

## [2.14.15](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.14...@ttoss/components@2.14.15) (2026-04-23)

**Note:** Version bump only for package @ttoss/components

## 2.14.14 (2026-04-23)

**Note:** Version bump only for package @ttoss/components

## [2.14.13](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.8...@ttoss/components@2.14.13) (2026-04-07)

**Note:** Version bump only for package @ttoss/components

## [2.14.12](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.8...@ttoss/components@2.14.12) (2026-04-07)

**Note:** Version bump only for package @ttoss/components

## [2.14.11](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.8...@ttoss/components@2.14.11) (2026-04-07)

**Note:** Version bump only for package @ttoss/components

## [2.14.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.8...@ttoss/components@2.14.10) (2026-04-04)

**Note:** Version bump only for package @ttoss/components

## [2.14.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.14.8...@ttoss/components@2.14.9) (2026-04-04)

**Note:** Version bump only for package @ttoss/components

## 2.14.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 2.14.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 2.14.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/components

## 2.14.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/components

## 2.14.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/components

## 2.14.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/components

## 2.14.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 2.14.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/components

# 2.14.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 2.13.2 (2026-03-19)

**Note:** Version bump only for package @ttoss/components

## [2.13.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.13.0...@ttoss/components@2.13.1) (2026-02-23)

**Note:** Version bump only for package @ttoss/components

# [2.13.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.12.7...@ttoss/components@2.13.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## [2.12.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.12.6...@ttoss/components@2.12.7) (2026-02-03)

**Note:** Version bump only for package @ttoss/components

## [2.12.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.12.5...@ttoss/components@2.12.6) (2026-01-21)

**Note:** Version bump only for package @ttoss/components

## [2.12.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.12.4...@ttoss/components@2.12.5) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [2.12.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.12.3...@ttoss/components@2.12.4) (2026-01-07)

**Note:** Version bump only for package @ttoss/components

## [2.12.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.12.2...@ttoss/components@2.12.3) (2026-01-01)

**Note:** Version bump only for package @ttoss/components

## [2.12.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.12.1...@ttoss/components@2.12.2) (2025-12-30)

**Note:** Version bump only for package @ttoss/components

## [2.12.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.12.0...@ttoss/components@2.12.1) (2025-12-29)

**Note:** Version bump only for package @ttoss/components

# [2.12.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.11.7...@ttoss/components@2.12.0) (2025-12-29)

### Features

- create lockedOverlay component ([#815](https://github.com/ttoss/ttoss/issues/815)) ([958cd24](https://github.com/ttoss/ttoss/commit/958cd24c90e77ff34fa6a2b4fbace8f08be383ae))

## [2.11.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.11.6...@ttoss/components@2.11.7) (2025-12-23)

### Bug Fixes

- export new components from ttoss/components ([#814](https://github.com/ttoss/ttoss/issues/814)) ([5126313](https://github.com/ttoss/ttoss/commit/512631344f106cc6140a1a88df1f4168b644cc18))

## [2.11.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.11.5...@ttoss/components@2.11.6) (2025-12-22)

**Note:** Version bump only for package @ttoss/components

## [2.11.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.11.4...@ttoss/components@2.11.5) (2025-12-22)

**Note:** Version bump only for package @ttoss/components

## [2.11.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.11.3...@ttoss/components@2.11.4) (2025-12-18)

**Note:** Version bump only for package @ttoss/components

## [2.11.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.11.2...@ttoss/components@2.11.3) (2025-12-15)

**Note:** Version bump only for package @ttoss/components

## [2.11.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.11.1...@ttoss/components@2.11.2) (2025-12-10)

**Note:** Version bump only for package @ttoss/components

## [2.11.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.11.0...@ttoss/components@2.11.1) (2025-12-08)

**Note:** Version bump only for package @ttoss/components

# 2.11.0 (2025-12-08)

### Features

- enhance selected option styling ([#796](https://github.com/ttoss/ttoss/issues/796)) ([9a740bd](https://github.com/ttoss/ttoss/commit/9a740bd78376852ecd85a020dd7307ea3f7d121e))

## [2.10.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.10.1...@ttoss/components@2.10.2) (2025-12-04)

**Note:** Version bump only for package @ttoss/components

## [2.10.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.10.0...@ttoss/components@2.10.1) (2025-12-02)

**Note:** Version bump only for package @ttoss/components

# [2.10.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.9.0...@ttoss/components@2.10.0) (2025-12-01)

### Features

- adapt component to use badge instead of subtitle ([#788](https://github.com/ttoss/ttoss/issues/788)) ([0c3c7d8](https://github.com/ttoss/ttoss/commit/0c3c7d850f2b9fd817afa7b0e0ed4c5e7fa6a9c5))

# [2.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.8.0...@ttoss/components@2.9.0) (2025-11-28)

### Features

- **SpotlightCard:** update variant options and enhance tests for primary variant ([#784](https://github.com/ttoss/ttoss/issues/784)) ([3632fb2](https://github.com/ttoss/ttoss/commit/3632fb21fa2176ba3e4d02c63606ffab2e52a762))

# [2.8.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.11...@ttoss/components@2.8.0) (2025-11-27)

### Features

- add SpotlightCard component with responsive design and animations ([#776](https://github.com/ttoss/ttoss/issues/776)) ([47d02fd](https://github.com/ttoss/ttoss/commit/47d02fd22f97ab51d6e70f3a24356da047fe45c0))

## [2.7.11](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.10...@ttoss/components@2.7.11) (2025-11-26)

**Note:** Version bump only for package @ttoss/components

## [2.7.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.9...@ttoss/components@2.7.10) (2025-11-26)

**Note:** Version bump only for package @ttoss/components

## [2.7.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.8...@ttoss/components@2.7.9) (2025-11-24)

**Note:** Version bump only for package @ttoss/components

## [2.7.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.7...@ttoss/components@2.7.8) (2025-11-24)

**Note:** Version bump only for package @ttoss/components

## [2.7.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.6...@ttoss/components@2.7.7) (2025-11-24)

**Note:** Version bump only for package @ttoss/components

## [2.7.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.5...@ttoss/components@2.7.6) (2025-11-23)

**Note:** Version bump only for package @ttoss/components

## [2.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.4...@ttoss/components@2.7.5) (2025-11-23)

**Note:** Version bump only for package @ttoss/components

## [2.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.3...@ttoss/components@2.7.4) (2025-11-22)

**Note:** Version bump only for package @ttoss/components

## [2.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.2...@ttoss/components@2.7.3) (2025-11-21)

**Note:** Version bump only for package @ttoss/components

## [2.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.1...@ttoss/components@2.7.2) (2025-11-19)

**Note:** Version bump only for package @ttoss/components

## [2.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.7.0...@ttoss/components@2.7.1) (2025-11-17)

**Note:** Version bump only for package @ttoss/components

# [2.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.6.2...@ttoss/components@2.7.0) (2025-11-14)

### Features

- remove left padding from Tabs component ([#751](https://github.com/ttoss/ttoss/issues/751)) ([7112617](https://github.com/ttoss/ttoss/commit/711261791c199fa672e836098a852e2a29578996))

## [2.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.6.1...@ttoss/components@2.6.2) (2025-11-12)

### Bug Fixes

- nav list styles ([a21f0ed](https://github.com/ttoss/ttoss/commit/a21f0ed978840496b0b87fea2674111d545712c6))

## [2.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.6.0...@ttoss/components@2.6.1) (2025-11-12)

### Bug Fixes

- navlist ([#750](https://github.com/ttoss/ttoss/issues/750)) ([3e451d9](https://github.com/ttoss/ttoss/commit/3e451d979098da1f88e270ace7b06032daf2978c))

# [2.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.5.1...@ttoss/components@2.6.0) (2025-11-11)

### Features

- add NavList ([#749](https://github.com/ttoss/ttoss/issues/749)) ([5921c80](https://github.com/ttoss/ttoss/commit/5921c80253b96535632be128116625d46c641033))

## [2.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.5.0...@ttoss/components@2.5.1) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

# [2.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.4.5...@ttoss/components@2.5.0) (2025-10-16)

### Features

- menu with dropdown itens ([#743](https://github.com/ttoss/ttoss/issues/743)) ([0294540](https://github.com/ttoss/ttoss/commit/02945403630e6c7eee24a342ce63c458f1645c86))

## [2.4.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.4.4...@ttoss/components@2.4.5) (2025-10-14)

### Bug Fixes

- file uploader ([#742](https://github.com/ttoss/ttoss/issues/742)) ([28b5d4f](https://github.com/ttoss/ttoss/commit/28b5d4f87e3233a7efa523eb9c9ee01dbb7727e2))

## [2.4.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.4.3...@ttoss/components@2.4.4) (2025-10-12)

**Note:** Version bump only for package @ttoss/components

## [2.4.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.4.2...@ttoss/components@2.4.3) (2025-10-12)

**Note:** Version bump only for package @ttoss/components

## [2.4.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.4.1...@ttoss/components@2.4.2) (2025-10-12)

**Note:** Version bump only for package @ttoss/components

## [2.4.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.4.0...@ttoss/components@2.4.1) (2025-10-12)

### Bug Fixes

- i18n ([#739](https://github.com/ttoss/ttoss/issues/739)) ([e54f571](https://github.com/ttoss/ttoss/commit/e54f57143ac7c2bc974737b91c76658a13f4ee72))

# [2.4.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.3.0...@ttoss/components@2.4.0) (2025-10-11)

### Features

- fileuploader ([#738](https://github.com/ttoss/ttoss/issues/738)) ([c5eaf6f](https://github.com/ttoss/ttoss/commit/c5eaf6f9d0b0cb5d67fdcef651f55cb63ae86b8d))

# [2.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.32...@ttoss/components@2.3.0) (2025-10-10)

### Features

- changing notifications card and menu for mobile ([#736](https://github.com/ttoss/ttoss/issues/736)) ([e2d5234](https://github.com/ttoss/ttoss/commit/e2d52347d004585a3e1dd486abff8ac31bb90b4e))

## [2.2.32](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.31...@ttoss/components@2.2.32) (2025-10-09)

### Bug Fixes

- zindex notifications menu ([#735](https://github.com/ttoss/ttoss/issues/735)) ([f3ca753](https://github.com/ttoss/ttoss/commit/f3ca7534ea71e970ab76bda47ff63e18f82cf8f7))

## [2.2.31](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.30...@ttoss/components@2.2.31) (2025-10-07)

### Bug Fixes

- remove alignItems that broke notifications and add OCA notification to stories ([#734](https://github.com/ttoss/ttoss/issues/734)) ([7dc408d](https://github.com/ttoss/ttoss/commit/7dc408d69d795cb02c62b955cd08e9bf9238e60f))

## [2.2.30](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.29...@ttoss/components@2.2.30) (2025-10-06)

**Note:** Version bump only for package @ttoss/components

## [2.2.29](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.28...@ttoss/components@2.2.29) (2025-10-02)

### Bug Fixes

- condition to center text with title ([#733](https://github.com/ttoss/ttoss/issues/733)) ([ddbc0f4](https://github.com/ttoss/ttoss/commit/ddbc0f4c42edb6f9c6fa84c3982e5c1c7f42f8e6))

## [2.2.28](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.27...@ttoss/components@2.2.28) (2025-10-02)

### Bug Fixes

- notification card ([#732](https://github.com/ttoss/ttoss/issues/732)) ([71c0ee5](https://github.com/ttoss/ttoss/commit/71c0ee50779a05f8ddcc39a3de1b2f062f51d44e))

## 2.2.27 (2025-09-24)

### Bug Fixes

- auth strapi ([#723](https://github.com/ttoss/ttoss/issues/723)) ([645b845](https://github.com/ttoss/ttoss/commit/645b8452612a970780f6a92fc9dc4a2a5cfe9e26))
- fixing card and add an clear all notifications ([#727](https://github.com/ttoss/ttoss/issues/727)) ([e4d82ee](https://github.com/ttoss/ttoss/commit/e4d82eeee408b510a383337cce3587341ac527f7))

## [2.2.26](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.25...@ttoss/components@2.2.26) (2025-08-05)

**Note:** Version bump only for package @ttoss/components

## [2.2.25](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.24...@ttoss/components@2.2.25) (2025-08-02)

**Note:** Version bump only for package @ttoss/components

## [2.2.24](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.23...@ttoss/components@2.2.24) (2025-07-04)

**Note:** Version bump only for package @ttoss/components

## [2.2.23](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.22...@ttoss/components@2.2.23) (2025-06-30)

**Note:** Version bump only for package @ttoss/components

## [2.2.22](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.21...@ttoss/components@2.2.22) (2025-06-20)

**Note:** Version bump only for package @ttoss/components

## [2.2.21](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.20...@ttoss/components@2.2.21) (2025-06-13)

### Bug Fixes

- notifications menu new messages ([#700](https://github.com/ttoss/ttoss/issues/700)) ([0a4c5a8](https://github.com/ttoss/ttoss/commit/0a4c5a8c0ed7b54821120f62fe31d3319a398b0a))

## [2.2.20](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.19...@ttoss/components@2.2.20) (2025-06-11)

**Note:** Version bump only for package @ttoss/components

## [2.2.19](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.18...@ttoss/components@2.2.19) (2025-06-10)

### Bug Fixes

- cards from notifications ([#698](https://github.com/ttoss/ttoss/issues/698)) ([f091d1b](https://github.com/ttoss/ttoss/commit/f091d1b96534b9f17051fd6444cf17e41c96e989))

## [2.2.18](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.17...@ttoss/components@2.2.18) (2025-06-06)

**Note:** Version bump only for package @ttoss/components

## [2.2.17](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.16...@ttoss/components@2.2.17) (2025-06-06)

### Bug Fixes

- react notifications ([#694](https://github.com/ttoss/ttoss/issues/694)) ([009e00c](https://github.com/ttoss/ttoss/commit/009e00c1614576ddbb48fd8d5a0f080ed02b0a9e))

## [2.2.16](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.15...@ttoss/components@2.2.16) (2025-06-02)

**Note:** Version bump only for package @ttoss/components

## [2.2.15](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.14...@ttoss/components@2.2.15) (2025-04-30)

**Note:** Version bump only for package @ttoss/components

## [2.2.14](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.13...@ttoss/components@2.2.14) (2025-04-29)

**Note:** Version bump only for package @ttoss/components

## [2.2.13](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.12...@ttoss/components@2.2.13) (2025-04-29)

**Note:** Version bump only for package @ttoss/components

## [2.2.12](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.11...@ttoss/components@2.2.12) (2025-04-29)

**Note:** Version bump only for package @ttoss/components

## [2.2.11](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.10...@ttoss/components@2.2.11) (2025-03-26)

### Bug Fixes

- add type react node to notificationCard ([#682](https://github.com/ttoss/ttoss/issues/682)) ([fdea6d6](https://github.com/ttoss/ttoss/commit/fdea6d6e99686b03a94bfc0f73ed4859e65a05ed))

## [2.2.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.9...@ttoss/components@2.2.10) (2025-03-02)

**Note:** Version bump only for package @ttoss/components

## [2.2.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.8...@ttoss/components@2.2.9) (2025-02-26)

### Bug Fixes

- add zindex in sidebar mobile and remove unecessary margin right … ([#674](https://github.com/ttoss/ttoss/issues/674)) ([db595b9](https://github.com/ttoss/ttoss/commit/db595b9997e2110616e7f24422bf67cb567c6c39))

## [2.2.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.7...@ttoss/components@2.2.8) (2025-02-26)

**Note:** Version bump only for package @ttoss/components

## [2.2.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.6...@ttoss/components@2.2.7) (2025-02-26)

### Bug Fixes

- drawer and implement side bar in mobile mode ([#672](https://github.com/ttoss/ttoss/issues/672)) ([ebb963a](https://github.com/ttoss/ttoss/commit/ebb963a20b749743bdb06bf14586f1b016cd78a9))

## [2.2.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.5...@ttoss/components@2.2.6) (2025-02-11)

**Note:** Version bump only for package @ttoss/components

## [2.2.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.4...@ttoss/components@2.2.5) (2025-02-07)

**Note:** Version bump only for package @ttoss/components

## [2.2.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.3...@ttoss/components@2.2.4) (2025-02-03)

**Note:** Version bump only for package @ttoss/components

## [2.2.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.2...@ttoss/components@2.2.3) (2025-02-03)

**Note:** Version bump only for package @ttoss/components

## [2.2.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.1...@ttoss/components@2.2.2) (2025-01-31)

**Note:** Version bump only for package @ttoss/components

## [2.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.2.0...@ttoss/components@2.2.1) (2025-01-27)

### Bug Fixes

- add sx props to tabs component ([#658](https://github.com/ttoss/ttoss/issues/658)) ([33ca84c](https://github.com/ttoss/ttoss/commit/33ca84c42031c890e60e41ef2608f6bfbaf22f14))

# [2.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.1.5...@ttoss/components@2.2.0) (2025-01-27)

### Features

- add tab component unfinished yet integration with chakra ([#656](https://github.com/ttoss/ttoss/issues/656)) ([c9fe522](https://github.com/ttoss/ttoss/commit/c9fe522637d1ba271457ed20ffff2e84f3bebf45))

## [2.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.1.4...@ttoss/components@2.1.5) (2025-01-24)

**Note:** Version bump only for package @ttoss/components

## [2.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.1.3...@ttoss/components@2.1.4) (2025-01-23)

**Note:** Version bump only for package @ttoss/components

## [2.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.1.2...@ttoss/components@2.1.3) (2025-01-20)

### Bug Fixes

- change components ([#654](https://github.com/ttoss/ttoss/issues/654)) ([d232bcc](https://github.com/ttoss/ttoss/commit/d232bcc16cad164f02014add557d32771b8e184d))

## [2.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.1.1...@ttoss/components@2.1.2) (2025-01-19)

### Bug Fixes

- notifications card theme ([#651](https://github.com/ttoss/ttoss/issues/651)) ([a93cf22](https://github.com/ttoss/ttoss/commit/a93cf22fb50f5da9248ffaef94589ead346d4cb5))

## [2.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.1.0...@ttoss/components@2.1.1) (2025-01-18)

### Bug Fixes

- react-auth notifications ([#650](https://github.com/ttoss/ttoss/issues/650)) ([6eed312](https://github.com/ttoss/ttoss/commit/6eed3128d17633d7d9555f3dcd7705f050107c6c))

# [2.1.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.24...@ttoss/components@2.1.0) (2025-01-18)

### Features

- react notifications v2 ([#649](https://github.com/ttoss/ttoss/issues/649)) ([5cc3237](https://github.com/ttoss/ttoss/commit/5cc3237ecdb48b03b46c1b0fe4bef43d2e3f5046))

## [2.0.24](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.23...@ttoss/components@2.0.24) (2025-01-13)

**Note:** Version bump only for package @ttoss/components

## [2.0.23](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.22...@ttoss/components@2.0.23) (2025-01-12)

### Bug Fixes

- remove card from theme and style in component ([#646](https://github.com/ttoss/ttoss/issues/646)) ([964addc](https://github.com/ttoss/ttoss/commit/964addc34f04585712493f9953fb92305a21d88a))

## [2.0.22](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.21...@ttoss/components@2.0.22) (2025-01-09)

**Note:** Version bump only for package @ttoss/components

## [2.0.21](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.20...@ttoss/components@2.0.21) (2025-01-09)

**Note:** Version bump only for package @ttoss/components

## [2.0.20](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.19...@ttoss/components@2.0.20) (2025-01-08)

**Note:** Version bump only for package @ttoss/components

## [2.0.19](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.18...@ttoss/components@2.0.19) (2025-01-07)

**Note:** Version bump only for package @ttoss/components

## [2.0.18](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.17...@ttoss/components@2.0.18) (2025-01-07)

**Note:** Version bump only for package @ttoss/components

## [2.0.17](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.16...@ttoss/components@2.0.17) (2025-01-02)

**Note:** Version bump only for package @ttoss/components

## [2.0.16](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.15...@ttoss/components@2.0.16) (2024-12-31)

**Note:** Version bump only for package @ttoss/components

## [2.0.15](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.14...@ttoss/components@2.0.15) (2024-12-31)

**Note:** Version bump only for package @ttoss/components

## 2.0.14 (2024-12-27)

### Bug Fixes

- add postgresdb to postgresdb-cli dep ([eb574dc](https://github.com/ttoss/ttoss/commit/eb574dcb29fb37c71a9fa378da413f95c68b656a))

## [2.0.13](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.12...@ttoss/components@2.0.13) (2024-12-02)

**Note:** Version bump only for package @ttoss/components

## [2.0.12](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.11...@ttoss/components@2.0.12) (2024-11-26)

**Note:** Version bump only for package @ttoss/components

## 2.0.11 (2024-11-22)

### Bug Fixes

- docs ([37143b2](https://github.com/ttoss/ttoss/commit/37143b2dfb515479c825e8eb42542cb306beab10))

## [2.0.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.9...@ttoss/components@2.0.10) (2024-10-03)

**Note:** Version bump only for package @ttoss/components

## [2.0.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.8...@ttoss/components@2.0.9) (2024-09-27)

**Note:** Version bump only for package @ttoss/components

## [2.0.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.7...@ttoss/components@2.0.8) (2024-09-26)

**Note:** Version bump only for package @ttoss/components

## [2.0.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.6...@ttoss/components@2.0.7) (2024-09-17)

**Note:** Version bump only for package @ttoss/components

## [2.0.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.5...@ttoss/components@2.0.6) (2024-09-17)

**Note:** Version bump only for package @ttoss/components

## [2.0.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.4...@ttoss/components@2.0.5) (2024-09-17)

**Note:** Version bump only for package @ttoss/components

## [2.0.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.3...@ttoss/components@2.0.4) (2024-09-12)

### Bug Fixes

- components toast export ([#587](https://github.com/ttoss/ttoss/issues/587)) ([813b870](https://github.com/ttoss/ttoss/commit/813b8703a0b28d17a5b2f6778fd85fb97fee8a17))

## [2.0.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.2...@ttoss/components@2.0.3) (2024-09-12)

**Note:** Version bump only for package @ttoss/components

## [2.0.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.1...@ttoss/components@2.0.2) (2024-09-11)

**Note:** Version bump only for package @ttoss/components

## [2.0.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@2.0.0...@ttoss/components@2.0.1) (2024-09-11)

### Bug Fixes

- remove css import and theme change to esm only ([#583](https://github.com/ttoss/ttoss/issues/583)) ([8dd1192](https://github.com/ttoss/ttoss/commit/8dd1192d98d7fc1a18f5885dc1ec1d18ed10a0a5))

# [2.0.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.16...@ttoss/components@2.0.0) (2024-08-29)

### chore

- packages esm only ([#580](https://github.com/ttoss/ttoss/issues/580)) ([6fb3f9b](https://github.com/ttoss/ttoss/commit/6fb3f9b859ceb1c2b89dd5a97465ac7d7dd4f3a2))

### BREAKING CHANGES

- react packages is esm only now

## [1.31.16](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.15...@ttoss/components@1.31.16) (2024-08-28)

**Note:** Version bump only for package @ttoss/components

## [1.31.15](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.14...@ttoss/components@1.31.15) (2024-08-20)

**Note:** Version bump only for package @ttoss/components

## [1.31.14](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.13...@ttoss/components@1.31.14) (2024-08-20)

**Note:** Version bump only for package @ttoss/components

## 1.31.13 (2024-08-15)

### Bug Fixes

- change package name ([223ac3c](https://github.com/ttoss/ttoss/commit/223ac3cebe0c047e9a91e464de2151fc06187eee))

## [1.31.12](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.11...@ttoss/components@1.31.12) (2024-06-28)

**Note:** Version bump only for package @ttoss/components

## [1.31.11](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.10...@ttoss/components@1.31.11) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))
- remove workspace protocol from peerdeps ([31314d7](https://github.com/ttoss/ttoss/commit/31314d7a0c300751993f8558f21e37c8152f0483))

## [1.31.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.9...@ttoss/components@1.31.10) (2024-05-31)

**Note:** Version bump only for package @ttoss/components

## [1.31.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.8...@ttoss/components@1.31.9) (2024-05-18)

**Note:** Version bump only for package @ttoss/components

## [1.31.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.7...@ttoss/components@1.31.8) (2024-05-04)

**Note:** Version bump only for package @ttoss/components

## [1.31.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.6...@ttoss/components@1.31.7) (2024-04-27)

**Note:** Version bump only for package @ttoss/components

## [1.31.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.5...@ttoss/components@1.31.6) (2024-04-17)

**Note:** Version bump only for package @ttoss/components

## [1.31.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.4...@ttoss/components@1.31.5) (2024-04-17)

**Note:** Version bump only for package @ttoss/components

## [1.31.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.3...@ttoss/components@1.31.4) (2024-04-11)

### Bug Fixes

- return correct user email ([#523](https://github.com/ttoss/ttoss/issues/523)) ([0db4935](https://github.com/ttoss/ttoss/commit/0db493553f8b9c748b7edf4cd47bdbeeb5f53ee0))

## [1.31.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.2...@ttoss/components@1.31.3) (2024-04-09)

### Bug Fixes

- export list [#520](https://github.com/ttoss/ttoss/issues/520) ([#521](https://github.com/ttoss/ttoss/issues/521)) ([43d992d](https://github.com/ttoss/ttoss/commit/43d992de61a9c834bfdc62b20a164c264d3c94b4))

## [1.31.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.1...@ttoss/components@1.31.2) (2024-04-08)

**Note:** Version bump only for package @ttoss/components

## [1.31.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.31.0...@ttoss/components@1.31.1) (2024-04-08)

**Note:** Version bump only for package @ttoss/components

# [1.31.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.30.6...@ttoss/components@1.31.0) (2024-04-02)

### Features

- add components table ([#514](https://github.com/ttoss/ttoss/issues/514)) ([958f79c](https://github.com/ttoss/ttoss/commit/958f79c6ee7301b6c7b3671f7c846a1f6a2c7b03))

## [1.30.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.30.5...@ttoss/components@1.30.6) (2024-03-07)

**Note:** Version bump only for package @ttoss/components

## [1.30.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.30.4...@ttoss/components@1.30.5) (2024-02-29)

**Note:** Version bump only for package @ttoss/components

## [1.30.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.30.3...@ttoss/components@1.30.4) (2024-02-24)

**Note:** Version bump only for package @ttoss/components

## [1.30.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.30.2...@ttoss/components@1.30.3) (2024-02-23)

**Note:** Version bump only for package @ttoss/components

## [1.30.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.30.1...@ttoss/components@1.30.2) (2024-02-22)

**Note:** Version bump only for package @ttoss/components

## [1.30.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.30.0...@ttoss/components@1.30.1) (2024-01-30)

**Note:** Version bump only for package @ttoss/components

# [1.30.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.32...@ttoss/components@1.30.0) (2024-01-12)

### Features

- create tests to graphql server ([#474](https://github.com/ttoss/ttoss/issues/474)) ([86d5a89](https://github.com/ttoss/ttoss/commit/86d5a89491f52abec3564a72da50fde488274b2b))

## 1.29.32 (2024-01-10)

**Note:** Version bump only for package @ttoss/components

## [1.29.31](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.30...@ttoss/components@1.29.31) (2023-12-12)

### Bug Fixes

- upload template when size is big ([#453](https://github.com/ttoss/ttoss/issues/453)) ([59371b7](https://github.com/ttoss/ttoss/commit/59371b7eb9befa006ffe316541f60dfc534dcbd4))

## [1.29.30](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.29...@ttoss/components@1.29.30) (2023-12-05)

**Note:** Version bump only for package @ttoss/components

## [1.29.29](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.28...@ttoss/components@1.29.29) (2023-12-01)

### Bug Fixes

- package.json config error ([#436](https://github.com/ttoss/ttoss/issues/436)) ([868a3dd](https://github.com/ttoss/ttoss/commit/868a3dd033061d82edfc5a93497d0b91ac2e98e8))

## [1.29.28](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.27...@ttoss/components@1.29.28) (2023-11-28)

### Bug Fixes

- remove exports and change to module ([#435](https://github.com/ttoss/ttoss/issues/435)) ([4e6ea74](https://github.com/ttoss/ttoss/commit/4e6ea74fbf646df3f677221ebad78becca2c26d4))

## [1.29.27](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.26...@ttoss/components@1.29.27) (2023-11-23)

**Note:** Version bump only for package @ttoss/components

## [1.29.26](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.25...@ttoss/components@1.29.26) (2023-11-23)

**Note:** Version bump only for package @ttoss/components

## [1.29.25](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.24...@ttoss/components@1.29.25) (2023-11-23)

**Note:** Version bump only for package @ttoss/components

## [1.29.24](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.23...@ttoss/components@1.29.24) (2023-11-22)

**Note:** Version bump only for package @ttoss/components

## [1.29.23](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.22...@ttoss/components@1.29.23) (2023-10-19)

**Note:** Version bump only for package @ttoss/components

## [1.29.22](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.21...@ttoss/components@1.29.22) (2023-10-16)

**Note:** Version bump only for package @ttoss/components

## [1.29.21](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.20...@ttoss/components@1.29.21) (2023-10-13)

**Note:** Version bump only for package @ttoss/components

## [1.29.20](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.19...@ttoss/components@1.29.20) (2023-10-10)

**Note:** Version bump only for package @ttoss/components

## [1.29.19](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.18...@ttoss/components@1.29.19) (2023-10-04)

**Note:** Version bump only for package @ttoss/components

## [1.29.18](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.17...@ttoss/components@1.29.18) (2023-09-13)

**Note:** Version bump only for package @ttoss/components

## [1.29.17](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.16...@ttoss/components@1.29.17) (2023-08-28)

**Note:** Version bump only for package @ttoss/components

## [1.29.16](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.15...@ttoss/components@1.29.16) (2023-08-23)

**Note:** Version bump only for package @ttoss/components

## [1.29.15](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.14...@ttoss/components@1.29.15) (2023-08-22)

**Note:** Version bump only for package @ttoss/components

## [1.29.14](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.13...@ttoss/components@1.29.14) (2023-08-22)

**Note:** Version bump only for package @ttoss/components

## [1.29.13](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.12...@ttoss/components@1.29.13) (2023-08-19)

**Note:** Version bump only for package @ttoss/components

## [1.29.12](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.11...@ttoss/components@1.29.12) (2023-08-16)

**Note:** Version bump only for package @ttoss/components

## [1.29.11](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.10...@ttoss/components@1.29.11) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

## [1.29.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.9...@ttoss/components@1.29.10) (2023-08-15)

**Note:** Version bump only for package @ttoss/components

## [1.29.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.8...@ttoss/components@1.29.9) (2023-08-15)

**Note:** Version bump only for package @ttoss/components

## [1.29.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.7...@ttoss/components@1.29.8) (2023-07-17)

**Note:** Version bump only for package @ttoss/components

## [1.29.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.6...@ttoss/components@1.29.7) (2023-07-13)

**Note:** Version bump only for package @ttoss/components

## [1.29.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.5...@ttoss/components@1.29.6) (2023-07-05)

**Note:** Version bump only for package @ttoss/components

## [1.29.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.4...@ttoss/components@1.29.5) (2023-06-19)

**Note:** Version bump only for package @ttoss/components

## [1.29.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.3...@ttoss/components@1.29.4) (2023-06-19)

**Note:** Version bump only for package @ttoss/components

## [1.29.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.2...@ttoss/components@1.29.3) (2023-06-12)

**Note:** Version bump only for package @ttoss/components

## [1.29.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.1...@ttoss/components@1.29.2) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [1.29.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.29.0...@ttoss/components@1.29.1) (2023-06-12)

**Note:** Version bump only for package @ttoss/components

# [1.29.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.13...@ttoss/components@1.29.0) (2023-06-06)

### Features

- zindices tokens ([#381](https://github.com/ttoss/ttoss/issues/381)) ([4662ae7](https://github.com/ttoss/ttoss/commit/4662ae7c6469c20f4f77ebf0e73a7c037ea071a5))

## [1.28.13](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.12...@ttoss/components@1.28.13) (2023-06-05)

**Note:** Version bump only for package @ttoss/components

## [1.28.12](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.11...@ttoss/components@1.28.12) (2023-06-02)

**Note:** Version bump only for package @ttoss/components

## [1.28.11](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.10...@ttoss/components@1.28.11) (2023-05-30)

**Note:** Version bump only for package @ttoss/components

## [1.28.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.9...@ttoss/components@1.28.10) (2023-05-26)

**Note:** Version bump only for package @ttoss/components

## [1.28.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.8...@ttoss/components@1.28.9) (2023-05-24)

**Note:** Version bump only for package @ttoss/components

## [1.28.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.7...@ttoss/components@1.28.8) (2023-05-23)

### Bug Fixes

- add dotenv to deploy app ([#363](https://github.com/ttoss/ttoss/issues/363)) ([351e985](https://github.com/ttoss/ttoss/commit/351e9853b6efce90f8bbf012098bfa5c8fd071a8))

## [1.28.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.6...@ttoss/components@1.28.7) (2023-05-23)

**Note:** Version bump only for package @ttoss/components

## [1.28.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.5...@ttoss/components@1.28.6) (2023-05-16)

**Note:** Version bump only for package @ttoss/components

## [1.28.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.4...@ttoss/components@1.28.5) (2023-05-16)

**Note:** Version bump only for package @ttoss/components

## [1.28.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.3...@ttoss/components@1.28.4) (2023-05-14)

**Note:** Version bump only for package @ttoss/components

## [1.28.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.2...@ttoss/components@1.28.3) (2023-05-12)

**Note:** Version bump only for package @ttoss/components

## [1.28.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.1...@ttoss/components@1.28.2) (2023-05-12)

**Note:** Version bump only for package @ttoss/components

## [1.28.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.28.0...@ttoss/components@1.28.1) (2023-05-10)

**Note:** Version bump only for package @ttoss/components

# [1.28.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.27.3...@ttoss/components@1.28.0) (2023-05-06)

### Features

- modal component working ([#333](https://github.com/ttoss/ttoss/issues/333)) ([adbf424](https://github.com/ttoss/ttoss/commit/adbf424b46aead19028b998c6e99ed8b2b7a8eb8))

## [1.27.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.27.2...@ttoss/components@1.27.3) (2023-05-03)

**Note:** Version bump only for package @ttoss/components

## [1.27.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.27.1...@ttoss/components@1.27.2) (2023-05-02)

**Note:** Version bump only for package @ttoss/components

## [1.27.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.27.0...@ttoss/components@1.27.1) (2023-04-28)

**Note:** Version bump only for package @ttoss/components

# [1.27.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.44...@ttoss/components@1.27.0) (2023-04-28)

### Features

- add retain to critical resources ([#312](https://github.com/ttoss/ttoss/issues/312)) ([288e9de](https://github.com/ttoss/ttoss/commit/288e9de4021f7b8109487e593d5a55c8f4798b92))

## [1.26.44](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.43...@ttoss/components@1.26.44) (2023-04-27)

**Note:** Version bump only for package @ttoss/components

## [1.26.43](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.42...@ttoss/components@1.26.43) (2023-04-27)

**Note:** Version bump only for package @ttoss/components

## [1.26.42](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.41...@ttoss/components@1.26.42) (2023-04-26)

**Note:** Version bump only for package @ttoss/components

## [1.26.41](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.40...@ttoss/components@1.26.41) (2023-04-25)

**Note:** Version bump only for package @ttoss/components

## [1.26.40](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.39...@ttoss/components@1.26.40) (2023-04-24)

**Note:** Version bump only for package @ttoss/components

## [1.26.39](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.38...@ttoss/components@1.26.39) (2023-04-21)

**Note:** Version bump only for package @ttoss/components

## [1.26.38](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.37...@ttoss/components@1.26.38) (2023-04-20)

**Note:** Version bump only for package @ttoss/components

## [1.26.37](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.36...@ttoss/components@1.26.37) (2023-04-19)

**Note:** Version bump only for package @ttoss/components

## [1.26.36](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.35...@ttoss/components@1.26.36) (2023-04-18)

**Note:** Version bump only for package @ttoss/components

## [1.26.35](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.34...@ttoss/components@1.26.35) (2023-04-18)

**Note:** Version bump only for package @ttoss/components

## [1.26.34](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.33...@ttoss/components@1.26.34) (2023-04-18)

**Note:** Version bump only for package @ttoss/components

## [1.26.33](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.32...@ttoss/components@1.26.33) (2023-04-16)

**Note:** Version bump only for package @ttoss/components

## [1.26.32](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.31...@ttoss/components@1.26.32) (2023-04-14)

**Note:** Version bump only for package @ttoss/components

## [1.26.31](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.30...@ttoss/components@1.26.31) (2023-04-13)

**Note:** Version bump only for package @ttoss/components

## [1.26.30](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.29...@ttoss/components@1.26.30) (2023-04-13)

**Note:** Version bump only for package @ttoss/components

## [1.26.29](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.28...@ttoss/components@1.26.29) (2023-04-12)

**Note:** Version bump only for package @ttoss/components

## [1.26.28](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.27...@ttoss/components@1.26.28) (2023-04-06)

**Note:** Version bump only for package @ttoss/components

## [1.26.27](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.26...@ttoss/components@1.26.27) (2023-04-06)

**Note:** Version bump only for package @ttoss/components

## [1.26.26](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.25...@ttoss/components@1.26.26) (2023-04-05)

**Note:** Version bump only for package @ttoss/components

## [1.26.25](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.24...@ttoss/components@1.26.25) (2023-04-05)

**Note:** Version bump only for package @ttoss/components

## [1.26.24](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.23...@ttoss/components@1.26.24) (2023-04-05)

**Note:** Version bump only for package @ttoss/components

## [1.26.23](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.22...@ttoss/components@1.26.23) (2023-04-04)

**Note:** Version bump only for package @ttoss/components

## [1.26.22](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.21...@ttoss/components@1.26.22) (2023-04-03)

**Note:** Version bump only for package @ttoss/components

## [1.26.21](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.20...@ttoss/components@1.26.21) (2023-04-03)

**Note:** Version bump only for package @ttoss/components

## [1.26.20](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.19...@ttoss/components@1.26.20) (2023-03-31)

**Note:** Version bump only for package @ttoss/components

## [1.26.19](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.18...@ttoss/components@1.26.19) (2023-03-31)

**Note:** Version bump only for package @ttoss/components

## [1.26.18](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.17...@ttoss/components@1.26.18) (2023-03-30)

**Note:** Version bump only for package @ttoss/components

## [1.26.17](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.16...@ttoss/components@1.26.17) (2023-03-29)

**Note:** Version bump only for package @ttoss/components

## [1.26.16](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.15...@ttoss/components@1.26.16) (2023-03-26)

**Note:** Version bump only for package @ttoss/components

## [1.26.15](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.14...@ttoss/components@1.26.15) (2023-03-26)

**Note:** Version bump only for package @ttoss/components

## [1.26.14](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.13...@ttoss/components@1.26.14) (2023-03-22)

### Bug Fixes

- add type button as default ([#252](https://github.com/ttoss/ttoss/issues/252)) ([6429e7c](https://github.com/ttoss/ttoss/commit/6429e7c30e286a98316de9b109129c1b094f6680))

## [1.26.13](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.12...@ttoss/components@1.26.13) (2023-03-20)

**Note:** Version bump only for package @ttoss/components

## [1.26.12](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.11...@ttoss/components@1.26.12) (2023-03-17)

**Note:** Version bump only for package @ttoss/components

## [1.26.11](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.10...@ttoss/components@1.26.11) (2023-03-16)

**Note:** Version bump only for package @ttoss/components

## [1.26.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.9...@ttoss/components@1.26.10) (2023-03-15)

**Note:** Version bump only for package @ttoss/components

## [1.26.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.7...@ttoss/components@1.26.9) (2023-03-14)

**Note:** Version bump only for package @ttoss/components

## [1.26.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.7...@ttoss/components@1.26.8) (2023-03-14)

**Note:** Version bump only for package @ttoss/components

## [1.26.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.6...@ttoss/components@1.26.7) (2023-03-07)

### Bug Fixes

- **@ttoss/cloud-auth:** retain user pool ([#229](https://github.com/ttoss/ttoss/issues/229)) ([82c454c](https://github.com/ttoss/ttoss/commit/82c454c75baffea045b2a9d26e713e93d8da12f6))

## [1.26.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.5...@ttoss/components@1.26.6) (2023-03-03)

**Note:** Version bump only for package @ttoss/components

## [1.26.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.4...@ttoss/components@1.26.5) (2023-03-01)

**Note:** Version bump only for package @ttoss/components

## [1.26.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.3...@ttoss/components@1.26.4) (2023-02-23)

**Note:** Version bump only for package @ttoss/components

## [1.26.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.2...@ttoss/components@1.26.3) (2023-02-23)

### Bug Fixes

- radio reset checked ([#210](https://github.com/ttoss/ttoss/issues/210)) ([7ccfaa1](https://github.com/ttoss/ttoss/commit/7ccfaa12cbcd0ed9a666348a5faaa79629c727fd))

## [1.26.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.1...@ttoss/components@1.26.2) (2023-02-15)

**Note:** Version bump only for package @ttoss/components

## [1.26.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.26.0...@ttoss/components@1.26.1) (2023-02-09)

**Note:** Version bump only for package @ttoss/components

# 1.26.0 (2023-02-02)

### Features

- container ([#175](https://github.com/ttoss/ttoss/issues/175)) ([6ce60e7](https://github.com/ttoss/ttoss/commit/6ce60e7618818ca479d70ee1ee42cb2f02ca57b4))

# 1.25.0 (2023-01-11)

### Features

- task 445/improve cloud auth pedro arantes ([#148](https://github.com/ttoss/ttoss/issues/148)) ([e019266](https://github.com/ttoss/ttoss/commit/e0192663adf6b5a2a82eb0743827dba5ac72f85f))

## [1.24.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.24.7...@ttoss/components@1.24.8) (2022-12-30)

**Note:** Version bump only for package @ttoss/components

## [1.24.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.24.6...@ttoss/components@1.24.7) (2022-12-24)

**Note:** Version bump only for package @ttoss/components

## [1.24.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.24.5...@ttoss/components@1.24.6) (2022-12-22)

**Note:** Version bump only for package @ttoss/components

## [1.24.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.24.4...@ttoss/components@1.24.5) (2022-12-19)

### Bug Fixes

- add side effects to false ([#108](https://github.com/ttoss/ttoss/issues/108)) ([859e083](https://github.com/ttoss/ttoss/commit/859e083c2dbdb6ede32f449df9341343c6de995e))

## [1.24.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.24.3...@ttoss/components@1.24.4) (2022-12-18)

**Note:** Version bump only for package @ttoss/components

## [1.24.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.24.2...@ttoss/components@1.24.3) (2022-12-17)

### Bug Fixes

- make terezinha farm config private ([5a35424](https://github.com/ttoss/ttoss/commit/5a354243dc236a17e865500ea8ac0ba09d5b2cd2))
- manually update published packages ([8f891be](https://github.com/ttoss/ttoss/commit/8f891bee55997a9455c45299a6eee58811a556f2))

## [1.24.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.24.1...@ttoss/components@1.24.2) (2022-12-16)

**Note:** Version bump only for package @ttoss/components

## [1.24.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.24.0...@ttoss/components@1.24.1) (2022-12-16)

**Note:** Version bump only for package @ttoss/components

# [1.24.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.23.1...@ttoss/components@1.24.0) (2022-12-13)

### Features

- ui infinite linear progress ([#79](https://github.com/ttoss/ttoss/issues/79)) ([5a9d0a5](https://github.com/ttoss/ttoss/commit/5a9d0a5f6ea2475590ea46f57571bc9208f9c2c5))

## [1.23.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.23.0...@ttoss/components@1.23.1) (2022-12-10)

**Note:** Version bump only for package @ttoss/components

# [1.23.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.15...@ttoss/components@1.23.0) (2022-11-29)

### Features

- add new eslint rules ([#68](https://github.com/ttoss/ttoss/issues/68)) ([0a8c213](https://github.com/ttoss/ttoss/commit/0a8c213c1eae99a063448983e7fba83ebca4a609))

# [1.22.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.15...@ttoss/components@1.22.0) (2022-11-29)

### Features

- add new eslint rules ([#68](https://github.com/ttoss/ttoss/issues/68)) ([0a8c213](https://github.com/ttoss/ttoss/commit/0a8c213c1eae99a063448983e7fba83ebca4a609))

## [1.21.15](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.14...@ttoss/components@1.21.15) (2022-11-29)

**Note:** Version bump only for package @ttoss/components

## [1.21.14](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.13...@ttoss/components@1.21.14) (2022-11-29)

**Note:** Version bump only for package @ttoss/components

## [1.21.13](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.12...@ttoss/components@1.21.13) (2022-11-23)

**Note:** Version bump only for package @ttoss/components

## [1.21.12](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.11...@ttoss/components@1.21.12) (2022-11-16)

**Note:** Version bump only for package @ttoss/components

## [1.21.11](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.10...@ttoss/components@1.21.11) (2022-11-11)

**Note:** Version bump only for package @ttoss/components

## [1.21.10](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.9...@ttoss/components@1.21.10) (2022-11-04)

**Note:** Version bump only for package @ttoss/components

## [1.21.9](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.8...@ttoss/components@1.21.9) (2022-10-31)

**Note:** Version bump only for package @ttoss/components

## [1.21.8](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.7...@ttoss/components@1.21.8) (2022-10-10)

**Note:** Version bump only for package @ttoss/components

## [1.21.7](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.5...@ttoss/components@1.21.7) (2022-10-08)

**Note:** Version bump only for package @ttoss/components

## [1.21.6](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.5...@ttoss/components@1.21.6) (2022-10-08)

**Note:** Version bump only for package @ttoss/components

## [1.21.5](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.4...@ttoss/components@1.21.5) (2022-10-05)

**Note:** Version bump only for package @ttoss/components

## [1.21.4](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.3...@ttoss/components@1.21.4) (2022-10-05)

**Note:** Version bump only for package @ttoss/components

## [1.21.3](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.2...@ttoss/components@1.21.3) (2022-09-26)

**Note:** Version bump only for package @ttoss/components

## [1.21.2](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.1...@ttoss/components@1.21.2) (2022-09-20)

**Note:** Version bump only for package @ttoss/components

## [1.21.1](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.21.0...@ttoss/components@1.21.1) (2022-08-08)

### Bug Fixes

- remove css import next.js error ([#31](https://github.com/ttoss/ttoss/issues/31)) ([7345f08](https://github.com/ttoss/ttoss/commit/7345f08bd3634092e4887050bb28d9cc3224dd4a))

# [1.21.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.20.0...@ttoss/components@1.21.0) (2022-08-07)

### Features

- add toast ([#28](https://github.com/ttoss/ttoss/issues/28)) ([da1dfc7](https://github.com/ttoss/ttoss/commit/da1dfc7f0fea3d69b61c82c2ced8612c7be65f8b))

# [1.20.0](https://github.com/ttoss/ttoss/compare/@ttoss/components@1.19.0...@ttoss/components@1.20.0) (2022-08-04)

### Features

- roadmap ([#27](https://github.com/ttoss/ttoss/issues/27)) ([2df374d](https://github.com/ttoss/ttoss/commit/2df374d8dfff2a9a686a20e14187fb359d837b92))

# 1.19.0 (2022-07-30)

### Features

- add accordion ([#25](https://github.com/ttoss/ttoss/issues/25)) ([9ef8732](https://github.com/ttoss/ttoss/commit/9ef8732658749a3232b0dece09e4b4bba63bab0b))

# 1.18.0 (2022-07-14)

### Features

- create modal component ([#17](https://github.com/ttoss/ttoss/issues/17)) ([b89db3f](https://github.com/ttoss/ttoss/commit/b89db3fb7ae16973667e07ab2dcf0e492cf4043a))

# [1.18.0](https://github.com/ttoss/ttoss/compare/v1.17.0...v1.18.0) (2022-07-14)

### Features

- create modal component ([#17](https://github.com/ttoss/ttoss/issues/17)) ([b89db3f](https://github.com/ttoss/ttoss/commit/b89db3fb7ae16973667e07ab2dcf0e492cf4043a))

## [1.15.2](https://github.com/ttoss/modules/compare/v1.15.1...v1.15.2) (2022-05-06)

**Note:** Version bump only for package @ttoss/components

## [1.15.1](https://github.com/ttoss/modules/compare/v1.15.0...v1.15.1) (2022-05-06)

**Note:** Version bump only for package @ttoss/components

# [1.15.0](https://github.com/ttoss/modules/compare/v1.14.4...v1.15.0) (2022-05-06)

**Note:** Version bump only for package @ttoss/components

## [1.14.4](https://github.com/ttoss/modules/compare/v1.14.3...v1.14.4) (2022-04-27)

**Note:** Version bump only for package @ttoss/components

## [1.14.3](https://github.com/ttoss/modules/compare/v1.14.2...v1.14.3) (2022-04-24)

**Note:** Version bump only for package @ttoss/components

## [1.14.2](https://github.com/ttoss/modules/compare/v1.14.1...v1.14.2) (2022-04-22)

**Note:** Version bump only for package @ttoss/components

## [1.14.1](https://github.com/ttoss/modules/compare/v1.14.0...v1.14.1) (2022-04-20)

**Note:** Version bump only for package @ttoss/components

# [1.14.0](https://github.com/ttoss/modules/compare/v1.13.2...v1.14.0) (2022-04-18)

**Note:** Version bump only for package @ttoss/components

## [1.13.2](https://github.com/ttoss/modules/compare/v1.13.1...v1.13.2) (2022-04-14)

**Note:** Version bump only for package @ttoss/components

## [1.13.1](https://github.com/ttoss/modules/compare/v1.13.0...v1.13.1) (2022-04-08)

**Note:** Version bump only for package @ttoss/components

# [1.13.0](https://github.com/ttoss/modules/compare/v1.12.2...v1.13.0) (2022-03-31)

**Note:** Version bump only for package @ttoss/components

## [1.12.2](https://github.com/ttoss/modules/compare/v1.12.1...v1.12.2) (2022-03-25)

**Note:** Version bump only for package @ttoss/components

## [1.12.1](https://github.com/ttoss/modules/compare/v1.12.0...v1.12.1) (2022-03-22)

### Bug Fixes

- update configs ([#79](https://github.com/ttoss/modules/issues/79)) ([f88b557](https://github.com/ttoss/modules/commit/f88b557f0e6370f2e520ac34b505734bace34f52))

# [1.12.0](https://github.com/ttoss/modules/compare/v1.11.7...v1.12.0) (2022-03-20)

**Note:** Version bump only for package @ttoss/components

## [1.11.7](https://github.com/ttoss/modules/compare/v1.11.6...v1.11.7) (2022-03-18)

**Note:** Version bump only for package @ttoss/components

## [1.11.6](https://github.com/ttoss/modules/compare/v1.11.5...v1.11.6) (2022-03-18)

**Note:** Version bump only for package @ttoss/components

## [1.11.5](https://github.com/ttoss/modules/compare/v1.11.4...v1.11.5) (2022-03-18)

**Note:** Version bump only for package @ttoss/components

## [1.11.4](https://github.com/ttoss/modules/compare/v1.11.3...v1.11.4) (2022-03-14)

**Note:** Version bump only for package @ttoss/components

## [1.11.3](https://github.com/ttoss/modules/compare/v1.11.2...v1.11.3) (2022-03-09)

**Note:** Version bump only for package @ttoss/components

## [1.11.2](https://github.com/ttoss/modules/compare/v1.11.1...v1.11.2) (2022-03-08)

**Note:** Version bump only for package @ttoss/components

## [1.11.1](https://github.com/ttoss/modules/compare/v1.11.0...v1.11.1) (2022-03-08)

**Note:** Version bump only for package @ttoss/components

# [1.11.0](https://github.com/ttoss/modules/compare/v1.10.0...v1.11.0) (2022-03-05)

### Features

- add typescript to config ([#66](https://github.com/ttoss/modules/issues/66)) ([e6b26d0](https://github.com/ttoss/modules/commit/e6b26d09fb01677159cfe56c64a780063d5d583f))

# [1.10.0](https://github.com/ttoss/modules/compare/v1.9.6...v1.10.0) (2022-03-05)

**Note:** Version bump only for package @ttoss/components

## [1.9.6](https://github.com/ttoss/modules/compare/v1.9.5...v1.9.6) (2022-03-04)

**Note:** Version bump only for package @ttoss/components

## [1.9.5](https://github.com/ttoss/modules/compare/v1.9.4...v1.9.5) (2022-03-04)

**Note:** Version bump only for package @ttoss/components

## [1.9.4](https://github.com/ttoss/modules/compare/v1.9.3...v1.9.4) (2022-03-03)

**Note:** Version bump only for package @ttoss/components

## [1.9.3](https://github.com/ttoss/modules/compare/v1.9.2...v1.9.3) (2022-03-02)

**Note:** Version bump only for package @ttoss/components

## [1.9.2](https://github.com/ttoss/modules/compare/v1.9.1...v1.9.2) (2022-03-02)

**Note:** Version bump only for package @ttoss/components

## [1.9.1](https://github.com/ttoss/modules/compare/v1.9.0...v1.9.1) (2022-02-20)

**Note:** Version bump only for package @ttoss/components

# [1.9.0](https://github.com/ttoss/modules/compare/v1.8.2...v1.9.0) (2022-02-15)

**Note:** Version bump only for package @ttoss/components

## [1.8.2](https://github.com/ttoss/modules/compare/v1.8.1...v1.8.2) (2022-02-13)

**Note:** Version bump only for package @ttoss/components

## [1.8.1](https://github.com/ttoss/modules/compare/v1.8.0...v1.8.1) (2022-02-13)

**Note:** Version bump only for package @ttoss/components

# [1.8.0](https://github.com/ttoss/modules/compare/v1.7.3...v1.8.0) (2022-02-13)

### Bug Fixes

- **@ttoss/modules:** add tests ([cd110c3](https://github.com/ttoss/modules/commit/cd110c3ea84ce2cad431bc98a33db3fa6cd6e6e0))

### Features

- deploy docs and create components package ([1c6d581](https://github.com/ttoss/modules/commit/1c6d5813185eec5e88672bb1547d1b23578eb76b))
