# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# 6.3.0 (2026-12-06)

### Features

- **carlin:** put viewer request function imports above the injected helpers ([#1491](https://github.com/ttoss/ttoss/issues/1491)) ([1af4c72](https://github.com/ttoss/ttoss/commit/1af4c72aa4b92c27075e641144a8b12e7e5e84b9))
- **cloud-vpc:** optional NAT instance with an Elastic IP for private-subnet egress ([#1482](https://github.com/ttoss/ttoss/issues/1482)) ([14664d2](https://github.com/ttoss/ttoss/commit/14664d275598baa9eb7d7ab6986325cdd0a8a7e2))

# [6.2.0](https://github.com/ttoss/ttoss/compare/carlin%406.1.1...carlin%406.2.0) (2026-12-01)

### Features

- **carlin:** the Lambda build fails when the built code throws while loading ([#1480](https://github.com/ttoss/ttoss/issues/1480)) ([217e56d](https://github.com/ttoss/ttoss/commit/217e56dfe53c14b3b0668343a12012bbade7c06e))

## [6.1.1](https://github.com/ttoss/ttoss/compare/carlin%406.1.0...carlin%406.1.1) (2026-11-25)

### Bug Fixes

- update vulnerable dependencies (multer 2.5.0 + audit fix) ([#1469](https://github.com/ttoss/ttoss/issues/1469)) ([74d8359](https://github.com/ttoss/ttoss/commit/74d8359e057434516fd85991014769e2b93f73bd))

# [6.1.0](https://github.com/ttoss/ttoss/compare/carlin%406.0.3...carlin%406.1.0) (2026-11-20)

### Features

- **carlin:** add access-logs-retention-days to deploy static-app ([#1466](https://github.com/ttoss/ttoss/issues/1466)) ([a5d3750](https://github.com/ttoss/ttoss/commit/a5d37503d182ca6f764303a4d46401c173da250a))

## 6.0.3 (2026-11-16)

**Note:** Version bump only for package carlin

## [6.0.2](https://github.com/ttoss/ttoss/compare/carlin%406.0.1...carlin%406.0.2) (2026-10-22)

### Bug Fixes

- **carlin:** exit non-zero when the AWS account does not match ([#1352](https://github.com/ttoss/ttoss/issues/1352)) ([9fecd32](https://github.com/ttoss/ttoss/commit/9fecd32fbe1b124f85962144bc5136b6262d2406))

## [6.0.1](https://github.com/ttoss/ttoss/compare/carlin%406.0.0...carlin%406.0.1) (2026-10-21)

**Note:** Version bump only for package carlin

# 6.0.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **carlin:** build a valid response headers policy when vary is defined ([#1206](https://github.com/ttoss/ttoss/issues/1206)) ([12abe77](https://github.com/ttoss/ttoss/commit/12abe773a8832ba046627faa9c90c859bba958ff))
- **carlin:** compress and cache static app responses at the edge ([#1296](https://github.com/ttoss/ttoss/issues/1296)) ([565c16d](https://github.com/ttoss/ttoss/commit/565c16da12b6fdd0054e06c45a76a9fe7ac0c31e))
- **carlin:** drop aws-sdk v2 from externals examples; name --lambda-external ([#1345](https://github.com/ttoss/ttoss/issues/1345)) ([5adb523](https://github.com/ttoss/ttoss/commit/5adb523cdb1f28cce3c87aa612797eb172491532)), closes [#1325](https://github.com/ttoss/ttoss/issues/1325)
- **carlin:** poll CloudFormation every 5-15s instead of up to 120s ([#1344](https://github.com/ttoss/ttoss/issues/1344)) ([fc2636c](https://github.com/ttoss/ttoss/commit/fc2636ca385e183d09e220cc3cdc4128c149a099))
- **carlin:** upload dot files and directories to S3 ([#1229](https://github.com/ttoss/ttoss/issues/1229)) ([4928aa0](https://github.com/ttoss/ttoss/commit/4928aa0a77cf57bdcf75496a947aa83be659e40f))
- **deps:** bump vulnerable and deprecated dependencies within existing ranges ([#1324](https://github.com/ttoss/ttoss/issues/1324)) ([a633312](https://github.com/ttoss/ttoss/commit/a633312f71bc515cf15135f2a1caae6835a4d155))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **carlin:** --lambda-sourcemap ships a source map and sets NODE_OPTIONS=--enable-source-maps ([#1320](https://github.com/ttoss/ttoss/issues/1320)) ([b34ec0c](https://github.com/ttoss/ttoss/commit/b34ec0c7427cc49052e64c8d9b13560d1b6a6f6f))
- **carlin:** add redirect-to-trailing-slash to static app deploys ([#1220](https://github.com/ttoss/ttoss/issues/1220)) ([7829480](https://github.com/ttoss/ttoss/commit/7829480a5470aa31a34075b440aed0008a9d4dc0))
- **carlin:** rename --lambda-sourcemap to --lambda-source-maps ([#1321](https://github.com/ttoss/ttoss/issues/1321)) ([438ea02](https://github.com/ttoss/ttoss/commit/438ea02042db29a4e0979ee6cd7f45283a4ddf12))
- **carlin:** set a file's content type explicitly with content-types ([#1261](https://github.com/ttoss/ttoss/issues/1261)) ([f9e1914](https://github.com/ttoss/ttoss/commit/f9e1914d85f74c3f519626424d63661cb5ffc50a)), closes [#1260](https://github.com/ttoss/ttoss/issues/1260)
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

## [5.0.2](https://github.com/ttoss/ttoss/compare/carlin%405.0.1...carlin%405.0.2) (2026-10-21)

### Bug Fixes

- **carlin:** poll CloudFormation every 5-15s instead of up to 120s ([#1344](https://github.com/ttoss/ttoss/issues/1344)) ([fc2636c](https://github.com/ttoss/ttoss/commit/fc2636ca385e183d09e220cc3cdc4128c149a099))

## [5.0.1](https://github.com/ttoss/ttoss/compare/carlin%405.0.0...carlin%405.0.1) (2026-10-20)

**Note:** Version bump only for package carlin

# [5.0.0](https://github.com/ttoss/ttoss/compare/carlin%404.0.0...carlin%405.0.0) (2026-10-14)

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

# [4.0.0](https://github.com/ttoss/ttoss/compare/carlin%403.2.1...carlin%404.0.0) (2026-10-14)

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

## [3.2.1](https://github.com/ttoss/ttoss/compare/carlin@3.2.0...carlin@3.2.1) (2026-10-14)

### Bug Fixes

- **deps:** bump vulnerable and deprecated dependencies within existing ranges ([#1324](https://github.com/ttoss/ttoss/issues/1324)) ([a633312](https://github.com/ttoss/ttoss/commit/a633312f71bc515cf15135f2a1caae6835a4d155))

# [3.2.0](https://github.com/ttoss/ttoss/compare/carlin@3.1.0...carlin@3.2.0) (2026-10-13)

### Features

- **carlin:** rename --lambda-sourcemap to --lambda-source-maps ([#1321](https://github.com/ttoss/ttoss/issues/1321)) ([438ea02](https://github.com/ttoss/ttoss/commit/438ea02042db29a4e0979ee6cd7f45283a4ddf12))

# 3.1.0 (2026-10-13)

### Bug Fixes

- **components:** SpotlightCard title wraps on a phone instead of being cut ([#1312](https://github.com/ttoss/ttoss/issues/1312)) ([99364d8](https://github.com/ttoss/ttoss/commit/99364d80f5b1ee34aab030fe10b62bcbe5dd41ac))

### Features

- **carlin:** --lambda-sourcemap ships a source map and sets NODE_OPTIONS=--enable-source-maps ([#1320](https://github.com/ttoss/ttoss/issues/1320)) ([b34ec0c](https://github.com/ttoss/ttoss/commit/b34ec0c7427cc49052e64c8d9b13560d1b6a6f6f))

## [3.0.2](https://github.com/ttoss/ttoss/compare/carlin@3.0.1...carlin@3.0.2) (2026-10-03)

### Bug Fixes

- **carlin:** compress and cache static app responses at the edge ([#1296](https://github.com/ttoss/ttoss/issues/1296)) ([565c16d](https://github.com/ttoss/ttoss/commit/565c16da12b6fdd0054e06c45a76a9fe7ac0c31e))

## [3.0.1](https://github.com/ttoss/ttoss/compare/carlin@3.0.0...carlin@3.0.1) (2026-10-01)

**Note:** Version bump only for package carlin

# 3.0.0 (2026-09-30)

- feat(carlin)!: exclude source maps from the static-app S3 upload by default (#1196) ([b37f275](https://github.com/ttoss/ttoss/commit/b37f27533cccaea1ed28ddd79e6bf4cacb81032e)), closes [#1196](https://github.com/ttoss/ttoss/issues/1196)

### Bug Fixes

- **carlin:** build a valid response headers policy when vary is defined ([#1206](https://github.com/ttoss/ttoss/issues/1206)) ([12abe77](https://github.com/ttoss/ttoss/commit/12abe773a8832ba046627faa9c90c859bba958ff))
- **carlin:** honor a caller-defined Vary in static app response headers ([#1205](https://github.com/ttoss/ttoss/issues/1205)) ([4758429](https://github.com/ttoss/ttoss/commit/47584295344ebbaf6aa885e3578d932fecf5f724))
- **carlin:** upload dot files and directories to S3 ([#1229](https://github.com/ttoss/ttoss/issues/1229)) ([4928aa0](https://github.com/ttoss/ttoss/commit/4928aa0a77cf57bdcf75496a947aa83be659e40f))

### Features

- **carlin:** add redirect-to-trailing-slash to static app deploys ([#1220](https://github.com/ttoss/ttoss/issues/1220)) ([7829480](https://github.com/ttoss/ttoss/commit/7829480a5470aa31a34075b440aed0008a9d4dc0))
- **carlin:** add response headers options to deploy static-app ([#1203](https://github.com/ttoss/ttoss/issues/1203)) ([5014a32](https://github.com/ttoss/ttoss/commit/5014a32c7ab032fcd1ab121bf2e07218dfaa55e4))
- **carlin:** add viewer request function option to deploy static-app ([#1204](https://github.com/ttoss/ttoss/issues/1204)) ([7edd029](https://github.com/ttoss/ttoss/commit/7edd029faf2d16e2bb1b75646ea512ea7c860b72))
- **carlin:** set a file's content type explicitly with content-types ([#1261](https://github.com/ttoss/ttoss/issues/1261)) ([f9e1914](https://github.com/ttoss/ttoss/commit/f9e1914d85f74c3f519626424d63661cb5ffc50a)), closes [#1260](https://github.com/ttoss/ttoss/issues/1260)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

### BREAKING CHANGES

- `carlin deploy static-app` no longer uploads `.map` files by
  default. Deployments that relied on source maps being served publicly must now
  pass `--upload-source-maps`; without it those files start returning 404, and
  nothing fails at deploy time.

Claude-Session: https://claude.ai/code/session_0197A4HuutzqfL2JN7cqDYk2

Co-authored-by: Claude <noreply@anthropic.com>

## [2.6.2](https://github.com/ttoss/ttoss/compare/carlin@2.6.1...carlin@2.6.2) (2026-09-28)

**Note:** Version bump only for package carlin

## [2.6.1](https://github.com/ttoss/ttoss/compare/carlin@2.6.0...carlin@2.6.1) (2026-09-28)

**Note:** Version bump only for package carlin

# 2.6.0 (2026-09-26)

### Features

- **carlin:** set a file's content type explicitly with content-types ([#1261](https://github.com/ttoss/ttoss/issues/1261)) ([f9e1914](https://github.com/ttoss/ttoss/commit/f9e1914d85f74c3f519626424d63661cb5ffc50a)), closes [#1260](https://github.com/ttoss/ttoss/issues/1260)
- **geovis-workspace:** add a color-ramp control to the settings zone ([#1245](https://github.com/ttoss/ttoss/issues/1245)) ([87796e8](https://github.com/ttoss/ttoss/commit/87796e8d4c631c1ce6701f4effd5c285356d5698))

# 2.5.0 (2026-09-06)

### Bug Fixes

- **carlin:** upload dot files and directories to S3 ([#1229](https://github.com/ttoss/ttoss/issues/1229)) ([4928aa0](https://github.com/ttoss/ttoss/commit/4928aa0a77cf57bdcf75496a947aa83be659e40f))

### Features

- **carlin:** add redirect-to-trailing-slash to static app deploys ([#1220](https://github.com/ttoss/ttoss/issues/1220)) ([7829480](https://github.com/ttoss/ttoss/commit/7829480a5470aa31a34075b440aed0008a9d4dc0))

# [2.4.0](https://github.com/ttoss/ttoss/compare/carlin@2.3.0...carlin@2.4.0) (2026-09-02)

### Features

- **carlin:** add redirect-to-trailing-slash to static app deploys ([#1220](https://github.com/ttoss/ttoss/issues/1220)) ([7829480](https://github.com/ttoss/ttoss/commit/7829480a5470aa31a34075b440aed0008a9d4dc0))

# [2.3.0](https://github.com/ttoss/ttoss/compare/carlin@2.2.2...carlin@2.3.0) (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [2.2.2](https://github.com/ttoss/ttoss/compare/carlin@2.2.1...carlin@2.2.2) (2026-08-24)

### Bug Fixes

- **carlin:** build a valid response headers policy when vary is defined ([#1206](https://github.com/ttoss/ttoss/issues/1206)) ([12abe77](https://github.com/ttoss/ttoss/commit/12abe773a8832ba046627faa9c90c859bba958ff))

## [2.2.1](https://github.com/ttoss/ttoss/compare/carlin@2.2.0...carlin@2.2.1) (2026-08-23)

### Bug Fixes

- **carlin:** honor a caller-defined Vary in static app response headers ([#1205](https://github.com/ttoss/ttoss/issues/1205)) ([4758429](https://github.com/ttoss/ttoss/commit/47584295344ebbaf6aa885e3578d932fecf5f724))

# [2.2.0](https://github.com/ttoss/ttoss/compare/carlin@2.1.0...carlin@2.2.0) (2026-08-23)

### Features

- **carlin:** add viewer request function option to deploy static-app ([#1204](https://github.com/ttoss/ttoss/issues/1204)) ([7edd029](https://github.com/ttoss/ttoss/commit/7edd029faf2d16e2bb1b75646ea512ea7c860b72))

# [2.1.0](https://github.com/ttoss/ttoss/compare/carlin@2.0.0...carlin@2.1.0) (2026-08-22)

### Features

- **carlin:** add response headers options to deploy static-app ([#1203](https://github.com/ttoss/ttoss/issues/1203)) ([5014a32](https://github.com/ttoss/ttoss/commit/5014a32c7ab032fcd1ab121bf2e07218dfaa55e4))

# 2.0.0 (2026-08-11)

- feat(carlin)!: exclude source maps from the static-app S3 upload by default (#1196) ([b37f275](https://github.com/ttoss/ttoss/commit/b37f27533cccaea1ed28ddd79e6bf4cacb81032e)), closes [#1196](https://github.com/ttoss/ttoss/issues/1196)
- Audit border contrast per mode; correct the focus-token guidance (#1184) ([07e6da4](https://github.com/ttoss/ttoss/commit/07e6da4fd35fc93ea0d79c79c35fe9c4a3a50746)), closes [#1184](https://github.com/ttoss/ttoss/issues/1184) [#4](https://github.com/ttoss/ttoss/issues/4) [#3](https://github.com/ttoss/ttoss/issues/3) [#3](https://github.com/ttoss/ttoss/issues/3) [#2](https://github.com/ttoss/ttoss/issues/2) [#1](https://github.com/ttoss/ttoss/issues/1) [hi#contrast](https://github.com/hi/issues/contrast)

### BREAKING CHANGES

- `carlin deploy static-app` no longer uploads `.map` files by
  default. Deployments that relied on source maps being served publicly must now
  pass `--upload-source-maps`; without it those files start returning 404, and
  nothing fails at deploy time.

Claude-Session: https://claude.ai/code/session_0197A4HuutzqfL2JN7cqDYk2

Co-authored-by: Claude <noreply@anthropic.com>

- `Badge` is now the descriptive chip (Structure,
  informational colours) and the valence status pill is `StatusLight`
  (Feedback). `Chip` is removed — it folds into `Badge`. The published
  scopes move with the names: `chip` → `badge`, `badge` → `status-light`.

F-040: both reference systems give the descriptive chip the word
`Badge` and the status member another name — Spectrum's StatusLight,
Chakra's Status. Ours were inverted, which in an AI-first package is a
first-pass-correctness cost: an agent asked for "a role chip" reaches
for `Badge` on priors from every other library and got a valence it
never asked for. The owner took the rename now rather than at the
version boundary, and now was the cheaper half of the trade the entry
framed: `Chip` had existed for hours with three consumers, so this was
two source files, two suites, two stories and six Studio sites, all
mechanical. Waiting adds every consumer written in between.

`CHIP_BOX` keeps its name deliberately. It is no longer any component's,
which is right for a shared source that names the physical object two
components render while the entity decides only its colours.

F-041 closed without building anything, because `breakpoints.md` had
already placed it and the entry was filed without reading it. The family
doc calls breakpoints adaptation infrastructure with no semantic layer,
says applications may adjust or replace them, and names this exact case:
local aliases such as `navCollapse` stay in the application layer. The
same page states the rule the shell's API already follows — breakpoints
define when layout changes, not how components behave — so neither
package should ship the hook.

F-042 is what the attempt found. Wiring Meridian to the narrow shell is
the first time two recorded workarounds met: the drawer opens with its
accessible name and the tablist inside it renders empty, because React
Aria does not populate a collection portaled into a Modal. Meridian's
sidebar is a TabList only because `Link` cannot mark `aria-current`
(F-002), and the frame lives inside one `Tabs` because a panel-less
TabList emits invalid ARIA (F-017); a collection owner and a portal
cannot be the same element. The hook and the wiring were written and
then removed rather than shipped half-working — hiding the navigation on
a phone is worse than the scroll F-023 measured.

Kept from the attempt: the Studio's `matchMedia` stub answered false to
everything, which was harmless while only `prefers-color-scheme` asked
and would have silently collapsed the shell in every test the moment
anything asked about width. It now answers `min-width` against jsdom's
actual viewport.

Refs: F-040, F-041, F-042

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PEHd46JcLBYN4Haywg7fdP

- feat(fsl-ui): mark the current route on Link, closing F-002, F-017 and F-042

F-042 is what made the chain visible. Building the narrow shell and
trying to consume it showed that F-002's cost was never "a sidebar
cannot mark the active page" — every downstream workaround compounded
from it.

F-002 needed no decision, which is why it had been parked longer than it
deserved. `current` was already a legal State in the registry and
already listed in `CONTEXT_EXTRA_STATES.navigation`; what was missing
was the resolver's flag→state mapping and a component to pass it.
`STATE_PRIORITY` gains `isCurrent → current` and `Link` gains
`isCurrent`, which sets `aria-current="page"` and resolves
`navigation.{role}.text.current`. Nothing in the vocabulary grew, and
the standing rule that no token leaves while the package stabilises is
satisfied in the strongest form available: the token now has a reader.

Cascade placement is argued, not assumed. `current` outranks `checked`
because colors.md § Picking a state says a tab on the live route is both
selected and current, so it is the more specific claim about the same
kind of fact; both sit under `disabled`, because unavailability is the
more urgent announcement. `aria-current="page"` rather than `true`: the
link names a destination, and that is the token APG's navigation pattern
asks for.

F-017 closed by deleting its workaround, not by changing `Tabs`. The
component was never wrong — it was being asked to be navigation. With
links in a `nav` landmark, the one-`Tabs`-scope frame is gone from
`AppFrame` and the `Box width="full"` that existed only to undo the tab
row's layout went with it.

F-042 closed on the first re-attempt, one day after being filed: a list
of links has no collection owner, so nothing needs a portal to register
anything. Meridian now runs `sidebarVariant="temporary"` below the `md`
threshold through the app-layer `useNavCollapse` alias breakpoints.md
names by hand, so the Studio stops overflowing at 390px — the outcome
F-023 was filed for, reached three items later.

Worth recording about the diagnosis rather than the fix: neither
component in F-042 was defective and neither needed changing. The
failure lived in the interaction of two workarounds and was only visible
once both were exercised together, which took building the second
capability to discover.

Refs: F-002, F-017, F-042

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PEHd46JcLBYN4Haywg7fdP

- feat(fsl-ui): tint the ink of a quiet destructive action, closing F-029

A part that paints no surface of its own takes its ink from the surface it
renders on, and when that part carries a valence, `consequence` selects it.
Implemented once in `tokens/consequenceInk.ts`, written into CONTRACT §3.3,
and consumed by Button, ActionButton and MenuItem.

The 2026-08-02 governance recommendation — split static-on-fill ink out of
`{ux}.{valence}.text` — is retracted: stress-tested against a second palette
it is circular, because ink is only static while the fill is known and
`action.primary`, `action.accent` and `feedback.caution` do not share one. It
would have needed per-role on-fill ink, which is `{ux}.{role}.text` renamed,
at the price of every published Action and Feedback label.

What ships is that proposal's own alternatives (a) and (b), together and
bounded. Nothing joins the token path: `informational.negative.text.default`
already exists and `consequence` already ships and already drives
ConfirmationDialog's arming. The entity-alignment objection is answered
structurally — the crossing lives in one module, and the contract suite fails
any component that reads `informational.negative` by hand or that emits
`data-consequence`, paints from `vars.colors.action`, and skips the helper.

Scoped by measurement: the quiet rung only, `color` only, and yielding at
`disabled`, `active` and `expanded`, where the rung materialises a real fill
and the theme lifts its own ink to clear it. fsl-theme's cross-role inventory
gains a `quiet destructive control` entry covering every surface the tint can
land on, in both bundles and both modes.

`resolveStateKey` is split out of `resolveInteractiveStyle` so "which state is
the host painting" has one answer derived from STATE_PRIORITY. No behaviour
change.

Also filed from the browser verification: F-024's consumer condition fired
(the Studio's quiet Remove paints a black pill on a dark table row), and F-043
— a background state with no matching text state is skipped by the pairing
suite yet still rendered, measured at 1.45:1 on an open menu trigger in dark.
Neither is fixed here.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PEHd46JcLBYN4Haywg7fdP

- feat(fsl-theme,fsl-ui): mint the consequence ink as a cross-cutting token

The owner asked whether a Pareto-dominant shape existed for the F-029
solution. Re-reading the model found it already written: model.md §6 names
the exact criterion the day-old cross-ux read satisfies — a question the
principal grammar cannot ask in a single token, a system-wide default no
ux owns — and provides the mechanism, with the focus ring as the typed
precedent. The ring is this ink's structural twin: both render against the
stratum behind the component rather than a fill of their own, which is why
one system-wide colour serves.

fsl-theme gains `semantic.consequence.destructive.ink` (ADR-025), a
cross-cutting sibling of focus and overlay, aliased to
`informational.negative.text.default` the same way focus.ring.color
aliases its source — so both modes and both bundles resolve today's exact
values and a mode remap carries the alias with it. Registered in
TOKEN_PATH_REGISTRY (`--tt-consequence-*`, DTCG color); the registry
coverage test enforces the entry. `committing` deliberately gets no token:
no consumer waits for one.

fsl-ui's `resolveConsequenceInk` reads the new token through CONTRACT §1's
cross-cutting table (ADR-029). Everything behavioural in ADR-028 stands —
rule, bounds, yield set, measurements — but the licensed cross-ux crossing
retires: the entity→ux alignment is back to zero exceptions, and the §4c
contract test now also forbids components reading `vars.consequence`
directly, since unlike the ring the read is conditional and its bounds
live in the helper.

fsl-theme's `quiet destructive control` inventory pairs the token itself,
so a theme that repoints the alias is audited on what components actually
render. The stale colors.md paragraph claiming a quiet destructive Action
"cannot be expressed today" is corrected to point at the cross-cutting
token.

Verified byte-identical in Chromium, both modes: the Studio's quiet Remove
renders rgb(127,29,29) light / rgb(252,165,165) dark, unchanged.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PEHd46JcLBYN4Haywg7fdP

- fix(fsl-theme,fsl-ui): audit the rendered text pair; add the surface contract

Two items, in the order the owner set, each solved from the docs' own
guidelines.

- `SemanticOverlay` gains a required `outline` member and the
  shared inset step group gains a required `xs`. Additive for every theme
  authored via `overrides`/`extends`; a theme supplying a complete `base`
  adds two lines. The six occluding components stop reading their role's
  border — measured, all three informational roles resolved the same border
  value in both modes, so `evaluation` never varied an overlay's edge.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PEHd46JcLBYN4Haywg7fdP

## [1.49.21](https://github.com/ttoss/ttoss/compare/carlin@1.49.20...carlin@1.49.21) (2026-06-10)

**Note:** Version bump only for package carlin

## [1.49.20](https://github.com/ttoss/ttoss/compare/carlin@1.49.19...carlin@1.49.20) (2026-06-09)

**Note:** Version bump only for package carlin

## [1.49.19](https://github.com/ttoss/ttoss/compare/carlin@1.49.18...carlin@1.49.19) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [1.49.18](https://github.com/ttoss/ttoss/compare/carlin@1.49.17...carlin@1.49.18) (2026-06-05)

**Note:** Version bump only for package carlin

## [1.49.17](https://github.com/ttoss/ttoss/compare/carlin@1.49.16...carlin@1.49.17) (2026-06-05)

**Note:** Version bump only for package carlin

## [1.49.16](https://github.com/ttoss/ttoss/compare/carlin@1.49.15...carlin@1.49.16) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [1.49.15](https://github.com/ttoss/ttoss/compare/carlin@1.49.14...carlin@1.49.15) (2026-06-03)

**Note:** Version bump only for package carlin

## [1.49.14](https://github.com/ttoss/ttoss/compare/carlin@1.49.13...carlin@1.49.14) (2026-06-02)

**Note:** Version bump only for package carlin

## [1.49.13](https://github.com/ttoss/ttoss/compare/carlin@1.49.12...carlin@1.49.13) (2026-05-18)

**Note:** Version bump only for package carlin

## [1.49.12](https://github.com/ttoss/ttoss/compare/carlin@1.49.11...carlin@1.49.12) (2026-05-14)

### Bug Fixes

- 999 ([#1000](https://github.com/ttoss/ttoss/issues/1000)) ([800e0ea](https://github.com/ttoss/ttoss/commit/800e0ea903bd831279967853c504d8200d172bd1))

## [1.49.11](https://github.com/ttoss/ttoss/compare/carlin@1.49.10...carlin@1.49.11) (2026-05-14)

**Note:** Version bump only for package carlin

## [1.49.10](https://github.com/ttoss/ttoss/compare/carlin@1.49.9...carlin@1.49.10) (2026-05-13)

**Note:** Version bump only for package carlin

## [1.49.9](https://github.com/ttoss/ttoss/compare/carlin@1.49.8...carlin@1.49.9) (2026-05-13)

**Note:** Version bump only for package carlin

## [1.49.8](https://github.com/ttoss/ttoss/compare/carlin@1.49.7...carlin@1.49.8) (2026-05-11)

### Bug Fixes

- carlin lambda out dir ([beab56b](https://github.com/ttoss/ttoss/commit/beab56badb9a2a05e97c7e2c733acf1b3a08cc4c))

## [1.49.7](https://github.com/ttoss/ttoss/compare/carlin@1.49.6...carlin@1.49.7) (2026-05-11)

### Bug Fixes

- carlin build lambda folder ([#989](https://github.com/ttoss/ttoss/issues/989)) ([bc55f49](https://github.com/ttoss/ttoss/commit/bc55f497c86c97d686e8538946b61084173b1415))

## [1.49.6](https://github.com/ttoss/ttoss/compare/carlin@1.49.5...carlin@1.49.6) (2026-04-28)

### Bug Fixes

- **carlin:** sanitize stack names containing non-ASCII characters ([#967](https://github.com/ttoss/ttoss/issues/967)) ([f2acc38](https://github.com/ttoss/ttoss/commit/f2acc38f220bba111efd229c2ac401af7bc053db))

## [1.49.5](https://github.com/ttoss/ttoss/compare/carlin@1.49.4...carlin@1.49.5) (2026-04-23)

**Note:** Version bump only for package carlin

## [1.49.4](https://github.com/ttoss/ttoss/compare/carlin@1.49.3...carlin@1.49.4) (2026-04-23)

**Note:** Version bump only for package carlin

## [1.49.3](https://github.com/ttoss/ttoss/compare/carlin@1.49.2...carlin@1.49.3) (2026-04-23)

**Note:** Version bump only for package carlin

## [1.49.2](https://github.com/ttoss/ttoss/compare/carlin@1.49.1...carlin@1.49.2) (2026-04-15)

### Bug Fixes

- **carlin:** continue stack deletion when pre-destroy bucket emptying fails ([#950](https://github.com/ttoss/ttoss/issues/950)) ([d07e044](https://github.com/ttoss/ttoss/commit/d07e044d79151718c16476fb135c5899106a24c0))

## [1.49.1](https://github.com/ttoss/ttoss/compare/carlin@1.49.0...carlin@1.49.1) (2026-04-15)

### Bug Fixes

- generate env ([#948](https://github.com/ttoss/ttoss/issues/948)) ([294b436](https://github.com/ttoss/ttoss/commit/294b436aba3eabe14b0399e6eb84d555af2526a3))

# [1.49.0](https://github.com/ttoss/ttoss/compare/carlin@1.48.4...carlin@1.49.0) (2026-04-15)

### Features

- generate env dir ([#945](https://github.com/ttoss/ttoss/issues/945)) ([f5eed4c](https://github.com/ttoss/ttoss/commit/f5eed4c6a3c50cdee1c58db6d440a46e9d860862))

## 1.48.4 (2026-04-15)

### Reverts

- Revert "carlin deploy: add `envExport` to export CloudFormation outputs as env vars to CI/CD runner" (#944) ([ed0b24c](https://github.com/ttoss/ttoss/commit/ed0b24c1c4d23e4125ad6bd62a5994d5566e61ad)), closes [#944](https://github.com/ttoss/ttoss/issues/944)

## 1.48.3 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 1.48.2 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 1.48.1 (2026-04-01)

**Note:** Version bump only for package carlin

# 1.48.0 (2026-04-01)

### Features

- **carlin/appsync:** replace redundant AppSyncGraphQLApi output with AppSyncApiArn and AppSyncConsoleUrl ([#914](https://github.com/ttoss/ttoss/issues/914)) ([363fe2d](https://github.com/ttoss/ttoss/commit/363fe2d410a5081daf146add51d4b0fbdd964a6d))

# 1.47.0 (2026-04-01)

### Features

- **carlin/appsync:** replace redundant AppSyncGraphQLApi output with AppSyncApiArn and AppSyncConsoleUrl ([#914](https://github.com/ttoss/ttoss/issues/914)) ([363fe2d](https://github.com/ttoss/ttoss/commit/363fe2d410a5081daf146add51d4b0fbdd964a6d))

# 1.46.0 (2026-04-01)

### Features

- **carlin/appsync:** replace redundant AppSyncGraphQLApi output with AppSyncApiArn and AppSyncConsoleUrl ([#914](https://github.com/ttoss/ttoss/issues/914)) ([363fe2d](https://github.com/ttoss/ttoss/commit/363fe2d410a5081daf146add51d4b0fbdd964a6d))

# 1.45.0 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

### Features

- **carlin/appsync:** replace redundant AppSyncGraphQLApi output with AppSyncApiArn and AppSyncConsoleUrl ([#914](https://github.com/ttoss/ttoss/issues/914)) ([363fe2d](https://github.com/ttoss/ttoss/commit/363fe2d410a5081daf146add51d4b0fbdd964a6d))

# 1.44.0 (2026-03-31)

### Features

- **carlin/appsync:** replace redundant AppSyncGraphQLApi output with AppSyncApiArn and AppSyncConsoleUrl ([#914](https://github.com/ttoss/ttoss/issues/914)) ([363fe2d](https://github.com/ttoss/ttoss/commit/363fe2d410a5081daf146add51d4b0fbdd964a6d))

## [1.43.1](https://github.com/ttoss/ttoss/compare/carlin@1.43.0...carlin@1.43.1) (2026-03-31)

**Note:** Version bump only for package carlin

# [1.43.0](https://github.com/ttoss/ttoss/compare/carlin@1.42.1...carlin@1.43.0) (2026-03-31)

### Features

- **carlin/appsync:** replace redundant AppSyncGraphQLApi output with AppSyncApiArn and AppSyncConsoleUrl ([#914](https://github.com/ttoss/ttoss/issues/914)) ([363fe2d](https://github.com/ttoss/ttoss/commit/363fe2d410a5081daf146add51d4b0fbdd964a6d))

## 1.42.1 (2026-03-23)

**Note:** Version bump only for package carlin

# 1.42.0 (2026-03-09)

### Features

- carlin deploy report ([#888](https://github.com/ttoss/ttoss/issues/888)) ([7f8df3a](https://github.com/ttoss/ttoss/commit/7f8df3abf5a5047848969c416df3e31ba8339caf))

# [1.41.0](https://github.com/ttoss/ttoss/compare/carlin@1.40.2...carlin@1.41.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## 1.40.2 (2026-01-26)

### Bug Fixes

- do not remove entire files on deploy static app ([#862](https://github.com/ttoss/ttoss/issues/862)) ([97b6b75](https://github.com/ttoss/ttoss/commit/97b6b755bd2205d77e91b3024096a5b37d441348))

## [1.40.1](https://github.com/ttoss/ttoss/compare/carlin@1.40.0...carlin@1.40.1) (2026-01-12)

**Note:** Version bump only for package carlin

# 1.40.0 (2026-01-07)

### Features

- **carlin:** add VM deployment functionality with SSH support ([#810](https://github.com/ttoss/ttoss/issues/810)) ([9003a69](https://github.com/ttoss/ttoss/commit/9003a69309a0fa0d9cbb41647a3b9fc9f4cb3cab)), closes [#839](https://github.com/ttoss/ttoss/issues/839)

## 1.39.12 (2025-12-04)

**Note:** Version bump only for package carlin

## [1.39.11](https://github.com/ttoss/ttoss/compare/carlin@1.39.10...carlin@1.39.11) (2025-11-24)

**Note:** Version bump only for package carlin

## [1.39.10](https://github.com/ttoss/ttoss/compare/carlin@1.39.9...carlin@1.39.10) (2025-11-24)

**Note:** Version bump only for package carlin

## [1.39.9](https://github.com/ttoss/ttoss/compare/carlin@1.39.8...carlin@1.39.9) (2025-11-22)

**Note:** Version bump only for package carlin

## [1.39.8](https://github.com/ttoss/ttoss/compare/carlin@1.39.7...carlin@1.39.8) (2025-11-22)

**Note:** Version bump only for package carlin

## [1.39.7](https://github.com/ttoss/ttoss/compare/carlin@1.39.6...carlin@1.39.7) (2025-11-21)

**Note:** Version bump only for package carlin

## [1.39.6](https://github.com/ttoss/ttoss/compare/carlin@1.39.5...carlin@1.39.6) (2025-11-19)

**Note:** Version bump only for package carlin

## [1.39.5](https://github.com/ttoss/ttoss/compare/carlin@1.39.4...carlin@1.39.5) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [1.39.4](https://github.com/ttoss/ttoss/compare/carlin@1.39.3...carlin@1.39.4) (2025-10-12)

**Note:** Version bump only for package carlin

## 1.39.3 (2025-10-12)

**Note:** Version bump only for package carlin

## [1.39.2](https://github.com/ttoss/ttoss/compare/carlin@1.39.1...carlin@1.39.2) (2025-09-03)

### Bug Fixes

- empty buckets ([#725](https://github.com/ttoss/ttoss/issues/725)) ([a521447](https://github.com/ttoss/ttoss/commit/a52144736213b64b09bb2a3377dcc526b08f03c2))

## [1.39.1](https://github.com/ttoss/ttoss/compare/carlin@1.39.0...carlin@1.39.1) (2025-09-02)

### Bug Fixes

- delete objects s3 ([1c0278a](https://github.com/ttoss/ttoss/commit/1c0278aeb37dd37e304090122bd198a6b9a0c645))

# [1.39.0](https://github.com/ttoss/ttoss/compare/carlin@1.38.7...carlin@1.39.0) (2025-09-02)

### Features

- cloud auth lambda triggers ([#724](https://github.com/ttoss/ttoss/issues/724)) ([78d268a](https://github.com/ttoss/ttoss/commit/78d268a19bf82bc7c9a449fc4f672d6cd66aba51))

## [1.38.7](https://github.com/ttoss/ttoss/compare/carlin@1.38.6...carlin@1.38.7) (2025-08-05)

**Note:** Version bump only for package carlin

## [1.38.6](https://github.com/ttoss/ttoss/compare/carlin@1.38.5...carlin@1.38.6) (2025-07-04)

**Note:** Version bump only for package carlin

## [1.38.5](https://github.com/ttoss/ttoss/compare/carlin@1.38.4...carlin@1.38.5) (2025-06-20)

### Bug Fixes

- closed pr commands ([#704](https://github.com/ttoss/ttoss/issues/704)) ([ebe515f](https://github.com/ttoss/ttoss/commit/ebe515ff699fdea1fb44913548e746f3e2e6c742))

## 1.38.4 (2025-06-20)

**Note:** Version bump only for package carlin

## [1.38.3](https://github.com/ttoss/ttoss/compare/carlin@1.38.2...carlin@1.38.3) (2025-04-09)

**Note:** Version bump only for package carlin

## 1.38.2 (2025-03-02)

**Note:** Version bump only for package carlin

## [1.38.1](https://github.com/ttoss/ttoss/compare/carlin@1.38.0...carlin@1.38.1) (2025-01-02)

**Note:** Version bump only for package carlin

# [1.38.0](https://github.com/ttoss/ttoss/compare/carlin@1.37.1...carlin@1.38.0) (2025-01-01)

### Features

- update eslint ([#635](https://github.com/ttoss/ttoss/issues/635)) ([8036c30](https://github.com/ttoss/ttoss/commit/8036c30f419f1c0bb30d3e483b5fe71057985cad))

## [1.37.1](https://github.com/ttoss/ttoss/compare/carlin@1.37.0...carlin@1.37.1) (2024-12-31)

**Note:** Version bump only for package carlin

# [1.37.0](https://github.com/ttoss/ttoss/compare/carlin@1.36.21...carlin@1.37.0) (2024-12-31)

### Features

- update to nodejs20 ([#633](https://github.com/ttoss/ttoss/issues/633)) ([cdc68c6](https://github.com/ttoss/ttoss/commit/cdc68c631c05ed1814ca1fc34e2cd52ba4a67172))

## 1.36.21 (2024-12-31)

### Bug Fixes

- remove sequelize-typescript import star ([df41d4d](https://github.com/ttoss/ttoss/commit/df41d4d03b7696cb2f30648e91f56e9e2cad8013))

## [1.36.20](https://github.com/ttoss/ttoss/compare/carlin@1.36.19...carlin@1.36.20) (2024-12-02)

**Note:** Version bump only for package carlin

## [1.36.19](https://github.com/ttoss/ttoss/compare/carlin@1.36.18...carlin@1.36.19) (2024-11-26)

**Note:** Version bump only for package carlin

## [1.36.18](https://github.com/ttoss/ttoss/compare/carlin@1.36.17...carlin@1.36.18) (2024-11-18)

### Bug Fixes

- key function associations ([e1b0913](https://github.com/ttoss/ttoss/commit/e1b09133863ec6687df07998eeb660bb07afd7c7))

## [1.36.17](https://github.com/ttoss/ttoss/compare/carlin@1.36.16...carlin@1.36.17) (2024-11-18)

### Bug Fixes

- change FunctionARN key ([a2c25fd](https://github.com/ttoss/ttoss/commit/a2c25fdad7906e24f18cb312ac37309fd774c2d8))

## [1.36.16](https://github.com/ttoss/ttoss/compare/carlin@1.36.15...carlin@1.36.16) (2024-11-18)

### Bug Fixes

- cloudfront funcion arn ([3254399](https://github.com/ttoss/ttoss/commit/3254399e1cb63f5d8f36747beca342268fae97a5))
- update tests ([f6c4c25](https://github.com/ttoss/ttoss/commit/f6c4c25a48cdc8195d0b9d3a9f6e7d4c360a2ce5))

## [1.36.15](https://github.com/ttoss/ttoss/compare/carlin@1.36.14...carlin@1.36.15) (2024-11-18)

### Bug Fixes

- pass appendIndexHtml ([a52456d](https://github.com/ttoss/ttoss/commit/a52456d40d388a2da85f67f2a72c29f01322d1d1))

## [1.36.14](https://github.com/ttoss/ttoss/compare/carlin@1.36.13...carlin@1.36.14) (2024-11-18)

### Bug Fixes

- issue 610 ([#611](https://github.com/ttoss/ttoss/issues/611)) ([8069b79](https://github.com/ttoss/ttoss/commit/8069b79fdd44520611aec4d8b62c5ad413f6e349))

## [1.36.13](https://github.com/ttoss/ttoss/compare/carlin@1.36.12...carlin@1.36.13) (2024-10-03)

### Bug Fixes

- model columns ([#604](https://github.com/ttoss/ttoss/issues/604)) ([20a67a9](https://github.com/ttoss/ttoss/commit/20a67a9967a067304d8e8f12b47793721ed8d325))

## [1.36.12](https://github.com/ttoss/ttoss/compare/carlin@1.36.11...carlin@1.36.12) (2024-10-03)

**Note:** Version bump only for package carlin

## [1.36.11](https://github.com/ttoss/ttoss/compare/carlin@1.36.10...carlin@1.36.11) (2024-09-27)

**Note:** Version bump only for package carlin

## [1.36.10](https://github.com/ttoss/ttoss/compare/carlin@1.36.9...carlin@1.36.10) (2024-09-26)

**Note:** Version bump only for package carlin

## [1.36.9](https://github.com/ttoss/ttoss/compare/carlin@1.36.8...carlin@1.36.9) (2024-09-17)

**Note:** Version bump only for package carlin

## [1.36.8](https://github.com/ttoss/ttoss/compare/carlin@1.36.7...carlin@1.36.8) (2024-09-17)

**Note:** Version bump only for package carlin

## [1.36.7](https://github.com/ttoss/ttoss/compare/carlin@1.36.6...carlin@1.36.7) (2024-08-29)

**Note:** Version bump only for package carlin

## [1.36.6](https://github.com/ttoss/ttoss/compare/carlin@1.36.5...carlin@1.36.6) (2024-08-28)

**Note:** Version bump only for package carlin

## [1.36.5](https://github.com/ttoss/ttoss/compare/carlin@1.36.4...carlin@1.36.5) (2024-08-20)

### Bug Fixes

- types node ([#577](https://github.com/ttoss/ttoss/issues/577)) ([582ca6c](https://github.com/ttoss/ttoss/commit/582ca6cd01f169e612b19a9dec41da0e7d3c5417))

## 1.36.4 (2024-08-20)

**Note:** Version bump only for package carlin

## [1.36.3](https://github.com/ttoss/ttoss/compare/carlin@1.36.2...carlin@1.36.3) (2024-06-28)

### Bug Fixes

- use babel coverage jest ([#562](https://github.com/ttoss/ttoss/issues/562)) ([62ff991](https://github.com/ttoss/ttoss/commit/62ff99192f072e19b8cae12729a882581f106042))

## [1.36.2](https://github.com/ttoss/ttoss/compare/carlin@1.36.1...carlin@1.36.2) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))

## [1.36.1](https://github.com/ttoss/ttoss/compare/carlin@1.36.0...carlin@1.36.1) (2024-05-31)

**Note:** Version bump only for package carlin

# [1.36.0](https://github.com/ttoss/ttoss/compare/carlin@1.35.0...carlin@1.36.0) (2024-05-29)

### Features

- allow parameters as object ([#557](https://github.com/ttoss/ttoss/issues/557)) ([f1ab8a1](https://github.com/ttoss/ttoss/commit/f1ab8a1e0543fbad0b71c83aef2d4d598c766336))

# [1.35.0](https://github.com/ttoss/ttoss/compare/carlin@1.34.2...carlin@1.35.0) (2024-05-20)

### Features

- add environment variables to cloudformation template and config ([#556](https://github.com/ttoss/ttoss/issues/556)) ([2933524](https://github.com/ttoss/ttoss/commit/2933524b02dfad240acd4d0634e75520f44b018d))

## [1.34.2](https://github.com/ttoss/ttoss/compare/carlin@1.34.1...carlin@1.34.2) (2024-05-20)

### Bug Fixes

- pass lambdaFormat to deployLambdaCode ([#555](https://github.com/ttoss/ttoss/issues/555)) ([01551be](https://github.com/ttoss/ttoss/commit/01551be7fe3abb84ea1b3ac3434b7334f12379db))

## [1.34.1](https://github.com/ttoss/ttoss/compare/carlin@1.34.0...carlin@1.34.1) (2024-05-18)

### Bug Fixes

- remove dist folder before build ([#554](https://github.com/ttoss/ttoss/issues/554)) ([df626b6](https://github.com/ttoss/ttoss/commit/df626b6010d7592ca340f97e6353afdaf2210a74))

# [1.34.0](https://github.com/ttoss/ttoss/compare/carlin@1.33.0...carlin@1.34.0) (2024-05-18)

### Features

- add esm or cjs for format ([#553](https://github.com/ttoss/ttoss/issues/553)) ([1c554ed](https://github.com/ttoss/ttoss/commit/1c554ede0f62c49d1c5947562a46995a967cee93))

# [1.33.0](https://github.com/ttoss/ttoss/compare/carlin@1.32.1...carlin@1.33.0) (2024-05-16)

### Bug Fixes

- carlin tests ([16fd3d8](https://github.com/ttoss/ttoss/commit/16fd3d8f905c70c1138376af9f5d2db4111b480e))

### Features

- issue 549 ([#550](https://github.com/ttoss/ttoss/issues/550)) ([71514c4](https://github.com/ttoss/ttoss/commit/71514c4cffec1a2de18a8315b20a9458193ad1a1))
- saves latest-deploy.json carlin ([#552](https://github.com/ttoss/ttoss/issues/552)) ([208fd44](https://github.com/ttoss/ttoss/commit/208fd443259b19938d5442c46abf120d2b767fc6))

## [1.32.1](https://github.com/ttoss/ttoss/compare/carlin@1.32.0...carlin@1.32.1) (2024-05-14)

### Bug Fixes

- carlin do not deploy lambda if entry points not exist ([#548](https://github.com/ttoss/ttoss/issues/548)) ([a02d8c1](https://github.com/ttoss/ttoss/commit/a02d8c18d1d51f047ebc80c35a6f8648fa487b83))

# [1.32.0](https://github.com/ttoss/ttoss/compare/carlin@1.31.21...carlin@1.32.0) (2024-05-14)

### Features

- issue 546 ([#547](https://github.com/ttoss/ttoss/issues/547)) ([2d70a75](https://github.com/ttoss/ttoss/commit/2d70a75f4690a3daeaafa6a791b4e1de30bd95b1))

## [1.31.21](https://github.com/ttoss/ttoss/compare/carlin@1.31.20...carlin@1.31.21) (2024-05-04)

**Note:** Version bump only for package carlin

## [1.31.20](https://github.com/ttoss/ttoss/compare/carlin@1.31.19...carlin@1.31.20) (2024-05-04)

### Bug Fixes

- read cloudformation template ([#539](https://github.com/ttoss/ttoss/issues/539)) ([6ad9027](https://github.com/ttoss/ttoss/commit/6ad90279d2bd7fb8be051134b73f61babd3637c7))

## [1.31.19](https://github.com/ttoss/ttoss/compare/carlin@1.31.18...carlin@1.31.19) (2024-04-30)

**Note:** Version bump only for package carlin

## [1.31.18](https://github.com/ttoss/ttoss/compare/carlin@1.31.17...carlin@1.31.18) (2024-04-27)

### Bug Fixes

- remove require from carlin scripts ([#533](https://github.com/ttoss/ttoss/issues/533)) ([4d053c1](https://github.com/ttoss/ttoss/commit/4d053c1c0cbd8707c4af6aea450c7ebfa86b483b))

## [1.31.17](https://github.com/ttoss/ttoss/compare/carlin@1.31.16...carlin@1.31.17) (2024-04-26)

**Note:** Version bump only for package carlin

## [1.31.16](https://github.com/ttoss/ttoss/compare/carlin@1.31.15...carlin@1.31.16) (2024-04-17)

**Note:** Version bump only for package carlin

## [1.31.15](https://github.com/ttoss/ttoss/compare/carlin@1.31.14...carlin@1.31.15) (2024-04-17)

**Note:** Version bump only for package carlin

## [1.31.14](https://github.com/ttoss/ttoss/compare/carlin@1.31.13...carlin@1.31.14) (2024-04-11)

**Note:** Version bump only for package carlin

## 1.31.13 (2024-04-09)

### Bug Fixes

- export list [#520](https://github.com/ttoss/ttoss/issues/520) ([#521](https://github.com/ttoss/ttoss/issues/521)) ([43d992d](https://github.com/ttoss/ttoss/commit/43d992de61a9c834bfdc62b20a164c264d3c94b4))

## [1.31.12](https://github.com/ttoss/ttoss/compare/carlin@1.31.11...carlin@1.31.12) (2024-02-24)

**Note:** Version bump only for package carlin

## [1.31.11](https://github.com/ttoss/ttoss/compare/carlin@1.31.10...carlin@1.31.11) (2024-01-30)

**Note:** Version bump only for package carlin

## [1.31.10](https://github.com/ttoss/ttoss/compare/carlin@1.31.9...carlin@1.31.10) (2024-01-29)

**Note:** Version bump only for package carlin

## [1.31.9](https://github.com/ttoss/ttoss/compare/carlin@1.31.8...carlin@1.31.9) (2024-01-12)

**Note:** Version bump only for package carlin

## [1.31.8](https://github.com/ttoss/ttoss/compare/carlin@1.31.7...carlin@1.31.8) (2024-01-02)

### Bug Fixes

- appsync enum substitution ([#466](https://github.com/ttoss/ttoss/issues/466)) ([d557568](https://github.com/ttoss/ttoss/commit/d557568937d08218bcaf46c3844d20a0781588ce))

## [1.31.7](https://github.com/ttoss/ttoss/compare/carlin@1.31.6...carlin@1.31.7) (2023-12-12)

### Bug Fixes

- upload template when size is big ([#453](https://github.com/ttoss/ttoss/issues/453)) ([59371b7](https://github.com/ttoss/ttoss/commit/59371b7eb9befa006ffe316541f60dfc534dcbd4))

## [1.31.6](https://github.com/ttoss/ttoss/compare/carlin@1.31.5...carlin@1.31.6) (2023-12-05)

### Bug Fixes

- carlin generate env algorithm ([#447](https://github.com/ttoss/ttoss/issues/447)) ([7a8789f](https://github.com/ttoss/ttoss/commit/7a8789ff662dcff1cc5870a7ca7d72e578179020))
- carlin tests ([5b63e03](https://github.com/ttoss/ttoss/commit/5b63e03e8d641b5e35140cfbd6566710ef33bd67))

## [1.31.5](https://github.com/ttoss/ttoss/compare/carlin@1.31.4...carlin@1.31.5) (2023-12-01)

**Note:** Version bump only for package carlin

## [1.31.4](https://github.com/ttoss/ttoss/compare/carlin@1.31.3...carlin@1.31.4) (2023-12-01)

### Bug Fixes

- package.json config error ([#436](https://github.com/ttoss/ttoss/issues/436)) ([868a3dd](https://github.com/ttoss/ttoss/commit/868a3dd033061d82edfc5a93497d0b91ac2e98e8))

## [1.31.3](https://github.com/ttoss/ttoss/compare/carlin@1.31.2...carlin@1.31.3) (2023-11-28)

### Bug Fixes

- remove exports and change to module ([#435](https://github.com/ttoss/ttoss/issues/435)) ([4e6ea74](https://github.com/ttoss/ttoss/commit/4e6ea74fbf646df3f677221ebad78becca2c26d4))

## [1.31.2](https://github.com/ttoss/ttoss/compare/carlin@1.31.1...carlin@1.31.2) (2023-11-23)

**Note:** Version bump only for package carlin

## [1.31.1](https://github.com/ttoss/ttoss/compare/carlin@1.31.0...carlin@1.31.1) (2023-10-19)

**Note:** Version bump only for package carlin

# 1.31.0 (2023-10-10)

### Features

- forgot password working ([#412](https://github.com/ttoss/ttoss/issues/412)) ([0fbe416](https://github.com/ttoss/ttoss/commit/0fbe416da19d65f72fa572fe949128b60002ed4b))

## [1.30.2](https://github.com/ttoss/ttoss/compare/carlin@1.30.1...carlin@1.30.2) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

## [1.30.1](https://github.com/ttoss/ttoss/compare/carlin@1.30.0...carlin@1.30.1) (2023-08-11)

### Bug Fixes

- limit stackName length ([#402](https://github.com/ttoss/ttoss/issues/402)) ([11dc8e5](https://github.com/ttoss/ttoss/commit/11dc8e56a128f74c26ecbfee17d64ea6dd64f087))

# [1.30.0](https://github.com/ttoss/ttoss/compare/carlin@1.29.6...carlin@1.30.0) (2023-08-03)

### Features

- added a button to close react notifications modal ([#400](https://github.com/ttoss/ttoss/issues/400)) ([a7ef922](https://github.com/ttoss/ttoss/commit/a7ef922d5d514f6fe989539ae550997302f04874))

## [1.29.6](https://github.com/ttoss/ttoss/compare/carlin@1.29.5...carlin@1.29.6) (2023-07-13)

**Note:** Version bump only for package carlin

## [1.29.5](https://github.com/ttoss/ttoss/compare/carlin@1.29.4...carlin@1.29.5) (2023-06-19)

**Note:** Version bump only for package carlin

## [1.29.4](https://github.com/ttoss/ttoss/compare/carlin@1.29.3...carlin@1.29.4) (2023-06-12)

### Bug Fixes

- add repository to pacakge json ([8105c0a](https://github.com/ttoss/ttoss/commit/8105c0a0cf0d3b3de4a118f29014c2b5eb082d07))

## [1.29.3](https://github.com/ttoss/carlin/compare/carlin@1.29.2...carlin@1.29.3) (2023-06-12)

**Note:** Version bump only for package carlin

## [1.29.2](https://github.com/ttoss/carlin/compare/carlin@1.29.1...carlin@1.29.2) (2023-06-02)

**Note:** Version bump only for package carlin

## 1.29.1 (2023-05-23)

### Bug Fixes

- no matching export SelectProps ([#348](https://github.com/ttoss/carlin/issues/348)) ([8c1c279](https://github.com/ttoss/carlin/commit/8c1c279f4715a8520a2a5448c09e7d107e2f7293))

# [1.29.0](https://github.com/ttoss/carlin/compare/carlin@1.28.2...carlin@1.29.0) (2023-05-09)

### Bug Fixes

- carlin tests cache ([4ea990e](https://github.com/ttoss/carlin/commit/4ea990e632a166c7d7b7835cc76cfb7e0d532428))
- carlin tests cache environment ([e772975](https://github.com/ttoss/carlin/commit/e7729759ef9d4bfd27957c192304345e4057b01b))
- remove broken tests ([ecf765f](https://github.com/ttoss/carlin/commit/ecf765f554c6f59445e3797b99008a898606ced2))

### Features

- add deploy vercel on carlin ([#336](https://github.com/ttoss/carlin/issues/336)) ([9ca2994](https://github.com/ttoss/carlin/commit/9ca2994ba1a1050028254c48e22c3fb1a41a086d))

## [1.28.2](https://github.com/ttoss/carlin/compare/carlin@1.28.1...carlin@1.28.2) (2023-05-08)

**Note:** Version bump only for package carlin

## [1.28.1](https://github.com/ttoss/carlin/compare/carlin@1.28.0...carlin@1.28.1) (2023-05-06)

**Note:** Version bump only for package carlin

# [1.28.0](https://github.com/ttoss/carlin/compare/carlin@1.27.1...carlin@1.28.0) (2023-04-28)

### Features

- add retain to critical resources ([#312](https://github.com/ttoss/carlin/issues/312)) ([288e9de](https://github.com/ttoss/carlin/commit/288e9de4021f7b8109487e593d5a55c8f4798b92))

## [1.27.1](https://github.com/ttoss/carlin/compare/carlin@1.27.0...carlin@1.27.1) (2023-04-26)

### Bug Fixes

- cloudfront access denied ([#306](https://github.com/ttoss/carlin/issues/306)) ([8925bfc](https://github.com/ttoss/carlin/commit/8925bfc3145ee77534672bc7aac98c93d45916e2))

# [1.27.0](https://github.com/ttoss/carlin/compare/carlin@1.26.9...carlin@1.27.0) (2023-04-25)

### Features

- migrate from OAI to OAC ([#297](https://github.com/ttoss/carlin/issues/297)) ([f3bba2e](https://github.com/ttoss/carlin/commit/f3bba2ece3c8219ea1bab5c845c929ca3a7aaa23))

## [1.26.9](https://github.com/ttoss/carlin/compare/carlin@1.26.8...carlin@1.26.9) (2023-04-21)

**Note:** Version bump only for package carlin

## [1.26.8](https://github.com/ttoss/carlin/compare/carlin@1.26.7...carlin@1.26.8) (2023-04-18)

**Note:** Version bump only for package carlin

## 1.26.7 (2023-04-16)

**Note:** Version bump only for package carlin

## [1.26.6](https://github.com/ttoss/carlin/compare/carlin@1.26.5...carlin@1.26.6) (2023-04-05)

**Note:** Version bump only for package carlin

## [1.26.5](https://github.com/ttoss/carlin/compare/carlin@1.26.4...carlin@1.26.5) (2023-04-05)

**Note:** Version bump only for package carlin

## [1.26.4](https://github.com/ttoss/carlin/compare/carlin@1.26.3...carlin@1.26.4) (2023-04-03)

**Note:** Version bump only for package carlin

## [1.26.3](https://github.com/ttoss/carlin/compare/carlin@1.26.2...carlin@1.26.3) (2023-03-26)

**Note:** Version bump only for package carlin

## [1.26.2](https://github.com/ttoss/carlin/compare/carlin@1.26.1...carlin@1.26.2) (2023-03-22)

### Bug Fixes

- add type button as default ([#252](https://github.com/ttoss/carlin/issues/252)) ([6429e7c](https://github.com/ttoss/carlin/commit/6429e7c30e286a98316de9b109129c1b094f6680))

## [1.26.1](https://github.com/ttoss/carlin/compare/carlin@1.26.0...carlin@1.26.1) (2023-03-21)

**Note:** Version bump only for package carlin

# [1.26.0](https://github.com/ttoss/carlin/compare/carlin@1.25.0...carlin@1.26.0) (2023-03-20)

### Features

- add bruttal theme icons ([#249](https://github.com/ttoss/carlin/issues/249)) ([df3d245](https://github.com/ttoss/carlin/commit/df3d245901ea806b847bcce4af627c2c94fa12b3))

# [1.25.0](https://github.com/ttoss/carlin/compare/carlin@1.24.2...carlin@1.25.0) (2023-03-19)

### Features

- improve i18n ([#248](https://github.com/ttoss/carlin/issues/248)) ([ac8629d](https://github.com/ttoss/carlin/commit/ac8629d24c83076aa39f8bff5188ee74e1a4de9d))

## [1.24.2](https://github.com/ttoss/carlin/compare/carlin@1.24.1...carlin@1.24.2) (2023-03-16)

**Note:** Version bump only for package carlin

## [1.24.1](https://github.com/ttoss/carlin/compare/carlin@1.24.0...carlin@1.24.1) (2023-03-07)

### Bug Fixes

- **@ttoss/cloud-auth:** retain user pool ([#229](https://github.com/ttoss/carlin/issues/229)) ([82c454c](https://github.com/ttoss/carlin/commit/82c454c75baffea045b2a9d26e713e93d8da12f6))

# [1.24.0](https://github.com/ttoss/carlin/compare/carlin@1.23.5...carlin@1.24.0) (2023-03-05)

### Features

- improve appsync api ([#225](https://github.com/ttoss/carlin/issues/225)) ([ded9624](https://github.com/ttoss/carlin/commit/ded96245b181e546e1bb66a612d1e6cb0768b1e3))

## [1.23.5](https://github.com/ttoss/carlin/compare/carlin@1.23.4...carlin@1.23.5) (2023-02-26)

### Bug Fixes

- update carlin output ([#215](https://github.com/ttoss/carlin/issues/215)) ([f7a9c24](https://github.com/ttoss/carlin/commit/f7a9c248042e680120dd3c01efe984b59adcf947))

## [1.23.4](https://github.com/ttoss/carlin/compare/carlin@1.23.3...carlin@1.23.4) (2023-02-23)

### Bug Fixes

- radio reset checked ([#210](https://github.com/ttoss/carlin/issues/210)) ([7ccfaa1](https://github.com/ttoss/carlin/commit/7ccfaa12cbcd0ed9a666348a5faaa79629c727fd))

## [1.23.3](https://github.com/ttoss/carlin/compare/carlin@1.23.2...carlin@1.23.3) (2023-02-19)

**Note:** Version bump only for package carlin

## [1.23.2](https://github.com/ttoss/carlin/compare/carlin@1.23.1...carlin@1.23.2) (2023-02-15)

**Note:** Version bump only for package carlin

## [1.23.1](https://github.com/ttoss/carlin/compare/carlin@1.23.0...carlin@1.23.1) (2023-02-08)

**Note:** Version bump only for package carlin

# [1.23.0](https://github.com/ttoss/carlin/compare/carlin@1.22.1...carlin@1.23.0) (2023-02-02)

### Features

- container ([#175](https://github.com/ttoss/carlin/issues/175)) ([6ce60e7](https://github.com/ttoss/carlin/commit/6ce60e7618818ca479d70ee1ee42cb2f02ca57b4))

## [1.22.1](https://github.com/ttoss/carlin/compare/carlin@1.22.0...carlin@1.22.1) (2023-01-28)

### Bug Fixes

- add user pool config ([#168](https://github.com/ttoss/carlin/issues/168)) ([edb0911](https://github.com/ttoss/carlin/commit/edb0911817d2362a7f9f120f8eccf021427cda73))

# [1.22.0](https://github.com/ttoss/carlin/compare/carlin@1.21.4...carlin@1.22.0) (2023-01-11)

### Features

- task 445/improve cloud auth pedro arantes ([#148](https://github.com/ttoss/carlin/issues/148)) ([e019266](https://github.com/ttoss/carlin/commit/e0192663adf6b5a2a82eb0743827dba5ac72f85f))

## [1.21.4](https://github.com/ttoss/carlin/compare/carlin@1.21.3...carlin@1.21.4) (2023-01-01)

**Note:** Version bump only for package carlin

## [1.21.3](https://github.com/ttoss/carlin/compare/carlin@1.21.2...carlin@1.21.3) (2022-12-30)

### Bug Fixes

- deploy package type module error ([#135](https://github.com/ttoss/carlin/issues/135)) ([11608f7](https://github.com/ttoss/carlin/commit/11608f7a79a6cdd62732d2a3f73e09c83033fe03))

## [1.21.2](https://github.com/ttoss/carlin/compare/carlin@1.21.1...carlin@1.21.2) (2022-12-30)

**Note:** Version bump only for package carlin

## [1.21.1](https://github.com/ttoss/carlin/compare/carlin@1.21.0...carlin@1.21.1) (2022-12-24)

**Note:** Version bump only for package carlin

# [1.21.0](https://github.com/ttoss/carlin/compare/carlin@1.20.3...carlin@1.21.0) (2022-12-19)

### Features

- add cloud auth ([#103](https://github.com/ttoss/carlin/issues/103)) ([eba9df0](https://github.com/ttoss/carlin/commit/eba9df065563c65db711e5615b54a08b28e645c1))

## [1.20.3](https://github.com/ttoss/carlin/compare/carlin@1.20.2...carlin@1.20.3) (2022-12-17)

### Bug Fixes

- access public ([0f75b43](https://github.com/ttoss/carlin/commit/0f75b43397129880f362a9fa237a3bcf079ef943))

## [1.20.2](https://github.com/ttoss/carlin/compare/carlin@1.20.1...carlin@1.20.2) (2022-12-16)

**Note:** Version bump only for package carlin

## [1.20.1](https://github.com/ttoss/carlin/compare/carlin@1.20.0...carlin@1.20.1) (2022-12-10)

### Bug Fixes

- import lambda layer on appsync-api package ([#76](https://github.com/ttoss/carlin/issues/76)) ([d21810f](https://github.com/ttoss/carlin/commit/d21810f8771c4add9b2149ff771ff878b34848bd))

# [1.20.0](https://github.com/ttoss/carlin/compare/carlin@1.19.14...carlin@1.20.0) (2022-12-10)

### Features

- appsync-api ([#75](https://github.com/ttoss/carlin/issues/75)) ([1248b34](https://github.com/ttoss/carlin/commit/1248b345dc2014942bda34b412c46e2a00d078e2))

## 1.19.14 (2022-11-29)

**Note:** Version bump only for package carlin

## [1.19.13](https://github.com/ttoss/carlin/compare/carlin@1.19.12...carlin@1.19.13) (2022-11-29)

**Note:** Version bump only for package carlin

## [1.19.12](https://github.com/ttoss/carlin/compare/carlin@1.19.11...carlin@1.19.12) (2022-10-17)

### Bug Fixes

- **carlin:** republish carlin ([726e8ed](https://github.com/ttoss/carlin/commit/726e8ed0e022513b5fb034351ec25bfbed7e4109))

## [1.19.11](https://github.com/ttoss/carlin/compare/carlin@1.19.9...carlin@1.19.11) (2022-10-08)

**Note:** Version bump only for package carlin

## [1.19.10](https://github.com/ttoss/carlin/compare/carlin@1.19.9...carlin@1.19.10) (2022-10-08)

**Note:** Version bump only for package carlin

## [1.19.9](https://github.com/ttoss/carlin/compare/carlin@1.19.8...carlin@1.19.9) (2022-10-06)

**Note:** Version bump only for package carlin

## [1.19.8](https://github.com/ttoss/carlin/compare/carlin@1.19.7...carlin@1.19.8) (2022-10-05)

**Note:** Version bump only for package carlin

## [1.19.7](https://github.com/ttoss/carlin/compare/carlin@1.19.6...carlin@1.19.7) (2022-09-26)

### Bug Fixes

- automatic update monorepo ([#43](https://github.com/ttoss/carlin/issues/43)) ([252ae2e](https://github.com/ttoss/carlin/commit/252ae2e8a12a4e0086c8cb34686c0d7d2e5c93aa))

## [1.19.6](https://github.com/ttoss/carlin/compare/carlin@1.19.5...carlin@1.19.6) (2022-09-20)

**Note:** Version bump only for package carlin

## [1.19.5](https://github.com/ttoss/carlin/compare/carlin@1.19.4...carlin@1.19.5) (2022-09-19)

**Note:** Version bump only for package carlin

## [1.19.4](https://github.com/ttoss/carlin/compare/carlin@1.19.3...carlin@1.19.4) (2022-09-12)

### Bug Fixes

- builds ([968c82b](https://github.com/ttoss/carlin/commit/968c82bbeccb598978c3dfdd34ae78f9deeebcb9))
- **carlin:** tests random words ([7937ae1](https://github.com/ttoss/carlin/commit/7937ae126a62d7e59c6128d468f1a4590186b71b))

## [1.19.3](https://github.com/ttoss/carlin/compare/carlin@1.19.2...carlin@1.19.3) (2022-08-07)

**Note:** Version bump only for package carlin

## 1.19.2 (2022-07-22)

### Bug Fixes

- frozen lock file on CI ([#22](https://github.com/ttoss/carlin/issues/22)) ([499fca0](https://github.com/ttoss/carlin/commit/499fca0fd2ae6fcc8a955bf4ce4d0926929e57e6))

## 1.19.1 (2022-07-21)

### Bug Fixes

- carlin template and update docs ([#21](https://github.com/ttoss/carlin/issues/21)) ([45a31a9](https://github.com/ttoss/carlin/commit/45a31a9ce4740a2a3e606c34e83f0641fcac1f50))

# 1.17.0 (2022-07-12)

## 1.16.5 (2022-06-29)

## 1.16.3 (2022-06-28)

### Bug Fixes

- build carlin ([6996969](https://github.com/ttoss/carlin/commit/6996969e5aa1222a3c6f241ad5094a4045ffc25c))

## 1.16.2 (2022-06-28)

### Bug Fixes

- change carlin cicd folder name ([aa42149](https://github.com/ttoss/carlin/commit/aa421495de4e66c292f100a7c21bc32ed88e1b23))

## 1.16.1 (2022-06-27)

### Bug Fixes

- carlin eslint command ([e17447e](https://github.com/ttoss/carlin/commit/e17447ea0eb6e8554c76635eba00e95ea4e5f632))

## [1.19.1](https://github.com/ttoss/carlin/compare/v1.19.0...v1.19.1) (2022-07-21)

### Bug Fixes

- carlin template and update docs ([#21](https://github.com/ttoss/carlin/issues/21)) ([45a31a9](https://github.com/ttoss/carlin/commit/45a31a9ce4740a2a3e606c34e83f0641fcac1f50))

# [1.17.0](https://github.com/ttoss/carlin/compare/v1.16.5...v1.17.0) (2022-07-12)

**Note:** Version bump only for package carlin

## [1.16.5](https://github.com/ttoss/carlin/compare/v1.16.4...v1.16.5) (2022-06-29)

**Note:** Version bump only for package carlin

## [1.16.3](https://github.com/ttoss/carlin/compare/v1.16.2...v1.16.3) (2022-06-28)

### Bug Fixes

- build carlin ([6996969](https://github.com/ttoss/carlin/commit/6996969e5aa1222a3c6f241ad5094a4045ffc25c))

## [1.16.2](https://github.com/ttoss/carlin/compare/v1.16.1...v1.16.2) (2022-06-28)

### Bug Fixes

- change carlin cicd folder name ([aa42149](https://github.com/ttoss/carlin/commit/aa421495de4e66c292f100a7c21bc32ed88e1b23))

## [1.16.1](https://github.com/ttoss/carlin/compare/v1.16.0...v1.16.1) (2022-06-27)

### Bug Fixes

- carlin eslint command ([e17447e](https://github.com/ttoss/carlin/commit/e17447ea0eb6e8554c76635eba00e95ea4e5f632))

## [0.22.3](https://github.com/ttoss/carlin/compare/v0.22.2...v0.22.3) (2022-06-02)

### Bug Fixes

- pr pipeline ([#61](https://github.com/ttoss/carlin/issues/61)) ([0b25431](https://github.com/ttoss/carlin/commit/0b25431014f191195c032be780fc1cfd05b61d2c))

## [0.22.2](https://github.com/ttoss/carlin/compare/v0.22.1...v0.22.2) (2022-05-22)

### Bug Fixes

- subfolders redirect ([#60](https://github.com/ttoss/carlin/issues/60)) ([92de986](https://github.com/ttoss/carlin/commit/92de986cfdfc3dfa72a7f0a784867d83e2759f93))

## [0.22.1](https://github.com/ttoss/carlin/compare/v0.22.0...v0.22.1) (2022-05-21)

### Bug Fixes

- handle pr branch not exists ([#58](https://github.com/ttoss/carlin/issues/58)) ([39e8517](https://github.com/ttoss/carlin/commit/39e85171f6f1245bdd8cfabb9f35af28b347642c))

# [0.22.0](https://github.com/ttoss/carlin/compare/v0.21.8...v0.22.0) (2022-05-07)

### Features

- update jest and create generate env ([#55](https://github.com/ttoss/carlin/issues/55)) ([500452c](https://github.com/ttoss/carlin/commit/500452c4eccce964e61bf1e8c9cd161879df0b7d))

## [0.21.8](https://github.com/ttoss/carlin/compare/v0.21.7...v0.21.8) (2022-05-06)

### Bug Fixes

- lambda layer dependencies ([#54](https://github.com/ttoss/carlin/issues/54)) ([560f1ab](https://github.com/ttoss/carlin/commit/560f1abcd994de948dd7ed793ef5c6514f361805))

## [0.21.7](https://github.com/ttoss/carlin/compare/v0.21.6...v0.21.7) (2022-04-28)

**Note:** Version bump only for package carlin

## [0.21.6](https://github.com/ttoss/carlin/compare/v0.21.5...v0.21.6) (2022-04-27)

**Note:** Version bump only for package carlin

## [0.21.5](https://github.com/ttoss/carlin/compare/v0.21.4...v0.21.5) (2022-04-27)

**Note:** Version bump only for package carlin

## [0.21.4](https://github.com/ttoss/carlin/compare/v0.21.3...v0.21.4) (2022-04-27)

### Bug Fixes

- cicd Dockerfile commands ([6d1e67d](https://github.com/ttoss/carlin/commit/6d1e67d00d88adcb9a8a3adaea4036a6d424746b))
- nodejs version ([#51](https://github.com/ttoss/carlin/issues/51)) ([3c536ae](https://github.com/ttoss/carlin/commit/3c536aee7d539b8f1da26f5190da93442e9721df))
- ubuntu image dockerfile ([e5a0604](https://github.com/ttoss/carlin/commit/e5a06044e91f0d728d855acbf06098a37421f8b2))
- update ubuntu image dockerfile ([b45df3f](https://github.com/ttoss/carlin/commit/b45df3f8ce4ef33ca1ce9bbbf8181a14aa5413c3))

## [0.21.3](https://github.com/ttoss/carlin/compare/v0.21.2...v0.21.3) (2022-04-27)

### Bug Fixes

- update nodejs version ([#49](https://github.com/ttoss/carlin/issues/49)) ([0c053b9](https://github.com/ttoss/carlin/commit/0c053b96b166fc8664d957c974310bc9503ab9fa))

## [0.21.2](https://github.com/ttoss/carlin/compare/v0.21.1...v0.21.2) (2022-03-10)

**Note:** Version bump only for package carlin

## [0.21.1](https://github.com/ttoss/carlin/compare/v0.21.0...v0.21.1) (2022-03-10)

### Bug Fixes

- closed-pr pipeline commands ([#47](https://github.com/ttoss/carlin/issues/47)) ([3eec7f1](https://github.com/ttoss/carlin/commit/3eec7f1ef81e5972c551f793cc4d5ab0b399b200))

# [0.21.0](https://github.com/ttoss/carlin/compare/v0.20.5...v0.21.0) (2022-03-09)

### Features

- add repository image updater ([#45](https://github.com/ttoss/carlin/issues/45)) ([cbcbdea](https://github.com/ttoss/carlin/commit/cbcbdea7f08885dcfe833c637612472236d93b38))

## [0.20.5](https://github.com/ttoss/carlin/compare/v0.20.4...v0.20.5) (2022-02-24)

### Bug Fixes

- case error ([#43](https://github.com/ttoss/carlin/issues/43)) ([95be09c](https://github.com/ttoss/carlin/commit/95be09cfe3e0f15b6b22dc37267cb43b1f58e9a0))

## [0.20.4](https://github.com/ttoss/carlin/compare/v0.20.3...v0.20.4) (2022-02-24)

**Note:** Version bump only for package carlin

## [0.20.3](https://github.com/ttoss/carlin/compare/v0.20.2...v0.20.3) (2022-02-23)

### Bug Fixes

- remove Date.now mock ([9661fae](https://github.com/ttoss/carlin/commit/9661fae404dbcd00f5827228d98138bc4d6747c3))
- remove Lambda@Edge" ([#38](https://github.com/ttoss/carlin/issues/38)) ([12a0e8c](https://github.com/ttoss/carlin/commit/12a0e8c6690feb73bea3ae561d0837d95242e58d))
- tests fs mocks ([a00350a](https://github.com/ttoss/carlin/commit/a00350a68886236f9f438968b871ec6f784c189a))

## [0.20.2](https://github.com/ttoss/carlin/compare/v0.20.1...v0.20.2) (2022-02-01)

### Bug Fixes

- update actions iam ([0fe5300](https://github.com/ttoss/carlin/commit/0fe53000c541d56e9d410853551bacbcb326a92c))

## [0.20.1](https://github.com/ttoss/carlin/compare/v0.20.0...v0.20.1) (2022-02-01)

### Bug Fixes

- update actions iam ([4ff073f](https://github.com/ttoss/carlin/commit/4ff073f6067ca20994c9af892d0c4aa62c2c2b90))
- update actions iam ([b5dd158](https://github.com/ttoss/carlin/commit/b5dd158ec992720e33b1c98baff495962a9e3481))

# [0.20.0](https://github.com/ttoss/carlin/compare/v0.19.17...v0.20.0) (2022-02-01)

### Bug Fixes

- update cloudfront protocol ([13678cd](https://github.com/ttoss/carlin/commit/13678cd3551924aa47d72ec322ea3d8c0e0502bc))

### Features

- add tags to ecs report ([d0bf69d](https://github.com/ttoss/carlin/commit/d0bf69d82a737053a539356d8ba7afba966dacc3))

## [0.19.17](https://github.com/ttoss/carlin/compare/v0.19.16...v0.19.17) (2022-01-24)

### Bug Fixes

- pipelines commands ([1c01d40](https://github.com/ttoss/carlin/commit/1c01d4077ae6fc9fc1ab6a565c0d08b50a575664))

## [0.19.16](https://github.com/ttoss/carlin/compare/v0.19.15...v0.19.16) (2022-01-04)

### Bug Fixes

- add set -e to cicd pipelines ([95ba9a7](https://github.com/ttoss/carlin/commit/95ba9a7317e02a8e60b579a6f50132ef7629c1f8))

## [0.19.15](https://github.com/ttoss/carlin/compare/v0.19.14...v0.19.15) (2021-12-23)

### Bug Fixes

- improve cicd docs ([3265dbc](https://github.com/ttoss/carlin/commit/3265dbc9a353cdd176aa6d79b2adb638db30931a))

## [0.19.14](https://github.com/ttoss/carlin/compare/v0.19.9...v0.19.14) (2021-12-09)

### Bug Fixes

- issue [#34](https://github.com/ttoss/carlin/issues/34) cloudfront default root object ([#33](https://github.com/ttoss/carlin/issues/33)) ([33b9fbb](https://github.com/ttoss/carlin/commit/33b9fbb08b2a4814e8fc2a36b442533eb96019c9))
- issue [#35](https://github.com/ttoss/carlin/issues/35) ([#36](https://github.com/ttoss/carlin/issues/36)) ([4386ad0](https://github.com/ttoss/carlin/commit/4386ad08120c6f1b995d9cbe70ed8d605b6ca895)), closes [#34](https://github.com/ttoss/carlin/issues/34)

## [0.19.9](https://github.com/ttoss/carlin/compare/v0.19.8...v0.19.9) (2021-09-28)

### Bug Fixes

- website deploy configuration ([b46c373](https://github.com/ttoss/carlin/commit/b46c3730b41d7cd37d9051534db5e959cf045418))

## [0.19.8](https://github.com/ttoss/carlin/compare/v0.19.7...v0.19.8) (2021-09-24)

### Bug Fixes

- pipelines ([0b266c4](https://github.com/ttoss/carlin/commit/0b266c4553aa6b921fdbc83273321005e4439b77))

## [0.19.7](https://github.com/ttoss/carlin/compare/v0.19.6...v0.19.7) (2021-09-23)

### Bug Fixes

- github pipelines ([#30](https://github.com/ttoss/carlin/issues/30)) ([f112b63](https://github.com/ttoss/carlin/commit/f112b631995b38ea193af269eb2436d3d54eb8d3))

## [0.19.6](https://github.com/ttoss/carlin/compare/v0.19.5...v0.19.6) (2021-09-18)

### Bug Fixes

- pipeline bucket object duplication ([3090748](https://github.com/ttoss/carlin/commit/3090748258818af3c5ca8a38a1c65c0fc1b21760))

## [0.19.5](https://github.com/ttoss/carlin/compare/v0.19.4...v0.19.5) (2021-09-17)

### Bug Fixes

- logs url ([0651cf8](https://github.com/ttoss/carlin/commit/0651cf860067c3563031008bff1afb912b8f65be))

## [0.19.4](https://github.com/ttoss/carlin/compare/v0.19.3...v0.19.4) (2021-09-16)

### Bug Fixes

- main tag report ([2a47c1c](https://github.com/ttoss/carlin/commit/2a47c1c03e4b60f59141e032b6dc083a9b019b06))

## [0.19.3](https://github.com/ttoss/carlin/compare/v0.19.2...v0.19.3) (2021-09-16)

### Bug Fixes

- main pipeline loop ([0fa7b44](https://github.com/ttoss/carlin/commit/0fa7b44504248904f570ed2aa1eb3e6e09bf062f))
- stop main if tag found ([cd5d4b7](https://github.com/ttoss/carlin/commit/cd5d4b7e986716313a714544e1aa2c5c682560ec))

## [0.19.2](https://github.com/ttoss/carlin/compare/v0.19.1...v0.19.2) (2021-09-16)

**Note:** Version bump only for package carlin

## [0.19.1](https://github.com/ttoss/carlin/compare/v0.19.0...v0.19.1) (2021-09-16)

**Note:** Version bump only for package carlin

# [0.19.0](https://github.com/ttoss/carlin/compare/v0.18.0...v0.19.0) (2021-09-16)

### Bug Fixes

- repository update ([303344d](https://github.com/ttoss/carlin/commit/303344d0c2aba2291c624d8c3fd1e7ca07fbf3b6))

### Features

- change slack message ([d27285c](https://github.com/ttoss/carlin/commit/d27285c939b33f6f1cd5e99142c39d34a93fd278))
- slack first integration ([e00b061](https://github.com/ttoss/carlin/commit/e00b061b52d70c9249bf53bd8d6bdf023410a41d))
- update commands pattern ([88b0444](https://github.com/ttoss/carlin/commit/88b0444d6455a1ad1e1b1749320070087edac1dc))
- update slack message ([dcc4f8a](https://github.com/ttoss/carlin/commit/dcc4f8af35820dea8b9e5eb38176d7f67079a6e1))
- update slack message ([905c07e](https://github.com/ttoss/carlin/commit/905c07e58d18035bb81ce78e3c7d91e61a3351bd))

# [0.18.0](https://github.com/ttoss/carlin/compare/v0.17.4...v0.18.0) (2021-08-13)

### Features

- add csp false ([#29](https://github.com/ttoss/carlin/issues/29)) ([5635347](https://github.com/ttoss/carlin/commit/563534753e27f3fe98c6c3fa1f55bda9def88ff4))

## [0.17.4](https://github.com/ttoss/carlin/compare/v0.17.3...v0.17.4) (2021-06-15)

### Bug Fixes

- tests with CARLIN_ENVIRONMENT ([a7979ef](https://github.com/ttoss/carlin/commit/a7979ef17256042adf7fab373f8968ef87ff1c3e))

## [0.17.3](https://github.com/ttoss/carlin/compare/v0.17.2...v0.17.3) (2021-06-15)

### Bug Fixes

- aws reregion ([647770c](https://github.com/ttoss/carlin/commit/647770c271e9d707c98c182c48d3f5fcc2302d78))

## [0.17.2](https://github.com/ttoss/carlin/compare/v0.17.1...v0.17.2) (2021-06-15)

### Bug Fixes

- update dockerfile commands ([547ff16](https://github.com/ttoss/carlin/commit/547ff1626d5d070f23b326629e07cd74f145d323))

## [0.17.1](https://github.com/ttoss/carlin/compare/v0.17.0...v0.17.1) (2021-06-14)

**Note:** Version bump only for package carlin

# [0.17.0](https://github.com/ttoss/carlin/compare/v0.16.2...v0.17.0) (2021-06-14)

### Bug Fixes

- update jest ([4fd8b40](https://github.com/ttoss/carlin/commit/4fd8b4099193e07c4da4ba859cd5e28e90b3e568))

### Features

- add skip flag ([215dba1](https://github.com/ttoss/carlin/commit/215dba1f9990fad0484b41ca12ad679b661ceb3c))

## [0.16.2](https://github.com/ttoss/carlin/compare/v0.16.1...v0.16.2) (2021-05-22)

**Note:** Version bump only for package carlin

## [0.16.1](https://github.com/ttoss/carlin/compare/v0.16.0...v0.16.1) (2021-05-20)

### Bug Fixes

- ecs logs url ([afd2eaa](https://github.com/ttoss/carlin/commit/afd2eaa91b6d3bbc556514b38f7cabf42ffaec4a))

# [0.16.0](https://github.com/ttoss/carlin/compare/v0.15.6...v0.16.0) (2021-05-20)

### Features

- ecs task report working ([e268483](https://github.com/ttoss/carlin/commit/e26848367ca307fe84fbc1b9e69f3116c5ea45c7))
- upgrade cicd ([a070754](https://github.com/ttoss/carlin/commit/a070754bc8d89d43addf42e92fe72169a71ff274))

## [0.15.6](https://github.com/ttoss/carlin/compare/v0.15.5...v0.15.6) (2021-05-19)

### Bug Fixes

- build website ([60787d7](https://github.com/ttoss/carlin/commit/60787d7fd0c59a5c0bda56be5e32485c9376d246))

## [0.15.5](https://github.com/ttoss/carlin/compare/v0.15.4...v0.15.5) (2021-05-19)

### Bug Fixes

- add deep merge to environments config ([102dc7f](https://github.com/ttoss/carlin/commit/102dc7f64369335e4f407bd5666a2eaf81b23500))

### Features

- add tags to ecs containers ([9288397](https://github.com/ttoss/carlin/commit/92883978079f3fe7423d673580df465c08a6b068))
- improve cicd feedback ([809f488](https://github.com/ttoss/carlin/commit/809f488593e9d5ad115d6ca0697a415649ff41a8))

## [0.15.4](https://github.com/ttoss/carlin/compare/v0.15.3...v0.15.4) (2021-05-14)

### Bug Fixes

- pipelines commands. Update CICD docs ([a22ab66](https://github.com/ttoss/carlin/commit/a22ab6623fde12c910428ebf09df8b0ced2d2f56))

## [0.15.3](https://github.com/ttoss/carlin/compare/v0.15.2...v0.15.3) (2021-05-13)

### Bug Fixes

- npmrc ([f92367a](https://github.com/ttoss/carlin/commit/f92367a630a872b276f22d0acb87792e222f0024))

## [0.15.2](https://github.com/ttoss/carlin/compare/v0.15.1...v0.15.2) (2021-05-13)

### Bug Fixes

- website carlin.ts cicd config ([de1113e](https://github.com/ttoss/carlin/commit/de1113ea0337433ec7e9b072805d9dc7235f294e))

## [0.15.1](https://github.com/ttoss/carlin/compare/v0.15.0...v0.15.1) (2021-05-13)

### Features

- add task environment ([4711e0c](https://github.com/ttoss/carlin/commit/4711e0c55e60b4d095d96667bab85c7a110d19c6))

# [0.15.0](https://github.com/ttoss/carlin/compare/v0.14.2...v0.15.0) (2021-05-13)

### Features

- finished tag pipeline ([a096529](https://github.com/ttoss/carlin/commit/a0965298ffb3617d27caa5b7fcba1d66fe9f99a2))

## [0.14.2](https://github.com/ttoss/carlin/compare/v0.14.0...v0.14.2) (2021-05-12)

### Bug Fixes

- cicd commands ([6b33a38](https://github.com/ttoss/carlin/commit/6b33a38cbb60b2e45fba831f9c0cd1d4664fc945))
- tests ([38e7ee4](https://github.com/ttoss/carlin/commit/38e7ee44fd6b333773eb2c6fb5a436fa5a04c8c0))

### Features

- cicd ([#27](https://github.com/ttoss/carlin/issues/27)) ([acc4039](https://github.com/ttoss/carlin/commit/acc40396f8267126fd860893f800fa63a8c882cc))
- creating tag pipeline ([6908e72](https://github.com/ttoss/carlin/commit/6908e725e088185e86ed86e19ce2a47745272206))
- ignore draft pr ([7f08e38](https://github.com/ttoss/carlin/commit/7f08e388f1c4305c8ec6aa90cdbf39b7d13a930e))
- improve tests ([961b0f7](https://github.com/ttoss/carlin/commit/961b0f7cd9af6e14d816c22b60de0f7676992ced))
- update packages ([74fa500](https://github.com/ttoss/carlin/commit/74fa50082f61596e5cae62c89c5678fe789e09c3))
- update staging commands ([7a6b553](https://github.com/ttoss/carlin/commit/7a6b553590f958b8e17957cdddfcccef3cd4f321))

## [0.14.1](https://github.com/ttoss/carlin/compare/v0.14.0...v0.14.1) (2021-05-12)

### Bug Fixes

- cicd commands ([6b33a38](https://github.com/ttoss/carlin/commit/6b33a38cbb60b2e45fba831f9c0cd1d4664fc945))
- tests ([38e7ee4](https://github.com/ttoss/carlin/commit/38e7ee44fd6b333773eb2c6fb5a436fa5a04c8c0))

### Features

- cicd ([#27](https://github.com/ttoss/carlin/issues/27)) ([acc4039](https://github.com/ttoss/carlin/commit/acc40396f8267126fd860893f800fa63a8c882cc))
- creating tag pipeline ([6908e72](https://github.com/ttoss/carlin/commit/6908e725e088185e86ed86e19ce2a47745272206))
- ignore draft pr ([7f08e38](https://github.com/ttoss/carlin/commit/7f08e388f1c4305c8ec6aa90cdbf39b7d13a930e))
- improve tests ([961b0f7](https://github.com/ttoss/carlin/commit/961b0f7cd9af6e14d816c22b60de0f7676992ced))
- update staging commands ([7a6b553](https://github.com/ttoss/carlin/commit/7a6b553590f958b8e17957cdddfcccef3cd4f321))

# [0.14.0](https://github.com/ttoss/carlin/compare/v0.13.4...v0.14.0) (2021-04-08)

### Features

- deploy lambda image first implementation ([27702e1](https://github.com/ttoss/carlin/commit/27702e1253b83d6d794713bd4603b73304cd121d))
- first implementation of lambda image done, but not finished yet ([81562ea](https://github.com/ttoss/carlin/commit/81562ea795f217de4d4221a843e308755b9c7c96))

## [0.13.4](https://github.com/ttoss/carlin/compare/v0.13.3...v0.13.4) (2021-03-22)

### Bug Fixes

- remove noEnv and add typescript to dependencies ([aacde98](https://github.com/ttoss/carlin/commit/aacde989037a82dff7b951cfc9e71fbb4ae890b1))

## [0.13.3](https://github.com/ttoss/carlin/compare/v0.13.2...v0.13.3) (2021-03-07)

### Bug Fixes

- deploy static-app lambdaedge function limit ([db03725](https://github.com/ttoss/carlin/commit/db03725705858fbc6edbfad3106b752b1f4a55c8))

## [0.13.2](https://github.com/ttoss/carlin/compare/v0.13.1...v0.13.2) (2021-03-04)

### Bug Fixes

- s3 windows upload ([86f785f](https://github.com/ttoss/carlin/commit/86f785f4a609689e7683678ff815971351ec51aa))

## [0.13.1](https://github.com/ttoss/carlin/compare/v0.13.0...v0.13.1) (2021-03-01)

### Bug Fixes

- fixes [#26](https://github.com/ttoss/carlin/issues/26) ([c04ec9d](https://github.com/ttoss/carlin/commit/c04ec9da731ed22aa9ad63c7601c0141d5e98237))

# [0.13.0](https://github.com/ttoss/carlin/compare/v0.12.6...v0.13.0) (2021-03-01)

### Features

- add lambda layer ([#25](https://github.com/ttoss/carlin/issues/25)) ([d5f68ea](https://github.com/ttoss/carlin/commit/d5f68eaec44b9f7b4f7ae4a2d854c1d27b31588e))

## [0.12.6](https://github.com/ttoss/carlin/compare/v0.12.5...v0.12.6) (2021-02-26)

### Features

- add headers to lambda@edge request origin only ([477a278](https://github.com/ttoss/carlin/commit/477a278a706134e3d6fe502c9674001570e0a348))

## [0.12.5](https://github.com/ttoss/carlin/compare/v0.12.4...v0.12.5) (2021-02-25)

### Bug Fixes

- add prettier ([e4d13f5](https://github.com/ttoss/carlin/commit/e4d13f508d3703fffa4cc42dab30bda3c6a8dae7))

## [0.12.4](https://github.com/ttoss/carlin/compare/v0.12.3...v0.12.4) (2021-02-24)

### Bug Fixes

- fixes [#24](https://github.com/ttoss/carlin/issues/24) ([cb076f9](https://github.com/ttoss/carlin/commit/cb076f9a667bbc69382930a76884234c33e3f26c))

## [0.12.3](https://github.com/ttoss/carlin/compare/v0.12.2...v0.12.3) (2021-02-22)

### Bug Fixes

- fixes [#23](https://github.com/ttoss/carlin/issues/23) ([b49e39e](https://github.com/ttoss/carlin/commit/b49e39e3f3b8ad41f835bbe8188cffd39471bd2d))

## [0.12.2](https://github.com/ttoss/carlin/compare/v0.12.1...v0.12.2) (2021-02-22)

### Bug Fixes

- fixes [#22](https://github.com/ttoss/carlin/issues/22) ([bfad6e1](https://github.com/ttoss/carlin/commit/bfad6e1e6a2a2117baf61cfac34bc05be5d19d7f))

## [0.12.1](https://github.com/ttoss/carlin/compare/v0.12.0...v0.12.1) (2021-02-11)

### Bug Fixes

- tests ([77875b9](https://github.com/ttoss/carlin/commit/77875b956dfa461fb8920c6168e4916d2314102e))

# [0.12.0](https://github.com/ttoss/carlin/compare/v0.11.7...v0.12.0) (2021-02-11)

### Features

- static app improvements and docs ([#21](https://github.com/ttoss/carlin/issues/21)) ([5723688](https://github.com/ttoss/carlin/commit/572368840758ee35e3256847b830dcabc4de327f)), closes [#16](https://github.com/ttoss/carlin/issues/16) [#17](https://github.com/ttoss/carlin/issues/17) [#18](https://github.com/ttoss/carlin/issues/18) [#19](https://github.com/ttoss/carlin/issues/19) [#20](https://github.com/ttoss/carlin/issues/20)

## [0.11.7](https://github.com/ttoss/carlin/compare/v0.11.6...v0.11.7) (2021-02-04)

**Note:** Version bump only for package carlin

## [0.11.6](https://github.com/ttoss/carlin/compare/v0.11.5...v0.11.6) (2021-02-04)

**Note:** Version bump only for package carlin

## [0.11.5](https://github.com/ttoss/carlin/compare/v0.11.4...v0.11.5) (2021-02-03)

### Bug Fixes

- stack name tests ([b7b9464](https://github.com/ttoss/carlin/commit/b7b9464fc8d72c513d996ecffc6f7a7da842832e))

## [0.11.4](https://github.com/ttoss/carlin/compare/v0.11.3...v0.11.4) (2021-02-02)

### Bug Fixes

- issue [#13](https://github.com/ttoss/carlin/issues/13) ([#14](https://github.com/ttoss/carlin/issues/14)) ([f7e6f72](https://github.com/ttoss/carlin/commit/f7e6f72ca2e785f358a447b3c16fdadc80123ab3))

## [0.11.3](https://github.com/ttoss/carlin/compare/v0.11.2...v0.11.3) (2021-02-01)

### Bug Fixes

- issues 10 and 11 ([#12](https://github.com/ttoss/carlin/issues/12)) ([62cda51](https://github.com/ttoss/carlin/commit/62cda5167aa4c67be38b71fa0ec15797ebf8c7ae))

## [0.11.2](https://github.com/ttoss/carlin/compare/v0.11.1...v0.11.2) (2021-01-19)

### Bug Fixes

- issue [#8](https://github.com/ttoss/carlin/issues/8) ([#9](https://github.com/ttoss/carlin/issues/9)) ([217ff41](https://github.com/ttoss/carlin/commit/217ff41e555702732803f30f23621e6befe5344b))

## [0.11.1](https://github.com/ttoss/carlin/compare/v0.11.0...v0.11.1) (2020-12-22)

### Features

- add GTM to all pages ([#7](https://github.com/ttoss/carlin/issues/7)) ([4e8e945](https://github.com/ttoss/carlin/commit/4e8e945095c0c42a28209a248d7d6bc23bd65413))

# [0.11.0](https://github.com/ttoss/carlin/compare/v0.10.3...v0.11.0) (2020-12-20)

**Note:** Version bump only for package carlin

## [0.10.3](https://github.com/ttoss/carlin/compare/v0.10.2...v0.10.3) (2020-12-11)

**Note:** Version bump only for package carlin

## [0.10.2](https://github.com/ttoss/carlin/compare/v0.10.1...v0.10.2) (2020-12-08)

### Bug Fixes

- remove parcel-bundler ([a33d609](https://github.com/ttoss/carlin/commit/a33d6099c26484720abe6c29e6f6576c70a92638))

## [0.10.1](https://github.com/ttoss/carlin/compare/v0.10.0...v0.10.1) (2020-12-08)

### Bug Fixes

- typescript lambda build error ([68707a7](https://github.com/ttoss/carlin/commit/68707a776319a5c286bc196b4ffae760e78516e1))

# [0.10.0](https://github.com/ttoss/carlin/compare/v0.9.0...v0.10.0) (2020-12-06)

### Features

- add versions to static app deployments ([33f9032](https://github.com/ttoss/carlin/commit/33f903277fbe3054ba45d7165e09765e68fcb488))
- remove retention limit from Lambda logs ([881ae21](https://github.com/ttoss/carlin/commit/881ae212ced29b9cdb014745f12b1bb576480a3e))

# [0.9.0](https://github.com/ttoss/carlin/compare/v0.8.0...v0.9.0) (2020-11-15)

### Features

- improve acm and ttls ([19671da](https://github.com/ttoss/carlin/commit/19671daed5c093c4e42af640a9c8c95912fcf4e5))

# [0.8.0](https://github.com/ttoss/carlin/compare/v0.7.3...v0.8.0) (2020-11-13)

### Bug Fixes

- error message ([17a9ab3](https://github.com/ttoss/carlin/commit/17a9ab384d30c0e7b3294308ee93addcbc671f3b))

### Features

- add destroy lambda layer ([2f19610](https://github.com/ttoss/carlin/commit/2f19610c9c2dbb068916cf5c6700a7c3ce0157d2))
- adding lambda layer documentation ([c8dafe7](https://github.com/ttoss/carlin/commit/c8dafe724972ae3e441aaf3113fe5baf21d4e24c))
- deploy lambda layer ([278048a](https://github.com/ttoss/carlin/commit/278048aa3db1fc13c4344503f4b9a2710fdf66a3))
- termination protection ([7e2dcc8](https://github.com/ttoss/carlin/commit/7e2dcc840812858d0b033250a993a77d4cc2a15c))
- upload group of files on s3 ([ea7eaf8](https://github.com/ttoss/carlin/commit/ea7eaf8993467d111211b281f59b152c13028c12))

## [0.7.3](https://github.com/ttoss/carlin/compare/v0.7.2...v0.7.3) (2020-10-18)

### Bug Fixes

- move ts-node register inside ts if statement ([4d6607b](https://github.com/ttoss/carlin/commit/4d6607b8312d5c449e55a3fbcf47d8b94641df6d))

## [0.7.2](https://github.com/ttoss/carlin/compare/v0.7.1...v0.7.2) (2020-10-18)

### Bug Fixes

- ts import and deployCloudformation method ([88752a5](https://github.com/ttoss/carlin/commit/88752a52d2874b1718233e589a00bf25d3c05680))

## [0.7.1](https://github.com/ttoss/carlin/compare/v0.7.0...v0.7.1) (2020-10-18)

**Note:** Version bump only for package carlin

# [0.7.0](https://github.com/ttoss/carlin/compare/v0.6.1...v0.7.0) (2020-10-18)

### Bug Fixes

- allow deploy without init git ([f8e719e](https://github.com/ttoss/carlin/commit/f8e719ea3cc478b234c6c3b50adb21660adea41d))
- remove tags with empty values ([2c057e2](https://github.com/ttoss/carlin/commit/2c057e2dc5cf27da1c9beca5b357bcf71205187c))

### Features

- allow js, ts, json, yml and yaml cloudformation template extensions ([e671daa](https://github.com/ttoss/carlin/commit/e671daa2b6fc2508a52db28d4cb1f90a49d04166))

## [0.6.1](https://github.com/ttoss/carlin/compare/v0.6.0...v0.6.1) (2020-10-05)

### Bug Fixes

- automatically assign cloudfront to true if some options are true ([85e0d35](https://github.com/ttoss/carlin/commit/85e0d35a38a4a86b4ae453dcc1c51c2e9c4fe399))
- update eslint rules ([989e9f9](https://github.com/ttoss/carlin/commit/989e9f9e10c1c864b2b341103e973d0acf543d1c))

# [0.6.0](https://github.com/ttoss/carlin/compare/v0.5.1...v0.6.0) (2020-09-16)

### Features

- add scp to deploy static-app ([f382e1d](https://github.com/ttoss/carlin/commit/f382e1d4a1e9f64e8cd90ce3fe8d79b00915544d))

## [0.5.1](https://github.com/ttoss/carlin/compare/v0.5.0...v0.5.1) (2020-09-10)

### Bug Fixes

- commitling.config.js dir. woff files deploy ([da63b02](https://github.com/ttoss/carlin/commit/da63b026b466e454509273d07e5a9d7e8286f424))

# [0.5.0](https://github.com/ttoss/carlin/compare/v0.4.0...v0.5.0) (2020-09-09)

### Features

- add theme ui. Remove tailwindcss ([7a1c5a2](https://github.com/ttoss/carlin/commit/7a1c5a27d8bc2d43a98b28b1512a6ca783485f75))
- carlin website deploy ([139eb82](https://github.com/ttoss/carlin/commit/139eb82337286c12e6d0717914905538ea5c34a0))
- deploy static app edge working ([da5a284](https://github.com/ttoss/carlin/commit/da5a284731d47e3b12f90e45abe9be90933a4c88))
- docs improvements ([829e9d6](https://github.com/ttoss/carlin/commit/829e9d6ad48111a35be6350f44e09fcfc06837c5))
- more documentation ([abcb6da](https://github.com/ttoss/carlin/commit/abcb6da79afed0989214741c152e3e4264b406bd))

# [0.4.0](https://github.com/ttoss/carlin/compare/v0.3.3...v0.4.0) (2020-08-18)

### Features

- creating new docs ([3691167](https://github.com/ttoss/carlin/commit/36911673ecb104d23875253651a11780a04c0bf2))
- templates ([3bfb81c](https://github.com/ttoss/carlin/commit/3bfb81c5f4e5613765429ccadd0cecc128c16d74))
