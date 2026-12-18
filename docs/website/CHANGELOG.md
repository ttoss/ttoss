# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [17.1.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4017.0.0...%40docs%2Fwebsite%4017.1.0) (2026-12-18)

### Features

- **auth-core:** token revocation endpoint (RFC 7009) ([#1516](https://github.com/ttoss/ttoss/issues/1516)) ([0e4aa91](https://github.com/ttoss/ttoss/commit/0e4aa91edad10f7f88969efe68b9e16ef7a56464))

# [17.0.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4016.0.0...%40docs%2Fwebsite%4017.0.0) (2026-12-09)

- fix(auth-core)!: redeem an authorization code once under concurrent token requests (#1506) ([0e83a7a](https://github.com/ttoss/ttoss/commit/0e83a7ae5eb866ede0ca7f2208068b70558b9e36)), closes [#1506](https://github.com/ttoss/ttoss/issues/1506)

### BREAKING CHANGES

- custom AuthCodeStore implementations must replace get
  and delete with consume(code), which atomically removes the code and
  returns it, or undefined if it is unknown or already redeemed.

# [16.0.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4015.5.0...%40docs%2Fwebsite%4016.0.0) (2026-12-09)

- feat(auth-core)!: verifyjwt enforces exp, nbf, aud, iss and typ; signjwt requires an expiry (#1500) ([dbdb5e4](https://github.com/ttoss/ttoss/commit/dbdb5e4e6b02d7aefd6105bf29781b71c288fd2a)), closes [#1500](https://github.com/ttoss/ttoss/issues/1500)

### BREAKING CHANGES

- verifyJwt, SigningKeySet.verify and the
  @ttoss/http-server-auth jwt strategy require `audience` and `issuer`
  (each may be null to skip the check); SigningKeySet.verify takes
  `{ token, audience, issuer }` instead of a token string; signJwt and
  SigningKeySet.sign require `expiresInSeconds` or a payload `exp`.
  Tokens without `exp` no longer verify.

# 15.5.0 (2026-12-06)

### Features

- **carlin:** put viewer request function imports above the injected helpers ([#1491](https://github.com/ttoss/ttoss/issues/1491)) ([1af4c72](https://github.com/ttoss/ttoss/commit/1af4c72aa4b92c27075e641144a8b12e7e5e84b9))
- **cloud-vpc:** optional NAT instance with an Elastic IP for private-subnet egress ([#1482](https://github.com/ttoss/ttoss/issues/1482)) ([14664d2](https://github.com/ttoss/ttoss/commit/14664d275598baa9eb7d7ab6986325cdd0a8a7e2))

# [15.4.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4015.3.0...%40docs%2Fwebsite%4015.4.0) (2026-12-01)

### Features

- **carlin:** the Lambda build fails when the built code throws while loading ([#1480](https://github.com/ttoss/ttoss/issues/1480)) ([217e56d](https://github.com/ttoss/ttoss/commit/217e56dfe53c14b3b0668343a12012bbade7c06e))

# [15.3.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4015.2.1...%40docs%2Fwebsite%4015.3.0) (2026-11-27)

### Features

- **postgresdb-cli:** drift command, and pin an environment's schema writes to a git branch ([#1472](https://github.com/ttoss/ttoss/issues/1472)) ([30baa88](https://github.com/ttoss/ttoss/commit/30baa88ce5a6a831f7c47f5399709c3b09d0a35a))

## [15.2.1](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4015.2.0...%40docs%2Fwebsite%4015.2.1) (2026-11-25)

**Note:** Version bump only for package @docs/website

# [15.2.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4015.1.2...%40docs%2Fwebsite%4015.2.0) (2026-11-20)

### Features

- **carlin:** add access-logs-retention-days to deploy static-app ([#1466](https://github.com/ttoss/ttoss/issues/1466)) ([a5d3750](https://github.com/ttoss/ttoss/commit/a5d37503d182ca6f764303a4d46401c173da250a))

## [15.1.2](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4015.1.1...%40docs%2Fwebsite%4015.1.2) (2026-11-16)

**Note:** Version bump only for package @docs/website

## [15.1.1](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4015.1.0...%40docs%2Fwebsite%4015.1.1) (2026-11-16)

**Note:** Version bump only for package @docs/website

# [15.1.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4015.0.0...%40docs%2Fwebsite%4015.1.0) (2026-11-13)

### Features

- **auth-core:** asymmetric access tokens (EdDSA/ES256) with a published JWKS and key rotation ([#1453](https://github.com/ttoss/ttoss/issues/1453)) ([5b8235a](https://github.com/ttoss/ttoss/commit/5b8235a2123c633cdb43d7a079f9f1590b188417))

# [15.0.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4014.0.2...%40docs%2Fwebsite%4015.0.0) (2026-11-13)

- fix(auth-core)!: atomic consume for refresh tokens and one-time tokens (#1452) ([8c8021b](https://github.com/ttoss/ttoss/commit/8c8021b803112c58d9b2159d5436f6fbb063c747)), closes [#1452](https://github.com/ttoss/ttoss/issues/1452)

### BREAKING CHANGES

- custom RefreshTokenStore implementations must add consume,
  and OneTimeTokenStore.delete must report whether it removed the row.

## [14.0.2](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4014.0.1...%40docs%2Fwebsite%4014.0.2) (2026-11-11)

**Note:** Version bump only for package @docs/website

## [14.0.1](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4014.0.0...%40docs%2Fwebsite%4014.0.1) (2026-11-10)

**Note:** Version bump only for package @docs/website

# [14.0.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4013.2.0...%40docs%2Fwebsite%4014.0.0) (2026-11-10)

- fix(auth-core)!: redeem a consent approval only with the approver's resume secret (#1435) ([bdd77ba](https://github.com/ttoss/ttoss/commit/bdd77bad4cc6f70847b56d2658ad06abdd57bc5c)), closes [#1435](https://github.com/ttoss/ttoss/issues/1435)

### BREAKING CHANGES

- PendingAuthorizationStore gains approve (record an
  approval only on an unapproved record) and consume (remove and return),
  both atomic, so concurrent approvals or resumes never both succeed.
  PendingAuthorization.approval carries resumeSecretHash. denyConsentRequest
  leaves an approved request alone.

# [13.2.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4013.1.4...%40docs%2Fwebsite%4013.2.0) (2026-11-09)

### Features

- **auth-core:** server-held consent requests bound to what the user saw ([#1434](https://github.com/ttoss/ttoss/issues/1434)) ([ec33e11](https://github.com/ttoss/ttoss/commit/ec33e1130c622e25827fcdf762e03cd51b0417f7))

## [13.1.4](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4013.1.3...%40docs%2Fwebsite%4013.1.4) (2026-11-09)

**Note:** Version bump only for package @docs/website

## [13.1.3](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4013.1.2...%40docs%2Fwebsite%4013.1.3) (2026-11-05)

**Note:** Version bump only for package @docs/website

## [13.1.2](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4013.1.1...%40docs%2Fwebsite%4013.1.2) (2026-11-04)

**Note:** Version bump only for package @docs/website

## [13.1.1](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4013.1.0...%40docs%2Fwebsite%4013.1.1) (2026-11-03)

**Note:** Version bump only for package @docs/website

# 13.1.0 (2026-10-27)

### Bug Fixes

- **auth-core:** advertise refresh_token grant only when onRefreshToken is set ([#1369](https://github.com/ttoss/ttoss/issues/1369)) ([9a99e5e](https://github.com/ttoss/ttoss/commit/9a99e5e94a0da78b9eed241ec559df0e9e69d95b))

### Features

- **openapi-codegen:** refuse items without type: array ([#1353](https://github.com/ttoss/ttoss/issues/1353)) ([2b00f2a](https://github.com/ttoss/ttoss/commit/2b00f2af65002c7c6b4750904b4464b229cd7387))

## [13.0.2](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4013.0.1...%40docs%2Fwebsite%4013.0.2) (2026-10-22)

**Note:** Version bump only for package @docs/website

## [13.0.1](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4013.0.0...%40docs%2Fwebsite%4013.0.1) (2026-10-21)

**Note:** Version bump only for package @docs/website

# 13.0.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)
- feat(http-server-mcp)!: require a token for tools/list by default (#1221) ([912b2bd](https://github.com/ttoss/ttoss/commit/912b2bd1cce4da3bb4add64594dda40dbdd0802c)), closes [#1221](https://github.com/ttoss/ttoss/issues/1221) [#1176](https://github.com/ttoss/ttoss/issues/1176)

### Bug Fixes

- **carlin:** build a valid response headers policy when vary is defined ([#1206](https://github.com/ttoss/ttoss/issues/1206)) ([12abe77](https://github.com/ttoss/ttoss/commit/12abe773a8832ba046627faa9c90c859bba958ff))
- **carlin:** compress and cache static app responses at the edge ([#1296](https://github.com/ttoss/ttoss/issues/1296)) ([565c16d](https://github.com/ttoss/ttoss/commit/565c16da12b6fdd0054e06c45a76a9fe7ac0c31e))
- **carlin:** drop aws-sdk v2 from externals examples; name --lambda-external ([#1345](https://github.com/ttoss/ttoss/issues/1345)) ([5adb523](https://github.com/ttoss/ttoss/commit/5adb523cdb1f28cce3c87aa612797eb172491532)), closes [#1325](https://github.com/ttoss/ttoss/issues/1325)
- **carlin:** poll CloudFormation every 5-15s instead of up to 120s ([#1344](https://github.com/ttoss/ttoss/issues/1344)) ([fc2636c](https://github.com/ttoss/ttoss/commit/fc2636ca385e183d09e220cc3cdc4128c149a099))
- **carlin:** upload dot files and directories to S3 ([#1229](https://github.com/ttoss/ttoss/issues/1229)) ([4928aa0](https://github.com/ttoss/ttoss/commit/4928aa0a77cf57bdcf75496a947aa83be659e40f))
- **http-server-mcp:** make the handshake public on both protocol eras ([#1223](https://github.com/ttoss/ttoss/issues/1223)) ([cb611ba](https://github.com/ttoss/ttoss/commit/cb611bab1f116eae1328d07ff0c373016be0c0f4)), closes [#1222](https://github.com/ttoss/ttoss/issues/1222)

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **auth-core,http-server-auth,http-server-mcp:** resource indicators and scopes_supported ([#1316](https://github.com/ttoss/ttoss/issues/1316)) ([8203460](https://github.com/ttoss/ttoss/commit/82034600ba2eab429ed625f85e74296abf5bcefc))
- **carlin:** --lambda-sourcemap ships a source map and sets NODE_OPTIONS=--enable-source-maps ([#1320](https://github.com/ttoss/ttoss/issues/1320)) ([b34ec0c](https://github.com/ttoss/ttoss/commit/b34ec0c7427cc49052e64c8d9b13560d1b6a6f6f))
- **carlin:** add redirect-to-trailing-slash to static app deploys ([#1220](https://github.com/ttoss/ttoss/issues/1220)) ([7829480](https://github.com/ttoss/ttoss/commit/7829480a5470aa31a34075b440aed0008a9d4dc0))
- **carlin:** rename --lambda-sourcemap to --lambda-source-maps ([#1321](https://github.com/ttoss/ttoss/issues/1321)) ([438ea02](https://github.com/ttoss/ttoss/commit/438ea02042db29a4e0979ee6cd7f45283a4ddf12))
- **carlin:** set a file's content type explicitly with content-types ([#1261](https://github.com/ttoss/ttoss/issues/1261)) ([f9e1914](https://github.com/ttoss/ttoss/commit/f9e1914d85f74c3f519626424d63661cb5ffc50a)), closes [#1260](https://github.com/ttoss/ttoss/issues/1260)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)

### BREAKING CHANGES

- @ttoss/layouts, @ttoss/react-notifications and
  @ttoss/geovis now have @ttoss/react-i18n as a peer dependency, and their
  components must be rendered inside an `I18nProvider` (NotificationsProvider
  renders the modal, and GeoVisProvider renders the hover tooltip).
- `auth.publicMethods` defaults to `['initialize']` instead of
  `['initialize', 'tools/list']`, so an unauthenticated `tools/list` now returns
  `401` rather than the tool catalogue. Consumers that configure `auth` and rely
  on unauthenticated tool discovery must set
  `publicMethods: ['initialize', 'tools/list']` explicitly. See
  `packages/http-server-mcp/MIGRATIONS.md`. Closes [#1176](https://github.com/ttoss/ttoss/issues/1176).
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

## [12.0.2](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4012.0.1...%40docs%2Fwebsite%4012.0.2) (2026-10-21)

### Bug Fixes

- **carlin:** poll CloudFormation every 5-15s instead of up to 120s ([#1344](https://github.com/ttoss/ttoss/issues/1344)) ([fc2636c](https://github.com/ttoss/ttoss/commit/fc2636ca385e183d09e220cc3cdc4128c149a099))

## [12.0.1](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4012.0.0...%40docs%2Fwebsite%4012.0.1) (2026-10-20)

**Note:** Version bump only for package @docs/website

# [12.0.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4011.0.0...%40docs%2Fwebsite%4012.0.0) (2026-10-14)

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

# [11.0.0](https://github.com/ttoss/ttoss/compare/%40docs%2Fwebsite%4010.3.1...%40docs%2Fwebsite%4011.0.0) (2026-10-14)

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

## [10.3.1](https://github.com/ttoss/ttoss/compare/@docs/website@10.3.0...@docs/website@10.3.1) (2026-10-14)

**Note:** Version bump only for package @docs/website

# [10.3.0](https://github.com/ttoss/ttoss/compare/@docs/website@10.2.0...@docs/website@10.3.0) (2026-10-13)

### Features

- **carlin:** rename --lambda-sourcemap to --lambda-source-maps ([#1321](https://github.com/ttoss/ttoss/issues/1321)) ([438ea02](https://github.com/ttoss/ttoss/commit/438ea02042db29a4e0979ee6cd7f45283a4ddf12))

# [10.2.0](https://github.com/ttoss/ttoss/compare/@docs/website@10.1.0...@docs/website@10.2.0) (2026-10-13)

### Features

- **carlin:** --lambda-sourcemap ships a source map and sets NODE_OPTIONS=--enable-source-maps ([#1320](https://github.com/ttoss/ttoss/issues/1320)) ([b34ec0c](https://github.com/ttoss/ttoss/commit/b34ec0c7427cc49052e64c8d9b13560d1b6a6f6f))

# 10.1.0 (2026-10-09)

### Bug Fixes

- **react-auth-cognito:** do not call onError for a signed-out visitor ([#1307](https://github.com/ttoss/ttoss/issues/1307)) ([824ff71](https://github.com/ttoss/ttoss/commit/824ff7172bc2ed4a5ed91f74df7e9c1445c6f103))

### Features

- **auth-core,http-server-auth,http-server-mcp:** resource indicators and scopes_supported ([#1316](https://github.com/ttoss/ttoss/issues/1316)) ([8203460](https://github.com/ttoss/ttoss/commit/82034600ba2eab429ed625f85e74296abf5bcefc))

## [10.0.2](https://github.com/ttoss/ttoss/compare/@docs/website@10.0.1...@docs/website@10.0.2) (2026-10-03)

### Bug Fixes

- **carlin:** compress and cache static app responses at the edge ([#1296](https://github.com/ttoss/ttoss/issues/1296)) ([565c16d](https://github.com/ttoss/ttoss/commit/565c16da12b6fdd0054e06c45a76a9fe7ac0c31e))

## [10.0.1](https://github.com/ttoss/ttoss/compare/@docs/website@10.0.0...@docs/website@10.0.1) (2026-10-01)

**Note:** Version bump only for package @docs/website

# 10.0.0 (2026-09-30)

- feat(http-server-mcp)!: require a token for tools/list by default (#1221) ([912b2bd](https://github.com/ttoss/ttoss/commit/912b2bd1cce4da3bb4add64594dda40dbdd0802c)), closes [#1221](https://github.com/ttoss/ttoss/issues/1221)
- Add valence ink family for passive status marks (ADR-029) (#1197) ([5b82a3a](https://github.com/ttoss/ttoss/commit/5b82a3a90d56f84e69ce36e3c44e9e44673442df)), closes [#1197](https://github.com/ttoss/ttoss/issues/1197) [#16](https://github.com/ttoss/ttoss/issues/16) [#2](https://github.com/ttoss/ttoss/issues/2)
- feat(carlin)!: exclude source maps from the static-app S3 upload by default (#1196) ([b37f275](https://github.com/ttoss/ttoss/commit/b37f27533cccaea1ed28ddd79e6bf4cacb81032e)), closes [#1196](https://github.com/ttoss/ttoss/issues/1196)
- Audit border contrast per mode; correct the focus-token guidance (#1184) ([07e6da4](https://github.com/ttoss/ttoss/commit/07e6da4fd35fc93ea0d79c79c35fe9c4a3a50746)), closes [#1184](https://github.com/ttoss/ttoss/issues/1184) [#4](https://github.com/ttoss/ttoss/issues/4) [#3](https://github.com/ttoss/ttoss/issues/3) [#3](https://github.com/ttoss/ttoss/issues/3) [#2](https://github.com/ttoss/ttoss/issues/2) [#1](https://github.com/ttoss/ttoss/issues/1) [hi#contrast](https://github.com/hi/issues/contrast)

### Bug Fixes

- **auth:** hash client secrets at rest instead of storing plaintext ([#1182](https://github.com/ttoss/ttoss/issues/1182)) ([8f7b24e](https://github.com/ttoss/ttoss/commit/8f7b24ea7c74779d5ddf52d41f05fa0e075349da))
- **carlin:** build a valid response headers policy when vary is defined ([#1206](https://github.com/ttoss/ttoss/issues/1206)) ([12abe77](https://github.com/ttoss/ttoss/commit/12abe773a8832ba046627faa9c90c859bba958ff))
- **carlin:** honor a caller-defined Vary in static app response headers ([#1205](https://github.com/ttoss/ttoss/issues/1205)) ([4758429](https://github.com/ttoss/ttoss/commit/47584295344ebbaf6aa885e3578d932fecf5f724))
- **carlin:** upload dot files and directories to S3 ([#1229](https://github.com/ttoss/ttoss/issues/1229)) ([4928aa0](https://github.com/ttoss/ttoss/commit/4928aa0a77cf57bdcf75496a947aa83be659e40f))
- **docs/website:** exclude fsl-bench from API doc generation ([#1166](https://github.com/ttoss/ttoss/issues/1166)) ([0fd372f](https://github.com/ttoss/ttoss/commit/0fd372f60fcd787e515d228bf70cc84c1352ce57))
- **http-server-mcp:** make the handshake public on both protocol eras ([#1223](https://github.com/ttoss/ttoss/issues/1223)) ([cb611ba](https://github.com/ttoss/ttoss/commit/cb611bab1f116eae1328d07ff0c373016be0c0f4))

### Features

- **carlin:** add redirect-to-trailing-slash to static app deploys ([#1220](https://github.com/ttoss/ttoss/issues/1220)) ([7829480](https://github.com/ttoss/ttoss/commit/7829480a5470aa31a34075b440aed0008a9d4dc0))
- **carlin:** add response headers options to deploy static-app ([#1203](https://github.com/ttoss/ttoss/issues/1203)) ([5014a32](https://github.com/ttoss/ttoss/commit/5014a32c7ab032fcd1ab121bf2e07218dfaa55e4))
- **carlin:** add viewer request function option to deploy static-app ([#1204](https://github.com/ttoss/ttoss/issues/1204)) ([7edd029](https://github.com/ttoss/ttoss/commit/7edd029faf2d16e2bb1b75646ea512ea7c860b72))
- **carlin:** set a file's content type explicitly with content-types ([#1261](https://github.com/ttoss/ttoss/issues/1261)) ([f9e1914](https://github.com/ttoss/ttoss/commit/f9e1914d85f74c3f519626424d63661cb5ffc50a)), closes [#1260](https://github.com/ttoss/ttoss/issues/1260)
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- **http-server-mcp:** serve the MCP 2026-07-28 revision alongside 2025-era traffic ([#1171](https://github.com/ttoss/ttoss/issues/1171)) ([b9fcc16](https://github.com/ttoss/ttoss/commit/b9fcc16e66c4c1df8277af956d0301e695f6ea4b))
- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)

### BREAKING CHANGES

- `auth.publicMethods` defaults to `['initialize']` instead of
  `['initialize', 'tools/list']`, so an unauthenticated `tools/list` now returns
  `401` rather than the tool catalogue. Consumers that configure `auth` and rely
  on unauthenticated tool discovery must set
  `publicMethods: ['initialize', 'tools/list']` explicitly. See
  `packages/http-server-mcp/MIGRATIONS.md`. Closes #1176.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015vN9NAdqTpNxHQBeVpVxaJ

- fix(http-server-mcp): link MIGRATIONS.md absolutely so the docs site builds

The docs site generates each package's API page from its README via
typedoc-plugin-markdown, which rewrites a relative link to a sibling repo
file into `_media/<file>` and copies the file there. Docusaurus ignores
`_`-prefixed paths, so the rewritten link can never resolve and
`@docs/website#build` fails:

    MDX compilation failed for docs/modules/packages/http-server-mcp/index.md
    Markdown link with URL `_media/MIGRATIONS.md` ... couldn't be resolved

`./MIGRATIONS.md` was the only relative Markdown link in any package README,
which is why nothing had hit this before. Use the absolute `blob/main` URL
other READMEs already use for repo files, which also resolves for readers on
npm.

Regenerating the API docs surfaced a second defect in the same commit: the
`publicMethods` `@example` name spanned two lines, so typedoc took the first
line as the example name and left "self-discover from the very first request"
orphaned in the rendered body. Both examples now live in one code block with
the explanation as comments.

Verified by reproducing the failure locally and rebuilding: the `_media` link
is gone, the examples render as one clean block, and `docs/website` builds
successfully.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015vN9NAdqTpNxHQBeVpVxaJ

- `semantic.colors.feedback.muted.background.default` remaps from
  `core.colors.neutral.100` to `core.colors.neutral.0` (base) and from
  `neutral.700` to `neutral.900` (dark alternate). A theme or component that
  painted a surface with it now paints the page's colour and must take an edge to
  read as a box. `@ttoss/fsl-ui`'s `InlineAlert` also makes `children` required:
  `<InlineAlert title="x" />` no longer compiles.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01VxT3sTBrHNxBj4Xxv3Tr2j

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

## [9.2.2](https://github.com/ttoss/ttoss/compare/@docs/website@9.2.1...@docs/website@9.2.2) (2026-09-28)

**Note:** Version bump only for package @docs/website

## [9.2.1](https://github.com/ttoss/ttoss/compare/@docs/website@9.2.0...@docs/website@9.2.1) (2026-09-28)

**Note:** Version bump only for package @docs/website

# [9.2.0](https://github.com/ttoss/ttoss/compare/@docs/website@9.1.0...@docs/website@9.2.0) (2026-09-28)

### Features

- i18n Phase 0 + Phase 1 — @ttoss/i18n-core, multi-locale ttoss-i18n, canonical id pattern ([#1265](https://github.com/ttoss/ttoss/issues/1265)) ([4533535](https://github.com/ttoss/ttoss/commit/4533535869f543724ef170929e99ae723b3efb70)), closes [#1262](https://github.com/ttoss/ttoss/issues/1262) [#1056](https://github.com/ttoss/ttoss/issues/1056) [#1056](https://github.com/ttoss/ttoss/issues/1056)

# 9.1.0 (2026-09-26)

### Features

- **carlin:** set a file's content type explicitly with content-types ([#1261](https://github.com/ttoss/ttoss/issues/1261)) ([f9e1914](https://github.com/ttoss/ttoss/commit/f9e1914d85f74c3f519626424d63661cb5ffc50a)), closes [#1260](https://github.com/ttoss/ttoss/issues/1260)
- **geovis-workspace:** add a color-ramp control to the settings zone ([#1245](https://github.com/ttoss/ttoss/issues/1245)) ([87796e8](https://github.com/ttoss/ttoss/commit/87796e8d4c631c1ce6701f4effd5c285356d5698))

## [9.0.2](https://github.com/ttoss/ttoss/compare/@docs/website@9.0.1...@docs/website@9.0.2) (2026-09-16)

**Note:** Version bump only for package @docs/website

## 9.0.1 (2026-09-15)

**Note:** Version bump only for package @docs/website

# 9.0.0 (2026-09-06)

- feat(http-server-mcp)!: require a token for tools/list by default (#1221) ([912b2bd](https://github.com/ttoss/ttoss/commit/912b2bd1cce4da3bb4add64594dda40dbdd0802c)), closes [#1221](https://github.com/ttoss/ttoss/issues/1221)

### Bug Fixes

- **carlin:** upload dot files and directories to S3 ([#1229](https://github.com/ttoss/ttoss/issues/1229)) ([4928aa0](https://github.com/ttoss/ttoss/commit/4928aa0a77cf57bdcf75496a947aa83be659e40f))
- **http-server-mcp:** make the handshake public on both protocol eras ([#1223](https://github.com/ttoss/ttoss/issues/1223)) ([cb611ba](https://github.com/ttoss/ttoss/commit/cb611bab1f116eae1328d07ff0c373016be0c0f4))

### Features

- **carlin:** add redirect-to-trailing-slash to static app deploys ([#1220](https://github.com/ttoss/ttoss/issues/1220)) ([7829480](https://github.com/ttoss/ttoss/commit/7829480a5470aa31a34075b440aed0008a9d4dc0))

### BREAKING CHANGES

- `auth.publicMethods` defaults to `['initialize']` instead of
  `['initialize', 'tools/list']`, so an unauthenticated `tools/list` now returns
  `401` rather than the tool catalogue. Consumers that configure `auth` and rely
  on unauthenticated tool discovery must set
  `publicMethods: ['initialize', 'tools/list']` explicitly. See
  `packages/http-server-mcp/MIGRATIONS.md`. Closes #1176.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015vN9NAdqTpNxHQBeVpVxaJ

- fix(http-server-mcp): link MIGRATIONS.md absolutely so the docs site builds

The docs site generates each package's API page from its README via
typedoc-plugin-markdown, which rewrites a relative link to a sibling repo
file into `_media/<file>` and copies the file there. Docusaurus ignores
`_`-prefixed paths, so the rewritten link can never resolve and
`@docs/website#build` fails:

    MDX compilation failed for docs/modules/packages/http-server-mcp/index.md
    Markdown link with URL `_media/MIGRATIONS.md` ... couldn't be resolved

`./MIGRATIONS.md` was the only relative Markdown link in any package README,
which is why nothing had hit this before. Use the absolute `blob/main` URL
other READMEs already use for repo files, which also resolves for readers on
npm.

Regenerating the API docs surfaced a second defect in the same commit: the
`publicMethods` `@example` name spanned two lines, so typedoc took the first
line as the example name and left "self-discover from the very first request"
orphaned in the rendered body. Both examples now live in one code block with
the explanation as comments.

Verified by reproducing the failure locally and rebuilding: the `_media` link
is gone, the examples render as one clean block, and `docs/website` builds
successfully.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015vN9NAdqTpNxHQBeVpVxaJ

## [8.0.1](https://github.com/ttoss/ttoss/compare/@docs/website@8.0.0...@docs/website@8.0.1) (2026-09-03)

### Bug Fixes

- **http-server-mcp:** make the handshake public on both protocol eras ([#1223](https://github.com/ttoss/ttoss/issues/1223)) ([cb611ba](https://github.com/ttoss/ttoss/commit/cb611bab1f116eae1328d07ff0c373016be0c0f4))

# [8.0.0](https://github.com/ttoss/ttoss/compare/@docs/website@7.4.0...@docs/website@8.0.0) (2026-09-03)

- feat(http-server-mcp)!: require a token for tools/list by default (#1221) ([912b2bd](https://github.com/ttoss/ttoss/commit/912b2bd1cce4da3bb4add64594dda40dbdd0802c)), closes [#1221](https://github.com/ttoss/ttoss/issues/1221)

### BREAKING CHANGES

- `auth.publicMethods` defaults to `['initialize']` instead of
  `['initialize', 'tools/list']`, so an unauthenticated `tools/list` now returns
  `401` rather than the tool catalogue. Consumers that configure `auth` and rely
  on unauthenticated tool discovery must set
  `publicMethods: ['initialize', 'tools/list']` explicitly. See
  `packages/http-server-mcp/MIGRATIONS.md`. Closes #1176.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015vN9NAdqTpNxHQBeVpVxaJ

- fix(http-server-mcp): link MIGRATIONS.md absolutely so the docs site builds

The docs site generates each package's API page from its README via
typedoc-plugin-markdown, which rewrites a relative link to a sibling repo
file into `_media/<file>` and copies the file there. Docusaurus ignores
`_`-prefixed paths, so the rewritten link can never resolve and
`@docs/website#build` fails:

    MDX compilation failed for docs/modules/packages/http-server-mcp/index.md
    Markdown link with URL `_media/MIGRATIONS.md` ... couldn't be resolved

`./MIGRATIONS.md` was the only relative Markdown link in any package README,
which is why nothing had hit this before. Use the absolute `blob/main` URL
other READMEs already use for repo files, which also resolves for readers on
npm.

Regenerating the API docs surfaced a second defect in the same commit: the
`publicMethods` `@example` name spanned two lines, so typedoc took the first
line as the example name and left "self-discover from the very first request"
orphaned in the rendered body. Both examples now live in one code block with
the explanation as comments.

Verified by reproducing the failure locally and rebuilding: the `_media` link
is gone, the examples render as one clean block, and `docs/website` builds
successfully.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015vN9NAdqTpNxHQBeVpVxaJ

# [7.4.0](https://github.com/ttoss/ttoss/compare/@docs/website@7.3.2...@docs/website@7.4.0) (2026-09-02)

### Features

- **carlin:** add redirect-to-trailing-slash to static app deploys ([#1220](https://github.com/ttoss/ttoss/issues/1220)) ([7829480](https://github.com/ttoss/ttoss/commit/7829480a5470aa31a34075b440aed0008a9d4dc0))

## [7.3.2](https://github.com/ttoss/ttoss/compare/@docs/website@7.3.1...@docs/website@7.3.2) (2026-09-01)

**Note:** Version bump only for package @docs/website

## [7.3.1](https://github.com/ttoss/ttoss/compare/@docs/website@7.3.0...@docs/website@7.3.1) (2026-08-31)

**Note:** Version bump only for package @docs/website

# [7.3.0](https://github.com/ttoss/ttoss/compare/@docs/website@7.2.2...@docs/website@7.3.0) (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [7.2.2](https://github.com/ttoss/ttoss/compare/@docs/website@7.2.1...@docs/website@7.2.2) (2026-08-24)

### Bug Fixes

- **carlin:** build a valid response headers policy when vary is defined ([#1206](https://github.com/ttoss/ttoss/issues/1206)) ([12abe77](https://github.com/ttoss/ttoss/commit/12abe773a8832ba046627faa9c90c859bba958ff))

## [7.2.1](https://github.com/ttoss/ttoss/compare/@docs/website@7.2.0...@docs/website@7.2.1) (2026-08-23)

### Bug Fixes

- **carlin:** honor a caller-defined Vary in static app response headers ([#1205](https://github.com/ttoss/ttoss/issues/1205)) ([4758429](https://github.com/ttoss/ttoss/commit/47584295344ebbaf6aa885e3578d932fecf5f724))

# [7.2.0](https://github.com/ttoss/ttoss/compare/@docs/website@7.1.0...@docs/website@7.2.0) (2026-08-23)

### Features

- **carlin:** add viewer request function option to deploy static-app ([#1204](https://github.com/ttoss/ttoss/issues/1204)) ([7edd029](https://github.com/ttoss/ttoss/commit/7edd029faf2d16e2bb1b75646ea512ea7c860b72))

# [7.1.0](https://github.com/ttoss/ttoss/compare/@docs/website@7.0.1...@docs/website@7.1.0) (2026-08-22)

### Features

- **carlin:** add response headers options to deploy static-app ([#1203](https://github.com/ttoss/ttoss/issues/1203)) ([5014a32](https://github.com/ttoss/ttoss/commit/5014a32c7ab032fcd1ab121bf2e07218dfaa55e4))

## [7.0.1](https://github.com/ttoss/ttoss/compare/@docs/website@7.0.0...@docs/website@7.0.1) (2026-08-16)

**Note:** Version bump only for package @docs/website

# [7.0.0](https://github.com/ttoss/ttoss/compare/@docs/website@6.0.0...@docs/website@7.0.0) (2026-08-13)

- Add valence ink family for passive status marks (ADR-029) (#1197) ([5b82a3a](https://github.com/ttoss/ttoss/commit/5b82a3a90d56f84e69ce36e3c44e9e44673442df)), closes [#1197](https://github.com/ttoss/ttoss/issues/1197) [#16](https://github.com/ttoss/ttoss/issues/16) [#2](https://github.com/ttoss/ttoss/issues/2)

### BREAKING CHANGES

- `semantic.colors.feedback.muted.background.default` remaps from
  `core.colors.neutral.100` to `core.colors.neutral.0` (base) and from
  `neutral.700` to `neutral.900` (dark alternate). A theme or component that
  painted a surface with it now paints the page's colour and must take an edge to
  read as a box. `@ttoss/fsl-ui`'s `InlineAlert` also makes `children` required:
  `<InlineAlert title="x" />` no longer compiles.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01VxT3sTBrHNxBj4Xxv3Tr2j

# [6.0.0](https://github.com/ttoss/ttoss/compare/@docs/website@5.0.2...@docs/website@6.0.0) (2026-08-11)

- feat(carlin)!: exclude source maps from the static-app S3 upload by default (#1196) ([b37f275](https://github.com/ttoss/ttoss/commit/b37f27533cccaea1ed28ddd79e6bf4cacb81032e)), closes [#1196](https://github.com/ttoss/ttoss/issues/1196)

### BREAKING CHANGES

- `carlin deploy static-app` no longer uploads `.map` files by
  default. Deployments that relied on source maps being served publicly must now
  pass `--upload-source-maps`; without it those files start returning 404, and
  nothing fails at deploy time.

Claude-Session: https://claude.ai/code/session_0197A4HuutzqfL2JN7cqDYk2

Co-authored-by: Claude <noreply@anthropic.com>

## [5.0.2](https://github.com/ttoss/ttoss/compare/@docs/website@5.0.1...@docs/website@5.0.2) (2026-08-08)

**Note:** Version bump only for package @docs/website

## [5.0.1](https://github.com/ttoss/ttoss/compare/@docs/website@5.0.0...@docs/website@5.0.1) (2026-08-08)

**Note:** Version bump only for package @docs/website

# 5.0.0 (2026-08-08)

- Audit border contrast per mode; correct the focus-token guidance (#1184) ([07e6da4](https://github.com/ttoss/ttoss/commit/07e6da4fd35fc93ea0d79c79c35fe9c4a3a50746)), closes [#1184](https://github.com/ttoss/ttoss/issues/1184) [#4](https://github.com/ttoss/ttoss/issues/4) [#3](https://github.com/ttoss/ttoss/issues/3) [#3](https://github.com/ttoss/ttoss/issues/3) [#2](https://github.com/ttoss/ttoss/issues/2) [#1](https://github.com/ttoss/ttoss/issues/1) [hi#contrast](https://github.com/hi/issues/contrast)

### Bug Fixes

- **auth:** hash client secrets at rest instead of storing plaintext ([#1182](https://github.com/ttoss/ttoss/issues/1182)) ([8f7b24e](https://github.com/ttoss/ttoss/commit/8f7b24ea7c74779d5ddf52d41f05fa0e075349da))

### BREAKING CHANGES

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

## [4.0.1](https://github.com/ttoss/ttoss/compare/@docs/website@4.0.0...@docs/website@4.0.1) (2026-08-07)

**Note:** Version bump only for package @docs/website

# [4.0.0](https://github.com/ttoss/ttoss/compare/@docs/website@3.2.3...@docs/website@4.0.0) (2026-08-05)

- Audit border contrast per mode; correct the focus-token guidance (#1184) ([07e6da4](https://github.com/ttoss/ttoss/commit/07e6da4fd35fc93ea0d79c79c35fe9c4a3a50746)), closes [#1184](https://github.com/ttoss/ttoss/issues/1184) [#4](https://github.com/ttoss/ttoss/issues/4) [#3](https://github.com/ttoss/ttoss/issues/3) [#3](https://github.com/ttoss/ttoss/issues/3) [#2](https://github.com/ttoss/ttoss/issues/2) [#1](https://github.com/ttoss/ttoss/issues/1) [hi#contrast](https://github.com/hi/issues/contrast)

### BREAKING CHANGES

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

## [3.2.3](https://github.com/ttoss/ttoss/compare/@docs/website@3.2.2...@docs/website@3.2.3) (2026-07-30)

**Note:** Version bump only for package @docs/website

## [3.2.2](https://github.com/ttoss/ttoss/compare/@docs/website@3.2.1...@docs/website@3.2.2) (2026-07-30)

### Bug Fixes

- **auth:** hash client secrets at rest instead of storing plaintext ([#1182](https://github.com/ttoss/ttoss/issues/1182)) ([8f7b24e](https://github.com/ttoss/ttoss/commit/8f7b24ea7c74779d5ddf52d41f05fa0e075349da))

## [3.2.1](https://github.com/ttoss/ttoss/compare/@docs/website@3.2.0...@docs/website@3.2.1) (2026-07-30)

**Note:** Version bump only for package @docs/website

# [3.2.0](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.8...@docs/website@3.2.0) (2026-07-29)

### Features

- **http-server-mcp:** serve the MCP 2026-07-28 revision alongside 2025-era traffic ([#1171](https://github.com/ttoss/ttoss/issues/1171)) ([b9fcc16](https://github.com/ttoss/ttoss/commit/b9fcc16e66c4c1df8277af956d0301e695f6ea4b))

## [3.1.8](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.7...@docs/website@3.1.8) (2026-07-28)

### Bug Fixes

- **docs/website:** exclude fsl-bench from API doc generation ([#1166](https://github.com/ttoss/ttoss/issues/1166)) ([0fd372f](https://github.com/ttoss/ttoss/commit/0fd372f60fcd787e515d228bf70cc84c1352ce57))

## [3.1.7](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.6...@docs/website@3.1.7) (2026-07-26)

**Note:** Version bump only for package @docs/website

## [3.1.6](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.5...@docs/website@3.1.6) (2026-07-25)

**Note:** Version bump only for package @docs/website

## [3.1.5](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.4...@docs/website@3.1.5) (2026-07-23)

**Note:** Version bump only for package @docs/website

## [3.1.4](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.3...@docs/website@3.1.4) (2026-07-19)

**Note:** Version bump only for package @docs/website

## [3.1.3](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.2...@docs/website@3.1.3) (2026-07-18)

**Note:** Version bump only for package @docs/website

## [3.1.2](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.1...@docs/website@3.1.2) (2026-07-16)

**Note:** Version bump only for package @docs/website

## [3.1.1](https://github.com/ttoss/ttoss/compare/@docs/website@3.1.0...@docs/website@3.1.1) (2026-07-16)

**Note:** Version bump only for package @docs/website

# [3.1.0](https://github.com/ttoss/ttoss/compare/@docs/website@3.0.0...@docs/website@3.1.0) (2026-07-15)

### Features

- introduce @ttoss/fsl-ui semantic component library ([#1133](https://github.com/ttoss/ttoss/issues/1133)) ([a45b9ea](https://github.com/ttoss/ttoss/commit/a45b9ea3c540df4df47f4760659789d248120aa8)), closes [#8](https://github.com/ttoss/ttoss/issues/8)

# [3.0.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.12.1...@docs/website@3.0.0) (2026-07-12)

- fsl-theme: close spec↔reality gap, remove incomplete themes (#1128) ([06fc033](https://github.com/ttoss/ttoss/commit/06fc033151019174df769f4bd2dfe7e11c3bfb06)), closes [#1128](https://github.com/ttoss/ttoss/issues/1128) [#spacing-order-rule](https://github.com/ttoss/ttoss/issues/spacing-order-rule) [#errors-validation-must-fail-when](https://github.com/ttoss/ttoss/issues/errors-validation-must-fail-when)

### BREAKING CHANGES

- dataviz CSS custom properties are renamed to keep their
  channel segment: `--tt-dataviz-series-N` → `--tt-dataviz-color-series-N`,
  `--tt-dataviz-scale-*` → `--tt-dataviz-color-scale-*`, `--tt-dataviz-state-*` →
  `--tt-dataviz-color-state-*`/`--tt-dataviz-geo-state-*`, `--tt-dataviz-shape-*`
  → `--tt-dataviz-encoding-shape-*`, etc. The token `semantic.dataviz.color.status.na`
  is renamed to `semantic.dataviz.color.status.notApplicable`. The built-in themes
  `corporate`, `oca`, and `ventures` are removed from the public export; use
  `createTheme({ extends: bruttal, overrides })` to build a branded theme.

- fix(fsl-theme): tier 1 integrity — DTCG conformance, SSR href, phantom-layer docs

* DTCG: stop emitting the invalid `$type: "string"`; `dtcgType` is now optional
  in the registry and `toDTCG` omits `$type` for opaque tokens (keywords,
  easing curves, border styles, dash strings). Border/focus line widths gain a
  `.width` → dimension override. Documents the resolved-scalar profile and
  defers composites/aliases/$description as enhancements (adr-013). Adds a
  conformance test asserting no invalid `$type` and valid-or-absent types.
* SSR: `<ThemeProvider>` hoisted `<style>` gains a stable `href`
  (`tt-theme-<themeId|root>`) so React 19 dedups multiple providers / re-renders
  instead of duplicating the `:root` block. Documents the React 18 limitation
  (auto-inject needs React 19; use ThemeHead/ThemeStyles on 18) and clarifies
  the theme-to-both warning. Adds SSR (renderToStaticMarkup) tests; clearDom now
  removes hoisted theme styles between tests.
* Docs integrity: mark the unbuilt Component Semantics Projection and
  Deterministic Resolver (layers 3 & 5) as planned rather than present-tense
  fact (component-model status banner, fsl/index, fsl-structural-language,
  fsl-lexicon, colors.md); drop the dead projection.ts GitHub link; fix stale
  `@ttoss/theme2` → `@ttoss/fsl-theme` in theme-provider.md and CONTRIBUTING.md.

- chore: add guardian skill to skills-lock

Records the guardian skill (ttoss/skills) in the reproducible skills manifest.
The skill contents live under .claude/skills (gitignored); only the lock is tracked.

- fix(fsl-theme): harden ref-resolution + deepMerge; enforce theme brief

U3 engine hardening (three latent bugs in roots/helpers.ts, each with a test):

- isTokenRef now rejects interior braces, so a multi-ref string like `{a} {b}`
  is no longer mis-parsed as one path — it takes the compound path and resolves
  consistently with toCssVars (the two paths previously diverged).
- resolveInline re-resolves a resolved embedded ref that still contains `{`, so
  chained compound refs (compound → compound → raw) expand fully.
- deepMerge skips `__proto__` / `constructor` / `prototype` override keys,
  guarding createTheme's public `overrides` against prototype pollution.

Also adds an FSL-DESIGN-001..003 test asserting the package's exported themes
(baseBundle, bruttal) declare a `meta` brief with name/posture/density/
accessibility target. Branch coverage threshold raised 94 → 94.2.

All three engine bugs are latent (no shipped theme value triggers them today).

- test(fsl-theme): add llms.txt drift guard

llms.txt is the hand-authored LLM-facing usage contract and can silently
drift from the code. Assert every concrete claim still resolves against the
real token contract: each vars.<path> mention is a live leaf or namespace,
each documented vars.x -> var(--tt-...) mapping agrees with toCssVarName, and
each name imported from '@ttoss/fsl-theme' is a real export. Checks only the
docs -> code direction (catches stale docs) without requiring the guide to
enumerate every token.

- chore: update guardian skill lock hash after reinstall

- docs(fsl-theme): correct ThemeProvider dedup jsdoc; drop process artifacts

G-025: the ThemeProvider/themeStyleHref jsdoc claimed a ThemeHead + themed
ThemeProvider "collapse to one tag" on React 19. They don't: ThemeStyles /
ThemeHead render an href-less inline <style> that does not dedup against the
provider's href-keyed hoisted tag. Reword to state only href-keyed providers
sharing a themeId collapse, and warn against combining the two.

G-026: remove REVIEW.md and TIER0-PLAN.md — session process artifacts that do
not belong in the repository (already excluded from the published package).

- docs(fsl-theme): fix broken spacing anchor breaking docusaurus build

## 2.12.1 (2026-07-11)

**Note:** Version bump only for package @docs/website

# [2.12.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.11.2...@docs/website@2.12.0) (2026-06-21)

### Features

- **http-server-mcp:** generic getIdentity<T>, stateless docs, testing guide ([#1095](https://github.com/ttoss/ttoss/issues/1095)) ([18d39d6](https://github.com/ttoss/ttoss/commit/18d39d650b7be3ba80ee75fba8f10c55de20cb22))

## [2.11.2](https://github.com/ttoss/ttoss/compare/@docs/website@2.11.1...@docs/website@2.11.2) (2026-06-18)

**Note:** Version bump only for package @docs/website

## [2.11.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.11.0...@docs/website@2.11.1) (2026-06-16)

**Note:** Version bump only for package @docs/website

# [2.11.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.10.1...@docs/website@2.11.0) (2026-06-15)

### Features

- **oauth-client:** add reusable third-party OAuth client package ([#1074](https://github.com/ttoss/ttoss/issues/1074)) ([11a4ab7](https://github.com/ttoss/ttoss/commit/11a4ab7879571419b31a6f188aafadf4bdc75588))

## [2.10.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.10.0...@docs/website@2.10.1) (2026-06-14)

**Note:** Version bump only for package @docs/website

# [2.10.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.9.2...@docs/website@2.10.0) (2026-06-14)

### Features

- **auth-core:** refresh-token rotation + in-memory OAuth stores ([#1072](https://github.com/ttoss/ttoss/issues/1072)) ([c1a51b1](https://github.com/ttoss/ttoss/commit/c1a51b1fd7e83412e5824708f7106567787613b1)), closes [ttoss/ttoss#1062](https://github.com/ttoss/ttoss/issues/1062)

## [2.9.2](https://github.com/ttoss/ttoss/compare/@docs/website@2.9.1...@docs/website@2.9.2) (2026-06-14)

**Note:** Version bump only for package @docs/website

## [2.9.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.9.0...@docs/website@2.9.1) (2026-06-14)

**Note:** Version bump only for package @docs/website

# [2.9.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.8.1...@docs/website@2.9.0) (2026-06-14)

### Features

- **http-server-mcp:** public MCP methods and RFC 9728 discovery in createMcpRouter ([#1068](https://github.com/ttoss/ttoss/issues/1068)) ([d78a476](https://github.com/ttoss/ttoss/commit/d78a4767400bed67cbe5a1dfef822b76f26366a3)), closes [#1065](https://github.com/ttoss/ttoss/issues/1065)

## [2.8.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.8.0...@docs/website@2.8.1) (2026-06-14)

**Note:** Version bump only for package @docs/website

# [2.8.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.27...@docs/website@2.8.0) (2026-06-14)

### Features

- **http-server-auth:** pass ctx to auth callbacks + MCP OAuth guideline ([#1061](https://github.com/ttoss/ttoss/issues/1061)) ([c627241](https://github.com/ttoss/ttoss/commit/c627241748d27d93849cb81569d08e0773a466f3)), closes [#1058](https://github.com/ttoss/ttoss/issues/1058)

## [2.7.27](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.26...@docs/website@2.7.27) (2026-06-14)

### Bug Fixes

- **website:** generate markdown files for llms.txt references ([#1060](https://github.com/ttoss/ttoss/issues/1060)) ([8785a31](https://github.com/ttoss/ttoss/commit/8785a31af53fcd5d3899c08b06de4b9f157c9d8d))

## [2.7.26](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.25...@docs/website@2.7.26) (2026-06-12)

**Note:** Version bump only for package @docs/website

## [2.7.25](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.24...@docs/website@2.7.25) (2026-06-11)

**Note:** Version bump only for package @docs/website

## [2.7.24](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.23...@docs/website@2.7.24) (2026-06-10)

**Note:** Version bump only for package @docs/website

## [2.7.23](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.22...@docs/website@2.7.23) (2026-06-09)

**Note:** Version bump only for package @docs/website

## [2.7.22](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.21...@docs/website@2.7.22) (2026-06-05)

**Note:** Version bump only for package @docs/website

## [2.7.21](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.20...@docs/website@2.7.21) (2026-06-05)

**Note:** Version bump only for package @docs/website

## [2.7.20](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.19...@docs/website@2.7.20) (2026-06-05)

**Note:** Version bump only for package @docs/website

## [2.7.19](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.18...@docs/website@2.7.19) (2026-06-05)

**Note:** Version bump only for package @docs/website

## [2.7.18](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.17...@docs/website@2.7.18) (2026-06-03)

**Note:** Version bump only for package @docs/website

## [2.7.17](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.16...@docs/website@2.7.17) (2026-06-02)

**Note:** Version bump only for package @docs/website

## [2.7.16](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.15...@docs/website@2.7.16) (2026-05-18)

**Note:** Version bump only for package @docs/website

## [2.7.15](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.14...@docs/website@2.7.15) (2026-05-14)

### Bug Fixes

- 999 ([#1000](https://github.com/ttoss/ttoss/issues/1000)) ([800e0ea](https://github.com/ttoss/ttoss/commit/800e0ea903bd831279967853c504d8200d172bd1))

## [2.7.14](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.13...@docs/website@2.7.14) (2026-05-14)

**Note:** Version bump only for package @docs/website

## [2.7.13](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.12...@docs/website@2.7.13) (2026-05-13)

**Note:** Version bump only for package @docs/website

## [2.7.12](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.11...@docs/website@2.7.12) (2026-05-13)

**Note:** Version bump only for package @docs/website

## [2.7.11](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.10...@docs/website@2.7.11) (2026-05-12)

**Note:** Version bump only for package @docs/website

## [2.7.10](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.9...@docs/website@2.7.10) (2026-05-11)

**Note:** Version bump only for package @docs/website

## [2.7.9](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.8...@docs/website@2.7.9) (2026-05-11)

### Bug Fixes

- carlin build lambda folder ([#989](https://github.com/ttoss/ttoss/issues/989)) ([bc55f49](https://github.com/ttoss/ttoss/commit/bc55f497c86c97d686e8538946b61084173b1415))

## [2.7.8](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.7...@docs/website@2.7.8) (2026-04-28)

### Bug Fixes

- **carlin:** sanitize stack names containing non-ASCII characters ([#967](https://github.com/ttoss/ttoss/issues/967)) ([f2acc38](https://github.com/ttoss/ttoss/commit/f2acc38f220bba111efd229c2ac401af7bc053db))

## [2.7.7](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.6...@docs/website@2.7.7) (2026-04-27)

**Note:** Version bump only for package @docs/website

## [2.7.6](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.5...@docs/website@2.7.6) (2026-04-23)

**Note:** Version bump only for package @docs/website

## [2.7.5](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.4...@docs/website@2.7.5) (2026-04-23)

**Note:** Version bump only for package @docs/website

## [2.7.4](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.3...@docs/website@2.7.4) (2026-04-23)

**Note:** Version bump only for package @docs/website

## [2.7.3](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.2...@docs/website@2.7.3) (2026-04-20)

**Note:** Version bump only for package @docs/website

## [2.7.2](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.1...@docs/website@2.7.2) (2026-04-15)

**Note:** Version bump only for package @docs/website

## [2.7.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.7.0...@docs/website@2.7.1) (2026-04-15)

### Bug Fixes

- generate env ([#948](https://github.com/ttoss/ttoss/issues/948)) ([294b436](https://github.com/ttoss/ttoss/commit/294b436aba3eabe14b0399e6eb84d555af2526a3))

# [2.7.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.22...@docs/website@2.7.0) (2026-04-15)

### Features

- generate env dir ([#945](https://github.com/ttoss/ttoss/issues/945)) ([f5eed4c](https://github.com/ttoss/ttoss/commit/f5eed4c6a3c50cdee1c58db6d440a46e9d860862))

## [2.6.22](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.21...@docs/website@2.6.22) (2026-04-15)

### Reverts

- Revert "carlin deploy: add `envExport` to export CloudFormation outputs as env vars to CI/CD runner" (#944) ([ed0b24c](https://github.com/ttoss/ttoss/commit/ed0b24c1c4d23e4125ad6bd62a5994d5566e61ad)), closes [#944](https://github.com/ttoss/ttoss/issues/944)

## [2.6.21](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.16...@docs/website@2.6.21) (2026-04-07)

**Note:** Version bump only for package @docs/website

## [2.6.20](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.16...@docs/website@2.6.20) (2026-04-07)

**Note:** Version bump only for package @docs/website

## [2.6.19](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.16...@docs/website@2.6.19) (2026-04-07)

**Note:** Version bump only for package @docs/website

## [2.6.18](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.16...@docs/website@2.6.18) (2026-04-04)

**Note:** Version bump only for package @docs/website

## [2.6.17](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.16...@docs/website@2.6.17) (2026-04-04)

**Note:** Version bump only for package @docs/website

## 2.6.16 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 2.6.15 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 2.6.14 (2026-04-01)

**Note:** Version bump only for package @docs/website

## 2.6.13 (2026-04-01)

**Note:** Version bump only for package @docs/website

## 2.6.12 (2026-04-01)

**Note:** Version bump only for package @docs/website

## 2.6.11 (2026-04-01)

### Bug Fixes

- cc phone number ([#905](https://github.com/ttoss/ttoss/issues/905)) ([4c27b3f](https://github.com/ttoss/ttoss/commit/4c27b3f214016f9621781b9947664f24d6862cb5)), closes [#906](https://github.com/ttoss/ttoss/issues/906)

## 2.6.10 (2026-03-31)

### Bug Fixes

- cc phone number ([#905](https://github.com/ttoss/ttoss/issues/905)) ([4c27b3f](https://github.com/ttoss/ttoss/commit/4c27b3f214016f9621781b9947664f24d6862cb5)), closes [#906](https://github.com/ttoss/ttoss/issues/906)
- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 2.6.9 (2026-03-31)

### Bug Fixes

- cc phone number ([#905](https://github.com/ttoss/ttoss/issues/905)) ([4c27b3f](https://github.com/ttoss/ttoss/commit/4c27b3f214016f9621781b9947664f24d6862cb5)), closes [#906](https://github.com/ttoss/ttoss/issues/906)

## [2.6.8](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.7...@docs/website@2.6.8) (2026-03-31)

**Note:** Version bump only for package @docs/website

## [2.6.7](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.6...@docs/website@2.6.7) (2026-03-31)

**Note:** Version bump only for package @docs/website

## [2.6.6](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.5...@docs/website@2.6.6) (2026-03-31)

**Note:** Version bump only for package @docs/website

## [2.6.5](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.4...@docs/website@2.6.5) (2026-03-30)

**Note:** Version bump only for package @docs/website

## [2.6.4](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.3...@docs/website@2.6.4) (2026-03-24)

### Bug Fixes

- cc phone number ([#905](https://github.com/ttoss/ttoss/issues/905)) ([4c27b3f](https://github.com/ttoss/ttoss/commit/4c27b3f214016f9621781b9947664f24d6862cb5)), closes [#906](https://github.com/ttoss/ttoss/issues/906)

## [2.6.3](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.2...@docs/website@2.6.3) (2026-03-23)

**Note:** Version bump only for package @docs/website

## [2.6.2](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.1...@docs/website@2.6.2) (2026-03-20)

**Note:** Version bump only for package @docs/website

## [2.6.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.6.0...@docs/website@2.6.1) (2026-03-16)

**Note:** Version bump only for package @docs/website

# [2.6.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.11...@docs/website@2.6.0) (2026-03-09)

### Features

- carlin deploy report ([#888](https://github.com/ttoss/ttoss/issues/888)) ([7f8df3a](https://github.com/ttoss/ttoss/commit/7f8df3abf5a5047848969c416df3e31ba8339caf))

## [2.5.11](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.10...@docs/website@2.5.11) (2026-03-08)

**Note:** Version bump only for package @docs/website

## [2.5.10](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.9...@docs/website@2.5.10) (2026-03-08)

**Note:** Version bump only for package @docs/website

## [2.5.9](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.8...@docs/website@2.5.9) (2026-03-06)

**Note:** Version bump only for package @docs/website

## [2.5.8](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.7...@docs/website@2.5.8) (2026-03-05)

**Note:** Version bump only for package @docs/website

## [2.5.7](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.6...@docs/website@2.5.7) (2026-03-05)

**Note:** Version bump only for package @docs/website

## [2.5.6](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.5...@docs/website@2.5.6) (2026-03-04)

**Note:** Version bump only for package @docs/website

## [2.5.5](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.4...@docs/website@2.5.5) (2026-03-03)

**Note:** Version bump only for package @docs/website

## [2.5.4](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.3...@docs/website@2.5.4) (2026-03-03)

**Note:** Version bump only for package @docs/website

## [2.5.3](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.2...@docs/website@2.5.3) (2026-03-02)

**Note:** Version bump only for package @docs/website

## [2.5.2](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.1...@docs/website@2.5.2) (2026-02-25)

**Note:** Version bump only for package @docs/website

## [2.5.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.5.0...@docs/website@2.5.1) (2026-02-24)

**Note:** Version bump only for package @docs/website

# [2.5.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.4.4...@docs/website@2.5.0) (2026-02-15)

### Features

- react wizard ([#870](https://github.com/ttoss/ttoss/issues/870)) ([d309e78](https://github.com/ttoss/ttoss/commit/d309e78f798064c4e4e9a57cef94872c40f94d15))

## 2.4.4 (2026-01-26)

### Bug Fixes

- do not remove entire files on deploy static app ([#862](https://github.com/ttoss/ttoss/issues/862)) ([97b6b75](https://github.com/ttoss/ttoss/commit/97b6b755bd2205d77e91b3024096a5b37d441348))

## [2.4.3](https://github.com/ttoss/ttoss/compare/@docs/website@2.4.2...@docs/website@2.4.3) (2026-01-12)

### Bug Fixes

- components ([#847](https://github.com/ttoss/ttoss/issues/847)) ([f71637c](https://github.com/ttoss/ttoss/commit/f71637ceac610c0d5e830639d1fbfa053458a8bd))

## [2.4.2](https://github.com/ttoss/ttoss/compare/@docs/website@2.4.1...@docs/website@2.4.2) (2026-01-10)

### Bug Fixes

- blog ([f3f3eb6](https://github.com/ttoss/ttoss/commit/f3f3eb65518b2e8104d28facd555f08bc836d4ab))

## [2.4.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.4.0...@docs/website@2.4.1) (2026-01-10)

**Note:** Version bump only for package @docs/website

# [2.4.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.3.0...@docs/website@2.4.0) (2026-01-07)

### Features

- **carlin:** add VM deployment functionality with SSH support ([#810](https://github.com/ttoss/ttoss/issues/810)) ([9003a69](https://github.com/ttoss/ttoss/commit/9003a69309a0fa0d9cbb41647a3b9fc9f4cb3cab)), closes [#839](https://github.com/ttoss/ttoss/issues/839)

# [2.3.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.11...@docs/website@2.3.0) (2026-01-07)

### Features

- vector type ([#843](https://github.com/ttoss/ttoss/issues/843)) ([9c56f9f](https://github.com/ttoss/ttoss/commit/9c56f9feb293b85b487906b351c391fe8af303ad))

## [2.2.11](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.10...@docs/website@2.2.11) (2026-01-02)

**Note:** Version bump only for package @docs/website

## [2.2.10](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.9...@docs/website@2.2.10) (2026-01-01)

**Note:** Version bump only for package @docs/website

## [2.2.9](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.8...@docs/website@2.2.9) (2026-01-01)

**Note:** Version bump only for package @docs/website

## [2.2.8](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.7...@docs/website@2.2.8) (2025-12-30)

**Note:** Version bump only for package @docs/website

## [2.2.7](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.6...@docs/website@2.2.7) (2025-12-30)

**Note:** Version bump only for package @docs/website

## [2.2.6](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.5...@docs/website@2.2.6) (2025-12-29)

**Note:** Version bump only for package @docs/website

## [2.2.5](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.3...@docs/website@2.2.5) (2025-12-29)

**Note:** Version bump only for package @docs/website

## [2.2.3](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.2...@docs/website@2.2.3) (2025-12-29)

**Note:** Version bump only for package @docs/website

## [2.2.2](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.1...@docs/website@2.2.2) (2025-12-29)

**Note:** Version bump only for package @docs/website

## [2.2.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.2.0...@docs/website@2.2.1) (2025-12-29)

**Note:** Version bump only for package @docs/website

# [2.2.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.25...@docs/website@2.2.0) (2025-12-27)

### Features

- create http-server mcp ([#819](https://github.com/ttoss/ttoss/issues/819)) ([1566679](https://github.com/ttoss/ttoss/commit/156667902440d0de2ae2fc4729b2d5c72ddc8604))

# [2.1.0](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.25...@docs/website@2.1.0) (2025-12-27)

### Features

- create http-server mcp ([#819](https://github.com/ttoss/ttoss/issues/819)) ([1566679](https://github.com/ttoss/ttoss/commit/156667902440d0de2ae2fc4729b2d5c72ddc8604))

## [2.0.25](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.24...@docs/website@2.0.25) (2025-12-26)

**Note:** Version bump only for package @docs/website

## [2.0.24](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.23...@docs/website@2.0.24) (2025-12-23)

**Note:** Version bump only for package @docs/website

## [2.0.23](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.22...@docs/website@2.0.23) (2025-12-21)

**Note:** Version bump only for package @docs/website

## [2.0.22](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.21...@docs/website@2.0.22) (2025-12-20)

**Note:** Version bump only for package @docs/website

## [2.0.21](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.20...@docs/website@2.0.21) (2025-12-20)

**Note:** Version bump only for package @docs/website

## [2.0.20](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.19...@docs/website@2.0.20) (2025-12-18)

**Note:** Version bump only for package @docs/website

## [2.0.19](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.18...@docs/website@2.0.19) (2025-12-17)

**Note:** Version bump only for package @docs/website

## [2.0.18](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.17...@docs/website@2.0.18) (2025-12-16)

**Note:** Version bump only for package @docs/website

## [2.0.17](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.16...@docs/website@2.0.17) (2025-12-15)

**Note:** Version bump only for package @docs/website

## [2.0.16](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.15...@docs/website@2.0.16) (2025-12-15)

**Note:** Version bump only for package @docs/website

## [2.0.15](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.14...@docs/website@2.0.15) (2025-12-12)

**Note:** Version bump only for package @docs/website

## [2.0.14](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.13...@docs/website@2.0.14) (2025-12-12)

**Note:** Version bump only for package @docs/website

## [2.0.13](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.12...@docs/website@2.0.13) (2025-12-09)

**Note:** Version bump only for package @docs/website

## [2.0.12](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.11...@docs/website@2.0.12) (2025-12-08)

### Bug Fixes

- blog ([9e3d34e](https://github.com/ttoss/ttoss/commit/9e3d34e821d5c63ff34fe1c576ca2410e85703a6))

## [2.0.11](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.10...@docs/website@2.0.11) (2025-12-08)

**Note:** Version bump only for package @docs/website

## [2.0.10](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.9...@docs/website@2.0.10) (2025-12-07)

**Note:** Version bump only for package @docs/website

## [2.0.9](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.8...@docs/website@2.0.9) (2025-12-07)

### Bug Fixes

- blog title ([6455aba](https://github.com/ttoss/ttoss/commit/6455abaa38d44f701b4ca19f431aa4aead509615))

## [2.0.8](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.7...@docs/website@2.0.8) (2025-12-07)

**Note:** Version bump only for package @docs/website

## [2.0.7](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.6...@docs/website@2.0.7) (2025-12-06)

### Bug Fixes

- agentic principles structure ([8eb6937](https://github.com/ttoss/ttoss/commit/8eb6937981ee647479d7259179d0eebf9d3667b2))

## [2.0.6](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.5...@docs/website@2.0.6) (2025-12-06)

**Note:** Version bump only for package @docs/website

## [2.0.5](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.4...@docs/website@2.0.5) (2025-12-05)

**Note:** Version bump only for package @docs/website

## [2.0.4](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.3...@docs/website@2.0.4) (2025-12-05)

**Note:** Version bump only for package @docs/website

## [2.0.3](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.2...@docs/website@2.0.3) (2025-12-04)

**Note:** Version bump only for package @docs/website

## 2.0.2 (2025-12-04)

**Note:** Version bump only for package @docs/website

## [2.0.1](https://github.com/ttoss/ttoss/compare/@docs/website@2.0.0...@docs/website@2.0.1) (2025-11-24)

**Note:** Version bump only for package @docs/website

# [2.0.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.13...@docs/website@2.0.0) (2025-11-24)

- Refactor form components to support TooltipIcon and improve documentation (#773) ([248c32a](https://github.com/ttoss/ttoss/commit/248c32a6d1beabda44df3363df9183ec26914cad)), closes [#773](https://github.com/ttoss/ttoss/issues/773)

### BREAKING CHANGES

- FormField component now uses labelTooltip
  instead of tooltip prop. This clarifies that the tooltip
  describes the label/field, distinguishing it from potential
  future tooltips for hints or icons.

Updated components:

- FormField (type definition)
- FormFieldCheckbox, FormFieldRadio, FormFieldRadioCard
- FormFieldRadioCardIcony, FormFieldSelect, FormFieldSwitch
- FormFieldTextarea, Brazil/FormFieldPhone, Brazil/FormFieldCNPJ

* feat(forms): add leadingIcon/trailingIcon support to input components

Add icon support to FormField input components:

- FormFieldInput: supports both leadingIcon and trailingIcon
- FormFieldPassword: supports leadingIcon only
  (trailingIcon reserved for show/hide password toggle)
- FormFieldNumericFormat: supports both icons via customInput
- FormFieldPatternFormat: supports both icons via customInput

Coverage improved: 93.56% statements (+3.97%), 89.14% branches (+6.97%)

- docs(storybook): add TooltipIcon stories and update FormField examples

* Add comprehensive TooltipIcon component stories (12 variants)
* Add leadingIcon/trailingIcon examples to FormFieldInput
* Add leadingIcon example to FormFieldPassword
* Update all Form stories to use labelTooltip prop

- fix: tests

## [1.58.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.12...@docs/website@1.58.13) (2025-11-24)

**Note:** Version bump only for package @docs/website

## [1.58.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.11...@docs/website@1.58.12) (2025-11-23)

**Note:** Version bump only for package @docs/website

## [1.58.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.10...@docs/website@1.58.11) (2025-11-23)

**Note:** Version bump only for package @docs/website

## [1.58.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.9...@docs/website@1.58.10) (2025-11-22)

**Note:** Version bump only for package @docs/website

## [1.58.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.8...@docs/website@1.58.9) (2025-11-22)

**Note:** Version bump only for package @docs/website

## [1.58.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.7...@docs/website@1.58.8) (2025-11-21)

**Note:** Version bump only for package @docs/website

## [1.58.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.6...@docs/website@1.58.7) (2025-11-19)

**Note:** Version bump only for package @docs/website

## [1.58.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.5...@docs/website@1.58.6) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [1.58.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.4...@docs/website@1.58.5) (2025-10-12)

**Note:** Version bump only for package @docs/website

## [1.58.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.3...@docs/website@1.58.4) (2025-10-12)

**Note:** Version bump only for package @docs/website

## 1.58.3 (2025-10-12)

### Bug Fixes

- docs ([044c673](https://github.com/ttoss/ttoss/commit/044c6731751e8b3ad2d51399e9407e0621f3df78))

## [1.58.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.1...@docs/website@1.58.2) (2025-09-03)

**Note:** Version bump only for package @docs/website

## [1.58.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.58.0...@docs/website@1.58.1) (2025-09-02)

**Note:** Version bump only for package @docs/website

# [1.58.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.57.0...@docs/website@1.58.0) (2025-09-02)

### Features

- cloud auth lambda triggers ([#724](https://github.com/ttoss/ttoss/issues/724)) ([78d268a](https://github.com/ttoss/ttoss/commit/78d268a19bf82bc7c9a449fc4f672d6cd66aba51))

# [1.57.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.9...@docs/website@1.57.0) (2025-08-15)

### Features

- react auth core ([#722](https://github.com/ttoss/ttoss/issues/722)) ([027faed](https://github.com/ttoss/ttoss/commit/027faedc769a2449f1b92a51472106ba116fbcf6))

## [1.56.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.8...@docs/website@1.56.9) (2025-08-06)

### Bug Fixes

- esbuild build ts ([#721](https://github.com/ttoss/ttoss/issues/721)) ([13783ef](https://github.com/ttoss/ttoss/commit/13783efe5ad42c30463e300dfff96896c693cb14))

## [1.56.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.7...@docs/website@1.56.8) (2025-08-05)

**Note:** Version bump only for package @docs/website

## [1.56.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.6...@docs/website@1.56.7) (2025-07-29)

**Note:** Version bump only for package @docs/website

## [1.56.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.5...@docs/website@1.56.6) (2025-07-28)

**Note:** Version bump only for package @docs/website

## [1.56.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.4...@docs/website@1.56.5) (2025-07-23)

**Note:** Version bump only for package @docs/website

## [1.56.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.3...@docs/website@1.56.4) (2025-07-14)

**Note:** Version bump only for package @docs/website

## [1.56.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.2...@docs/website@1.56.3) (2025-07-09)

**Note:** Version bump only for package @docs/website

## [1.56.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.1...@docs/website@1.56.2) (2025-07-04)

**Note:** Version bump only for package @docs/website

## [1.56.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.56.0...@docs/website@1.56.1) (2025-06-30)

**Note:** Version bump only for package @docs/website

# [1.56.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.10...@docs/website@1.56.0) (2025-06-30)

### Features

- docs color tokens ([#625](https://github.com/ttoss/ttoss/issues/625)) ([5826a91](https://github.com/ttoss/ttoss/commit/5826a91292852f69b87dfbce1391230a4f33e752))

## [1.55.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.9...@docs/website@1.55.10) (2025-06-29)

**Note:** Version bump only for package @docs/website

## [1.55.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.8...@docs/website@1.55.9) (2025-06-20)

**Note:** Version bump only for package @docs/website

## [1.55.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.7...@docs/website@1.55.8) (2025-06-20)

**Note:** Version bump only for package @docs/website

## 1.55.7 (2025-06-10)

### Bug Fixes

- website build ([e0d17c0](https://github.com/ttoss/ttoss/commit/e0d17c03f159b474b03938033ed7cc2025269d71))

## [1.55.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.5...@docs/website@1.55.6) (2025-04-09)

**Note:** Version bump only for package @docs/website

## 1.55.5 (2025-03-02)

### Bug Fixes

- eslint config ([#679](https://github.com/ttoss/ttoss/issues/679)) ([060a8d4](https://github.com/ttoss/ttoss/commit/060a8d44c2acbeb63074ed1513b198c160488df7))

## [1.55.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.3...@docs/website@1.55.4) (2025-01-07)

**Note:** Version bump only for package @docs/website

## [1.55.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.2...@docs/website@1.55.3) (2025-01-02)

**Note:** Version bump only for package @docs/website

## [1.55.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.1...@docs/website@1.55.2) (2025-01-01)

**Note:** Version bump only for package @docs/website

## [1.55.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.55.0...@docs/website@1.55.1) (2024-12-31)

**Note:** Version bump only for package @docs/website

# [1.55.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.54.2...@docs/website@1.55.0) (2024-12-31)

### Features

- update to nodejs20 ([#633](https://github.com/ttoss/ttoss/issues/633)) ([cdc68c6](https://github.com/ttoss/ttoss/commit/cdc68c631c05ed1814ca1fc34e2cd52ba4a67172))

## [1.54.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.54.1...@docs/website@1.54.2) (2024-12-31)

**Note:** Version bump only for package @docs/website

## [1.54.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.54.0...@docs/website@1.54.1) (2024-12-17)

**Note:** Version bump only for package @docs/website

# 1.54.0 (2024-12-05)

### Bug Fixes

- docs add new package ([f996740](https://github.com/ttoss/ttoss/commit/f9967409b10d47d56c442ab949adeaaee48698ec))

### Features

- add type module to auth-core ([209427d](https://github.com/ttoss/ttoss/commit/209427dae2448ff568ccce688a9141f5c8791e96))

## [1.53.15](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.14...@docs/website@1.53.15) (2024-12-02)

**Note:** Version bump only for package @docs/website

## [1.53.14](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.13...@docs/website@1.53.14) (2024-11-27)

**Note:** Version bump only for package @docs/website

## [1.53.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.12...@docs/website@1.53.13) (2024-11-26)

**Note:** Version bump only for package @docs/website

## [1.53.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.11...@docs/website@1.53.12) (2024-11-18)

**Note:** Version bump only for package @docs/website

## [1.53.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.10...@docs/website@1.53.11) (2024-11-18)

**Note:** Version bump only for package @docs/website

## [1.53.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.9...@docs/website@1.53.10) (2024-11-18)

**Note:** Version bump only for package @docs/website

## [1.53.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.8...@docs/website@1.53.9) (2024-11-18)

**Note:** Version bump only for package @docs/website

## [1.53.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.7...@docs/website@1.53.8) (2024-11-18)

### Bug Fixes

- issue 610 ([#612](https://github.com/ttoss/ttoss/issues/612)) ([721c1e5](https://github.com/ttoss/ttoss/commit/721c1e5cefb4467b9cadbd22ca34783de71236e0))

## [1.53.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.6...@docs/website@1.53.7) (2024-11-18)

**Note:** Version bump only for package @docs/website

## [1.53.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.5...@docs/website@1.53.6) (2024-10-15)

**Note:** Version bump only for package @docs/website

## [1.53.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.4...@docs/website@1.53.5) (2024-10-09)

**Note:** Version bump only for package @docs/website

## [1.53.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.3...@docs/website@1.53.4) (2024-10-03)

**Note:** Version bump only for package @docs/website

## [1.53.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.2...@docs/website@1.53.3) (2024-10-03)

**Note:** Version bump only for package @docs/website

## [1.53.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.1...@docs/website@1.53.2) (2024-10-02)

**Note:** Version bump only for package @docs/website

## [1.53.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.53.0...@docs/website@1.53.1) (2024-10-01)

**Note:** Version bump only for package @docs/website

# [1.53.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.52.1...@docs/website@1.53.0) (2024-09-27)

### Features

- create http-server package ([#598](https://github.com/ttoss/ttoss/issues/598)) ([b285dc6](https://github.com/ttoss/ttoss/commit/b285dc6f976cdb8cef916306021d3343146d401e))

## [1.52.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.52.0...@docs/website@1.52.1) (2024-09-26)

**Note:** Version bump only for package @docs/website

# [1.52.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.15...@docs/website@1.52.0) (2024-09-26)

### Features

- implement postgresdb packages ([#596](https://github.com/ttoss/ttoss/issues/596)) ([e1f770a](https://github.com/ttoss/ttoss/commit/e1f770a1f996ab34a66376e384188c65366bd5db))

## [1.51.15](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.14...@docs/website@1.51.15) (2024-09-17)

**Note:** Version bump only for package @docs/website

## [1.51.14](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.13...@docs/website@1.51.14) (2024-09-17)

**Note:** Version bump only for package @docs/website

## [1.51.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.12...@docs/website@1.51.13) (2024-09-17)

**Note:** Version bump only for package @docs/website

## [1.51.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.11...@docs/website@1.51.12) (2024-09-17)

**Note:** Version bump only for package @docs/website

## [1.51.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.10...@docs/website@1.51.11) (2024-09-17)

**Note:** Version bump only for package @docs/website

## [1.51.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.9...@docs/website@1.51.10) (2024-09-11)

**Note:** Version bump only for package @docs/website

## [1.51.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.8...@docs/website@1.51.9) (2024-09-11)

**Note:** Version bump only for package @docs/website

## [1.51.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.7...@docs/website@1.51.8) (2024-09-10)

**Note:** Version bump only for package @docs/website

## [1.51.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.6...@docs/website@1.51.7) (2024-09-03)

**Note:** Version bump only for package @docs/website

## [1.51.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.5...@docs/website@1.51.6) (2024-08-29)

**Note:** Version bump only for package @docs/website

## [1.51.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.4...@docs/website@1.51.5) (2024-08-28)

**Note:** Version bump only for package @docs/website

## [1.51.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.3...@docs/website@1.51.4) (2024-08-27)

**Note:** Version bump only for package @docs/website

## [1.51.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.2...@docs/website@1.51.3) (2024-08-20)

**Note:** Version bump only for package @docs/website

## [1.51.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.51.1...@docs/website@1.51.2) (2024-08-20)

### Bug Fixes

- syncpack error ([#576](https://github.com/ttoss/ttoss/issues/576)) ([c878d46](https://github.com/ttoss/ttoss/commit/c878d46893696d394d4952d2d4bcb26cd2bee733))

## 1.51.1 (2024-08-15)

### Bug Fixes

- change package name ([223ac3c](https://github.com/ttoss/ttoss/commit/223ac3cebe0c047e9a91e464de2151fc06187eee))

# [1.51.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.50.5...@docs/website@1.51.0) (2024-08-02)

### Features

- create cloud vpc ([#565](https://github.com/ttoss/ttoss/issues/565)) ([612619c](https://github.com/ttoss/ttoss/commit/612619cfd28fdae2e63013c91f919a392d7ffa3a))

## [1.50.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.50.4...@docs/website@1.50.5) (2024-06-28)

**Note:** Version bump only for package @docs/website

## [1.50.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.50.3...@docs/website@1.50.4) (2024-06-10)

### Bug Fixes

- turbo config ([6217569](https://github.com/ttoss/ttoss/commit/6217569eb54518a74f6fa48bc0982fd0484d671b))

## [1.50.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.50.2...@docs/website@1.50.3) (2024-06-10)

**Note:** Version bump only for package @docs/website

## [1.50.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.50.1...@docs/website@1.50.2) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))

## [1.50.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.50.0...@docs/website@1.50.1) (2024-05-31)

**Note:** Version bump only for package @docs/website

# [1.50.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.49.0...@docs/website@1.50.0) (2024-05-29)

### Features

- allow parameters as object ([#557](https://github.com/ttoss/ttoss/issues/557)) ([f1ab8a1](https://github.com/ttoss/ttoss/commit/f1ab8a1e0543fbad0b71c83aef2d4d598c766336))

# [1.49.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.48.2...@docs/website@1.49.0) (2024-05-20)

### Features

- add environment variables to cloudformation template and config ([#556](https://github.com/ttoss/ttoss/issues/556)) ([2933524](https://github.com/ttoss/ttoss/commit/2933524b02dfad240acd4d0634e75520f44b018d))

## [1.48.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.48.1...@docs/website@1.48.2) (2024-05-20)

**Note:** Version bump only for package @docs/website

## [1.48.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.48.0...@docs/website@1.48.1) (2024-05-18)

**Note:** Version bump only for package @docs/website

# [1.48.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.47.1...@docs/website@1.48.0) (2024-05-18)

### Features

- add esm or cjs for format ([#553](https://github.com/ttoss/ttoss/issues/553)) ([1c554ed](https://github.com/ttoss/ttoss/commit/1c554ede0f62c49d1c5947562a46995a967cee93))

## [1.47.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.47.0...@docs/website@1.47.1) (2024-05-16)

**Note:** Version bump only for package @docs/website

# [1.47.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.46.1...@docs/website@1.47.0) (2024-05-16)

### Features

- issue 549 ([#550](https://github.com/ttoss/ttoss/issues/550)) ([71514c4](https://github.com/ttoss/ttoss/commit/71514c4cffec1a2de18a8315b20a9458193ad1a1))
- saves latest-deploy.json carlin ([#552](https://github.com/ttoss/ttoss/issues/552)) ([208fd44](https://github.com/ttoss/ttoss/commit/208fd443259b19938d5442c46abf120d2b767fc6))

## [1.46.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.46.0...@docs/website@1.46.1) (2024-05-14)

**Note:** Version bump only for package @docs/website

# [1.46.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.24...@docs/website@1.46.0) (2024-05-14)

### Features

- issue 546 ([#547](https://github.com/ttoss/ttoss/issues/547)) ([2d70a75](https://github.com/ttoss/ttoss/commit/2d70a75f4690a3daeaafa6a791b4e1de30bd95b1))

## [1.45.24](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.23...@docs/website@1.45.24) (2024-05-12)

**Note:** Version bump only for package @docs/website

## [1.45.23](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.22...@docs/website@1.45.23) (2024-05-12)

**Note:** Version bump only for package @docs/website

## [1.45.22](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.21...@docs/website@1.45.22) (2024-05-04)

**Note:** Version bump only for package @docs/website

## [1.45.21](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.20...@docs/website@1.45.21) (2024-05-04)

### Bug Fixes

- read cloudformation template ([#539](https://github.com/ttoss/ttoss/issues/539)) ([6ad9027](https://github.com/ttoss/ttoss/commit/6ad90279d2bd7fb8be051134b73f61babd3637c7))

## [1.45.20](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.19...@docs/website@1.45.20) (2024-04-30)

**Note:** Version bump only for package @docs/website

## [1.45.19](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.18...@docs/website@1.45.19) (2024-04-27)

**Note:** Version bump only for package @docs/website

## [1.45.18](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.17...@docs/website@1.45.18) (2024-04-26)

**Note:** Version bump only for package @docs/website

## [1.45.17](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.16...@docs/website@1.45.17) (2024-04-17)

**Note:** Version bump only for package @docs/website

## [1.45.16](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.15...@docs/website@1.45.16) (2024-04-17)

**Note:** Version bump only for package @docs/website

## [1.45.15](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.14...@docs/website@1.45.15) (2024-04-15)

**Note:** Version bump only for package @docs/website

## [1.45.14](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.13...@docs/website@1.45.14) (2024-04-11)

**Note:** Version bump only for package @docs/website

## [1.45.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.12...@docs/website@1.45.13) (2024-04-09)

**Note:** Version bump only for package @docs/website

## [1.45.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.11...@docs/website@1.45.12) (2024-04-08)

**Note:** Version bump only for package @docs/website

## [1.45.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.10...@docs/website@1.45.11) (2024-04-08)

**Note:** Version bump only for package @docs/website

## [1.45.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.9...@docs/website@1.45.10) (2024-04-05)

**Note:** Version bump only for package @docs/website

## [1.45.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.8...@docs/website@1.45.9) (2024-04-02)

**Note:** Version bump only for package @docs/website

## [1.45.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.7...@docs/website@1.45.8) (2024-03-28)

**Note:** Version bump only for package @docs/website

## [1.45.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.6...@docs/website@1.45.7) (2024-03-27)

**Note:** Version bump only for package @docs/website

## [1.45.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.5...@docs/website@1.45.6) (2024-03-12)

**Note:** Version bump only for package @docs/website

## [1.45.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.4...@docs/website@1.45.5) (2024-03-07)

### Bug Fixes

- configure spa ([#508](https://github.com/ttoss/ttoss/issues/508)) ([74d3dca](https://github.com/ttoss/ttoss/commit/74d3dcaa3a1e396a5af08d57d39b71c664f722d8))

## [1.45.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.3...@docs/website@1.45.4) (2024-03-07)

**Note:** Version bump only for package @docs/website

## [1.45.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.2...@docs/website@1.45.3) (2024-03-06)

**Note:** Version bump only for package @docs/website

## [1.45.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.1...@docs/website@1.45.2) (2024-03-04)

**Note:** Version bump only for package @docs/website

## [1.45.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.45.0...@docs/website@1.45.1) (2024-02-29)

**Note:** Version bump only for package @docs/website

# [1.45.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.14...@docs/website@1.45.0) (2024-02-26)

### Features

- challenge first version ([#495](https://github.com/ttoss/ttoss/issues/495)) ([d7ef71d](https://github.com/ttoss/ttoss/commit/d7ef71d0605910d46710d572ce022d627e17d8cd))

## [1.44.14](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.13...@docs/website@1.44.14) (2024-02-24)

**Note:** Version bump only for package @docs/website

## [1.44.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.12...@docs/website@1.44.13) (2024-02-23)

**Note:** Version bump only for package @docs/website

## [1.44.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.11...@docs/website@1.44.12) (2024-02-22)

**Note:** Version bump only for package @docs/website

## [1.44.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.10...@docs/website@1.44.11) (2024-02-21)

**Note:** Version bump only for package @docs/website

## [1.44.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.9...@docs/website@1.44.10) (2024-02-21)

**Note:** Version bump only for package @docs/website

## [1.44.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.8...@docs/website@1.44.9) (2024-02-16)

**Note:** Version bump only for package @docs/website

## [1.44.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.7...@docs/website@1.44.8) (2024-02-15)

**Note:** Version bump only for package @docs/website

## [1.44.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.6...@docs/website@1.44.7) (2024-02-13)

**Note:** Version bump only for package @docs/website

## [1.44.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.5...@docs/website@1.44.6) (2024-02-01)

**Note:** Version bump only for package @docs/website

## [1.44.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.4...@docs/website@1.44.5) (2024-01-31)

**Note:** Version bump only for package @docs/website

## [1.44.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.3...@docs/website@1.44.4) (2024-01-30)

**Note:** Version bump only for package @docs/website

## [1.44.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.2...@docs/website@1.44.3) (2024-01-29)

**Note:** Version bump only for package @docs/website

## [1.44.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.1...@docs/website@1.44.2) (2024-01-12)

**Note:** Version bump only for package @docs/website

## [1.44.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.44.0...@docs/website@1.44.1) (2024-01-12)

**Note:** Version bump only for package @docs/website

# [1.44.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.43.1...@docs/website@1.44.0) (2024-01-12)

### Features

- ids package ([#473](https://github.com/ttoss/ttoss/issues/473)) ([6de85e9](https://github.com/ttoss/ttoss/commit/6de85e9f8ce00a7044084b9765886d8ddd3a2dc4))

## [1.43.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.43.0...@docs/website@1.43.1) (2024-01-10)

**Note:** Version bump only for package @docs/website

# [1.43.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.38...@docs/website@1.43.0) (2024-01-04)

### Features

- feature flags ([#471](https://github.com/ttoss/ttoss/issues/471)) ([52dd078](https://github.com/ttoss/ttoss/commit/52dd078ba6df95fc345afcff5d4e61497b22da8a))

## [1.42.38](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.37...@docs/website@1.42.38) (2024-01-03)

**Note:** Version bump only for package @docs/website

## [1.42.37](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.36...@docs/website@1.42.37) (2024-01-02)

**Note:** Version bump only for package @docs/website

## [1.42.36](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.35...@docs/website@1.42.36) (2024-01-02)

**Note:** Version bump only for package @docs/website

## [1.42.35](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.34...@docs/website@1.42.35) (2023-12-22)

**Note:** Version bump only for package @docs/website

## [1.42.34](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.33...@docs/website@1.42.34) (2023-12-20)

**Note:** Version bump only for package @docs/website

## [1.42.33](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.32...@docs/website@1.42.33) (2023-12-19)

**Note:** Version bump only for package @docs/website

## [1.42.32](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.31...@docs/website@1.42.32) (2023-12-14)

**Note:** Version bump only for package @docs/website

## [1.42.31](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.30...@docs/website@1.42.31) (2023-12-12)

### Bug Fixes

- upload template when size is big ([#453](https://github.com/ttoss/ttoss/issues/453)) ([59371b7](https://github.com/ttoss/ttoss/commit/59371b7eb9befa006ffe316541f60dfc534dcbd4))

## [1.42.30](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.29...@docs/website@1.42.30) (2023-12-08)

**Note:** Version bump only for package @docs/website

## [1.42.29](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.28...@docs/website@1.42.29) (2023-12-05)

### Bug Fixes

- carlin generate env algorithm ([#447](https://github.com/ttoss/ttoss/issues/447)) ([7a8789f](https://github.com/ttoss/ttoss/commit/7a8789ff662dcff1cc5870a7ca7d72e578179020))

## [1.42.28](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.27...@docs/website@1.42.28) (2023-12-04)

**Note:** Version bump only for package @docs/website

## [1.42.27](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.26...@docs/website@1.42.27) (2023-12-01)

**Note:** Version bump only for package @docs/website

## [1.42.26](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.25...@docs/website@1.42.26) (2023-12-01)

**Note:** Version bump only for package @docs/website

## [1.42.25](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.24...@docs/website@1.42.25) (2023-11-28)

### Bug Fixes

- remove exports and change to module ([#435](https://github.com/ttoss/ttoss/issues/435)) ([4e6ea74](https://github.com/ttoss/ttoss/commit/4e6ea74fbf646df3f677221ebad78becca2c26d4))

## [1.42.24](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.23...@docs/website@1.42.24) (2023-11-23)

**Note:** Version bump only for package @docs/website

## [1.42.23](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.22...@docs/website@1.42.23) (2023-11-23)

**Note:** Version bump only for package @docs/website

## [1.42.22](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.21...@docs/website@1.42.22) (2023-11-23)

**Note:** Version bump only for package @docs/website

## [1.42.21](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.20...@docs/website@1.42.21) (2023-11-22)

**Note:** Version bump only for package @docs/website

## [1.42.20](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.19...@docs/website@1.42.20) (2023-10-30)

**Note:** Version bump only for package @docs/website

## [1.42.19](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.18...@docs/website@1.42.19) (2023-10-26)

**Note:** Version bump only for package @docs/website

## [1.42.18](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.17...@docs/website@1.42.18) (2023-10-19)

**Note:** Version bump only for package @docs/website

## [1.42.17](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.16...@docs/website@1.42.17) (2023-10-16)

**Note:** Version bump only for package @docs/website

## [1.42.16](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.15...@docs/website@1.42.16) (2023-10-13)

**Note:** Version bump only for package @docs/website

## [1.42.15](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.14...@docs/website@1.42.15) (2023-10-10)

**Note:** Version bump only for package @docs/website

## [1.42.14](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.13...@docs/website@1.42.14) (2023-10-04)

**Note:** Version bump only for package @docs/website

## [1.42.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.12...@docs/website@1.42.13) (2023-10-03)

**Note:** Version bump only for package @docs/website

## [1.42.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.11...@docs/website@1.42.12) (2023-09-27)

**Note:** Version bump only for package @docs/website

## [1.42.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.10...@docs/website@1.42.11) (2023-09-26)

**Note:** Version bump only for package @docs/website

## [1.42.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.9...@docs/website@1.42.10) (2023-09-26)

**Note:** Version bump only for package @docs/website

## [1.42.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.8...@docs/website@1.42.9) (2023-09-13)

**Note:** Version bump only for package @docs/website

## [1.42.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.7...@docs/website@1.42.8) (2023-08-28)

**Note:** Version bump only for package @docs/website

## [1.42.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.6...@docs/website@1.42.7) (2023-08-23)

**Note:** Version bump only for package @docs/website

## [1.42.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.5...@docs/website@1.42.6) (2023-08-22)

**Note:** Version bump only for package @docs/website

## [1.42.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.4...@docs/website@1.42.5) (2023-08-22)

**Note:** Version bump only for package @docs/website

## [1.42.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.3...@docs/website@1.42.4) (2023-08-21)

**Note:** Version bump only for package @docs/website

## [1.42.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.2...@docs/website@1.42.3) (2023-08-19)

**Note:** Version bump only for package @docs/website

## [1.42.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.1...@docs/website@1.42.2) (2023-08-16)

**Note:** Version bump only for package @docs/website

## [1.42.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.42.0...@docs/website@1.42.1) (2023-08-16)

### Bug Fixes

- carlin generate env ([#406](https://github.com/ttoss/ttoss/issues/406)) ([153ba71](https://github.com/ttoss/ttoss/commit/153ba71643461cdae076d3ba5779655f4988232c))

# [1.42.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.17...@docs/website@1.42.0) (2023-08-15)

### Features

- create ttoss react-icons package ([#404](https://github.com/ttoss/ttoss/issues/404)) ([cd4c990](https://github.com/ttoss/ttoss/commit/cd4c990743da9bfd9d243d84adc38ad778824cc5))

## [1.41.17](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.16...@docs/website@1.41.17) (2023-08-15)

**Note:** Version bump only for package @docs/website

## [1.41.16](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.15...@docs/website@1.41.16) (2023-08-11)

**Note:** Version bump only for package @docs/website

## [1.41.15](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.14...@docs/website@1.41.15) (2023-08-03)

**Note:** Version bump only for package @docs/website

## [1.41.14](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.13...@docs/website@1.41.14) (2023-07-30)

**Note:** Version bump only for package @docs/website

## [1.41.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.12...@docs/website@1.41.13) (2023-07-17)

**Note:** Version bump only for package @docs/website

## [1.41.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.11...@docs/website@1.41.12) (2023-07-13)

**Note:** Version bump only for package @docs/website

## [1.41.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.10...@docs/website@1.41.11) (2023-07-06)

**Note:** Version bump only for package @docs/website

## [1.41.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.9...@docs/website@1.41.10) (2023-07-05)

**Note:** Version bump only for package @docs/website

## [1.41.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.8...@docs/website@1.41.9) (2023-07-05)

**Note:** Version bump only for package @docs/website

## [1.41.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.7...@docs/website@1.41.8) (2023-06-19)

**Note:** Version bump only for package @docs/website

## [1.41.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.6...@docs/website@1.41.7) (2023-06-19)

**Note:** Version bump only for package @docs/website

## [1.41.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.5...@docs/website@1.41.6) (2023-06-12)

**Note:** Version bump only for package @docs/website

## [1.41.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.4...@docs/website@1.41.5) (2023-06-12)

**Note:** Version bump only for package @docs/website

## [1.41.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.3...@docs/website@1.41.4) (2023-06-12)

**Note:** Version bump only for package @docs/website

## [1.41.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.2...@docs/website@1.41.3) (2023-06-09)

**Note:** Version bump only for package @docs/website

## [1.41.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.1...@docs/website@1.41.2) (2023-06-06)

### Bug Fixes

- eslint next ([#382](https://github.com/ttoss/ttoss/issues/382)) ([08e1c94](https://github.com/ttoss/ttoss/commit/08e1c947755e5c0d5d0c2c13c86a006bf200e8b6))

## [1.41.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.41.0...@docs/website@1.41.1) (2023-06-06)

**Note:** Version bump only for package @docs/website

# [1.41.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.40.4...@docs/website@1.41.0) (2023-06-05)

### Features

- improve layouts module ([#377](https://github.com/ttoss/ttoss/issues/377)) ([f1d1578](https://github.com/ttoss/ttoss/commit/f1d15781930a8ec7d86e8f8c92f42335157ce7e2))

## [1.40.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.40.3...@docs/website@1.40.4) (2023-06-02)

**Note:** Version bump only for package @docs/website

## [1.40.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.40.2...@docs/website@1.40.3) (2023-06-02)

**Note:** Version bump only for package @docs/website

## [1.40.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.40.1...@docs/website@1.40.2) (2023-06-01)

**Note:** Version bump only for package @docs/website

## [1.40.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.40.0...@docs/website@1.40.1) (2023-05-30)

**Note:** Version bump only for package @docs/website

# [1.40.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.39.2...@docs/website@1.40.0) (2023-05-29)

### Features

- ttoss-monorepo setup ([#369](https://github.com/ttoss/ttoss/issues/369)) ([e3eaf57](https://github.com/ttoss/ttoss/commit/e3eaf579c3ec5e60400d6b6d1db715e887ffe464))

## [1.39.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.39.1...@docs/website@1.39.2) (2023-05-27)

**Note:** Version bump only for package @docs/website

## [1.39.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.39.0...@docs/website@1.39.1) (2023-05-26)

**Note:** Version bump only for package @docs/website

# [1.39.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.12...@docs/website@1.39.0) (2023-05-25)

### Features

- add graphql-api-server ([#365](https://github.com/ttoss/ttoss/issues/365)) ([1a4b03b](https://github.com/ttoss/ttoss/commit/1a4b03bac44cda154ee117940a92ad26f4e3759c))

## [1.38.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.11...@docs/website@1.38.12) (2023-05-24)

**Note:** Version bump only for package @docs/website

## [1.38.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.10...@docs/website@1.38.11) (2023-05-23)

**Note:** Version bump only for package @docs/website

## [1.38.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.9...@docs/website@1.38.10) (2023-05-23)

**Note:** Version bump only for package @docs/website

## [1.38.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.8...@docs/website@1.38.9) (2023-05-22)

**Note:** Version bump only for package @docs/website

## [1.38.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.7...@docs/website@1.38.8) (2023-05-19)

**Note:** Version bump only for package @docs/website

## [1.38.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.6...@docs/website@1.38.7) (2023-05-19)

**Note:** Version bump only for package @docs/website

## [1.38.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.5...@docs/website@1.38.6) (2023-05-17)

**Note:** Version bump only for package @docs/website

## [1.38.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.4...@docs/website@1.38.5) (2023-05-16)

**Note:** Version bump only for package @docs/website

## [1.38.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.3...@docs/website@1.38.4) (2023-05-16)

**Note:** Version bump only for package @docs/website

## [1.38.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.2...@docs/website@1.38.3) (2023-05-14)

**Note:** Version bump only for package @docs/website

## [1.38.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.1...@docs/website@1.38.2) (2023-05-12)

**Note:** Version bump only for package @docs/website

## [1.38.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.38.0...@docs/website@1.38.1) (2023-05-12)

**Note:** Version bump only for package @docs/website

# [1.38.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.37.1...@docs/website@1.38.0) (2023-05-11)

### Features

- graphql api ([#341](https://github.com/ttoss/ttoss/issues/341)) ([a7c6759](https://github.com/ttoss/ttoss/commit/a7c6759c50c9af3f8df78d087c37d35a0bfa743f))

## [1.37.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.37.0...@docs/website@1.37.1) (2023-05-10)

**Note:** Version bump only for package @docs/website

# [1.37.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.36.1...@docs/website@1.37.0) (2023-05-09)

### Features

- add deploy vercel on carlin ([#336](https://github.com/ttoss/ttoss/issues/336)) ([9ca2994](https://github.com/ttoss/ttoss/commit/9ca2994ba1a1050028254c48e22c3fb1a41a086d))

## [1.36.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.36.0...@docs/website@1.36.1) (2023-05-08)

**Note:** Version bump only for package @docs/website

# [1.36.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.41...@docs/website@1.36.0) (2023-05-06)

### Features

- modal component working ([#333](https://github.com/ttoss/ttoss/issues/333)) ([adbf424](https://github.com/ttoss/ttoss/commit/adbf424b46aead19028b998c6e99ed8b2b7a8eb8))

## [1.35.41](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.40...@docs/website@1.35.41) (2023-05-03)

**Note:** Version bump only for package @docs/website

## [1.35.40](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.39...@docs/website@1.35.40) (2023-05-03)

**Note:** Version bump only for package @docs/website

## [1.35.39](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.38...@docs/website@1.35.39) (2023-05-02)

**Note:** Version bump only for package @docs/website

## [1.35.38](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.37...@docs/website@1.35.38) (2023-05-02)

**Note:** Version bump only for package @docs/website

## [1.35.37](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.36...@docs/website@1.35.37) (2023-05-01)

**Note:** Version bump only for package @docs/website

## [1.35.36](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.35...@docs/website@1.35.36) (2023-04-28)

**Note:** Version bump only for package @docs/website

## [1.35.35](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.34...@docs/website@1.35.35) (2023-04-28)

**Note:** Version bump only for package @docs/website

## [1.35.34](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.33...@docs/website@1.35.34) (2023-04-27)

**Note:** Version bump only for package @docs/website

## [1.35.33](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.32...@docs/website@1.35.33) (2023-04-27)

**Note:** Version bump only for package @docs/website

## [1.35.32](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.31...@docs/website@1.35.32) (2023-04-26)

**Note:** Version bump only for package @docs/website

## [1.35.31](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.30...@docs/website@1.35.31) (2023-04-26)

**Note:** Version bump only for package @docs/website

## [1.35.30](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.29...@docs/website@1.35.30) (2023-04-26)

**Note:** Version bump only for package @docs/website

## [1.35.29](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.28...@docs/website@1.35.29) (2023-04-26)

**Note:** Version bump only for package @docs/website

## [1.35.28](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.27...@docs/website@1.35.28) (2023-04-25)

**Note:** Version bump only for package @docs/website

## [1.35.27](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.26...@docs/website@1.35.27) (2023-04-25)

**Note:** Version bump only for package @docs/website

## [1.35.26](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.25...@docs/website@1.35.26) (2023-04-25)

**Note:** Version bump only for package @docs/website

## [1.35.25](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.24...@docs/website@1.35.25) (2023-04-25)

**Note:** Version bump only for package @docs/website

## [1.35.24](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.23...@docs/website@1.35.24) (2023-04-25)

**Note:** Version bump only for package @docs/website

## [1.35.23](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.22...@docs/website@1.35.23) (2023-04-24)

**Note:** Version bump only for package @docs/website

## 1.35.22 (2023-04-23)

### Bug Fixes

- i18n compile ([#279](https://github.com/ttoss/ttoss/issues/279)) ([d7a08c3](https://github.com/ttoss/ttoss/commit/d7a08c3e3f7cfc3eddeb81bd5ee93dadea09e6a0))
- use tag sha because of turbo error ([3d9239b](https://github.com/ttoss/ttoss/commit/3d9239bbf0cafa09f417988625e72894122fd743))

## [1.35.21](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.20...@docs/website@1.35.21) (2023-04-14)

**Note:** Version bump only for package @docs/website

## [1.35.20](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.19...@docs/website@1.35.20) (2023-04-13)

**Note:** Version bump only for package @docs/website

## [1.35.19](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.18...@docs/website@1.35.19) (2023-04-13)

**Note:** Version bump only for package @docs/website

## [1.35.18](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.17...@docs/website@1.35.18) (2023-04-12)

**Note:** Version bump only for package @docs/website

## [1.35.17](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.16...@docs/website@1.35.17) (2023-04-06)

**Note:** Version bump only for package @docs/website

## [1.35.16](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.15...@docs/website@1.35.16) (2023-04-06)

**Note:** Version bump only for package @docs/website

## [1.35.15](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.14...@docs/website@1.35.15) (2023-04-05)

**Note:** Version bump only for package @docs/website

## [1.35.14](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.13...@docs/website@1.35.14) (2023-04-05)

**Note:** Version bump only for package @docs/website

## [1.35.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.12...@docs/website@1.35.13) (2023-04-05)

**Note:** Version bump only for package @docs/website

## [1.35.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.11...@docs/website@1.35.12) (2023-04-04)

**Note:** Version bump only for package @docs/website

## [1.35.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.10...@docs/website@1.35.11) (2023-04-03)

**Note:** Version bump only for package @docs/website

## [1.35.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.9...@docs/website@1.35.10) (2023-04-03)

**Note:** Version bump only for package @docs/website

## [1.35.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.8...@docs/website@1.35.9) (2023-03-31)

**Note:** Version bump only for package @docs/website

## [1.35.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.7...@docs/website@1.35.8) (2023-03-31)

**Note:** Version bump only for package @docs/website

## [1.35.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.6...@docs/website@1.35.7) (2023-03-30)

**Note:** Version bump only for package @docs/website

## [1.35.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.5...@docs/website@1.35.6) (2023-03-29)

**Note:** Version bump only for package @docs/website

## [1.35.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.4...@docs/website@1.35.5) (2023-03-26)

**Note:** Version bump only for package @docs/website

## [1.35.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.3...@docs/website@1.35.4) (2023-03-26)

**Note:** Version bump only for package @docs/website

## [1.35.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.2...@docs/website@1.35.3) (2023-03-22)

**Note:** Version bump only for package @docs/website

## [1.35.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.1...@docs/website@1.35.2) (2023-03-21)

**Note:** Version bump only for package @docs/website

## [1.35.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.35.0...@docs/website@1.35.1) (2023-03-20)

**Note:** Version bump only for package @docs/website

# [1.35.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.27...@docs/website@1.35.0) (2023-03-19)

### Features

- improve i18n ([#248](https://github.com/ttoss/ttoss/issues/248)) ([ac8629d](https://github.com/ttoss/ttoss/commit/ac8629d24c83076aa39f8bff5188ee74e1a4de9d))

## [1.34.27](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.26...@docs/website@1.34.27) (2023-03-17)

**Note:** Version bump only for package @docs/website

## [1.34.26](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.25...@docs/website@1.34.26) (2023-03-16)

**Note:** Version bump only for package @docs/website

## [1.34.25](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.24...@docs/website@1.34.25) (2023-03-15)

**Note:** Version bump only for package @docs/website

## [1.34.24](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.23...@docs/website@1.34.24) (2023-03-15)

**Note:** Version bump only for package @docs/website

## [1.34.23](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.21...@docs/website@1.34.23) (2023-03-14)

**Note:** Version bump only for package @docs/website

## [1.34.22](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.21...@docs/website@1.34.22) (2023-03-14)

**Note:** Version bump only for package @docs/website

## [1.34.21](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.20...@docs/website@1.34.21) (2023-03-10)

**Note:** Version bump only for package @docs/website

## [1.34.20](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.19...@docs/website@1.34.20) (2023-03-07)

**Note:** Version bump only for package @docs/website

## [1.34.19](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.18...@docs/website@1.34.19) (2023-03-05)

**Note:** Version bump only for package @docs/website

## [1.34.18](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.17...@docs/website@1.34.18) (2023-03-03)

**Note:** Version bump only for package @docs/website

## [1.34.17](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.16...@docs/website@1.34.17) (2023-03-01)

**Note:** Version bump only for package @docs/website

## [1.34.16](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.15...@docs/website@1.34.16) (2023-02-26)

**Note:** Version bump only for package @docs/website

## [1.34.15](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.14...@docs/website@1.34.15) (2023-02-23)

**Note:** Version bump only for package @docs/website

## [1.34.14](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.13...@docs/website@1.34.14) (2023-02-23)

**Note:** Version bump only for package @docs/website

## [1.34.13](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.12...@docs/website@1.34.13) (2023-02-23)

**Note:** Version bump only for package @docs/website

## [1.34.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.11...@docs/website@1.34.12) (2023-02-19)

**Note:** Version bump only for package @docs/website

## [1.34.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.10...@docs/website@1.34.11) (2023-02-19)

**Note:** Version bump only for package @docs/website

## [1.34.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.9...@docs/website@1.34.10) (2023-02-18)

**Note:** Version bump only for package @docs/website

## [1.34.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.8...@docs/website@1.34.9) (2023-02-15)

**Note:** Version bump only for package @docs/website

## [1.34.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.7...@docs/website@1.34.8) (2023-02-09)

**Note:** Version bump only for package @docs/website

## [1.34.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.6...@docs/website@1.34.7) (2023-02-08)

**Note:** Version bump only for package @docs/website

## [1.34.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.5...@docs/website@1.34.6) (2023-02-02)

**Note:** Version bump only for package @docs/website

## [1.34.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.4...@docs/website@1.34.5) (2023-01-31)

**Note:** Version bump only for package @docs/website

## [1.34.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.3...@docs/website@1.34.4) (2023-01-28)

**Note:** Version bump only for package @docs/website

## [1.34.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.2...@docs/website@1.34.3) (2023-01-24)

**Note:** Version bump only for package @docs/website

## [1.34.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.1...@docs/website@1.34.2) (2023-01-19)

**Note:** Version bump only for package @docs/website

## [1.34.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.34.0...@docs/website@1.34.1) (2023-01-14)

**Note:** Version bump only for package @docs/website

# [1.34.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.33.1...@docs/website@1.34.0) (2023-01-11)

### Features

- task 445/improve cloud auth pedro arantes ([#148](https://github.com/ttoss/ttoss/issues/148)) ([e019266](https://github.com/ttoss/ttoss/commit/e0192663adf6b5a2a82eb0743827dba5ac72f85f))

## [1.33.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.33.0...@docs/website@1.33.1) (2023-01-09)

**Note:** Version bump only for package @docs/website

# [1.33.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.32.3...@docs/website@1.33.0) (2023-01-04)

### Features

- add appsync api server ([#139](https://github.com/ttoss/ttoss/issues/139)) ([3fadee2](https://github.com/ttoss/ttoss/commit/3fadee2d7260cfa948f6d1156792f8d01bcdc77b))

## [1.32.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.32.2...@docs/website@1.32.3) (2023-01-01)

**Note:** Version bump only for package @docs/website

## [1.32.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.32.1...@docs/website@1.32.2) (2022-12-30)

### Bug Fixes

- deploy package type module error ([#135](https://github.com/ttoss/ttoss/issues/135)) ([11608f7](https://github.com/ttoss/ttoss/commit/11608f7a79a6cdd62732d2a3f73e09c83033fe03))

### Reverts

- Revert "test: add test for input type" ([0dc8a13](https://github.com/ttoss/ttoss/commit/0dc8a13c810eefbc8e2b1b5fb3120abbc2f4cb20))

## [1.32.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.32.0...@docs/website@1.32.1) (2022-12-30)

**Note:** Version bump only for package @docs/website

# [1.32.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.31.4...@docs/website@1.32.0) (2022-12-24)

### Features

- relay amplify ([#125](https://github.com/ttoss/ttoss/issues/125)) ([63c7d56](https://github.com/ttoss/ttoss/commit/63c7d56477ecf8c2285f079a9f3cc9764f9ecc92))

## [1.31.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.31.3...@docs/website@1.31.4) (2022-12-22)

**Note:** Version bump only for package @docs/website

## [1.31.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.31.2...@docs/website@1.31.3) (2022-12-20)

**Note:** Version bump only for package @docs/website

## [1.31.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.31.1...@docs/website@1.31.2) (2022-12-19)

**Note:** Version bump only for package @docs/website

## [1.31.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.31.0...@docs/website@1.31.1) (2022-12-19)

**Note:** Version bump only for package @docs/website

# [1.31.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.30.0...@docs/website@1.31.0) (2022-12-18)

### Features

- add react-auth ([#97](https://github.com/ttoss/ttoss/issues/97)) ([6686ef6](https://github.com/ttoss/ttoss/commit/6686ef6f31f2125dff3fed45aaf8b8250b4ff32c))

# [1.30.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.29.0...@docs/website@1.30.0) (2022-12-18)

### Features

- update ui, notifications and i18n packages ([#94](https://github.com/ttoss/ttoss/issues/94)) ([928862d](https://github.com/ttoss/ttoss/commit/928862d01c276d645e1aac67e086d7b06939bf27))

# [1.29.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.28.3...@docs/website@1.29.0) (2022-12-17)

### Features

- add iam to aws-appsync-nodejs ([#92](https://github.com/ttoss/ttoss/issues/92)) ([256d5c5](https://github.com/ttoss/ttoss/commit/256d5c55d5be1ef0e228274b1bce29fea9ee8783))

## [1.28.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.28.2...@docs/website@1.28.3) (2022-12-17)

### Bug Fixes

- make terezinha farm config private ([5a35424](https://github.com/ttoss/ttoss/commit/5a354243dc236a17e865500ea8ac0ba09d5b2cd2))
- manually update published packages ([8f891be](https://github.com/ttoss/ttoss/commit/8f891bee55997a9455c45299a6eee58811a556f2))

## [1.28.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.28.1...@docs/website@1.28.2) (2022-12-16)

**Note:** Version bump only for package @docs/website

## [1.28.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.28.0...@docs/website@1.28.1) (2022-12-16)

**Note:** Version bump only for package @docs/website

# [1.28.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.27.2...@docs/website@1.28.0) (2022-12-13)

### Bug Fixes

- package.json deps version ([02e5cf5](https://github.com/ttoss/ttoss/commit/02e5cf528a6b0f4eda702b2ef906b11df13e3fb7))

### Features

- add ttoss notifications ([#80](https://github.com/ttoss/ttoss/issues/80)) ([af26183](https://github.com/ttoss/ttoss/commit/af261835e1ea1f69680e221c5a4413513971c605))

## [1.27.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.27.1...@docs/website@1.27.2) (2022-12-13)

**Note:** Version bump only for package @docs/website

## [1.27.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.27.0...@docs/website@1.27.1) (2022-12-10)

**Note:** Version bump only for package @docs/website

# [1.27.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.26.0...@docs/website@1.27.0) (2022-12-10)

### Features

- appsync-api ([#75](https://github.com/ttoss/ttoss/issues/75)) ([1248b34](https://github.com/ttoss/ttoss/commit/1248b345dc2014942bda34b412c46e2a00d078e2))

# [1.26.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.7...@docs/website@1.26.0) (2022-11-29)

### Features

- add form field checkbox ([#69](https://github.com/ttoss/ttoss/issues/69)) ([cdbc694](https://github.com/ttoss/ttoss/commit/cdbc694ed1bf54442950f55f403f685f0ee876de))

# [1.25.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.7...@docs/website@1.25.0) (2022-11-29)

### Features

- add form field checkbox ([#69](https://github.com/ttoss/ttoss/issues/69)) ([cdbc694](https://github.com/ttoss/ttoss/commit/cdbc694ed1bf54442950f55f403f685f0ee876de))

## [1.24.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.6...@docs/website@1.24.7) (2022-11-29)

**Note:** Version bump only for package @docs/website

## [1.24.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.5...@docs/website@1.24.6) (2022-11-29)

**Note:** Version bump only for package @docs/website

## [1.24.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.4...@docs/website@1.24.5) (2022-11-23)

**Note:** Version bump only for package @docs/website

## [1.24.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.3...@docs/website@1.24.4) (2022-11-16)

**Note:** Version bump only for package @docs/website

## [1.24.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.2...@docs/website@1.24.3) (2022-11-11)

**Note:** Version bump only for package @docs/website

## [1.24.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.1...@docs/website@1.24.2) (2022-11-04)

**Note:** Version bump only for package @docs/website

## [1.24.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.24.0...@docs/website@1.24.1) (2022-10-31)

**Note:** Version bump only for package @docs/website

# [1.24.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.12...@docs/website@1.24.0) (2022-10-17)

### Features

- add blog on ttoss website ([#55](https://github.com/ttoss/ttoss/issues/55)) ([0fb54e5](https://github.com/ttoss/ttoss/commit/0fb54e53714309da6691eb8f200dc7d560b9b69e))

## [1.23.12](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.11...@docs/website@1.23.12) (2022-10-10)

**Note:** Version bump only for package @docs/website

## [1.23.11](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.9...@docs/website@1.23.11) (2022-10-08)

**Note:** Version bump only for package @docs/website

## [1.23.10](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.9...@docs/website@1.23.10) (2022-10-08)

**Note:** Version bump only for package @docs/website

## [1.23.9](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.8...@docs/website@1.23.9) (2022-10-06)

**Note:** Version bump only for package @docs/website

## [1.23.8](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.7...@docs/website@1.23.8) (2022-10-05)

**Note:** Version bump only for package @docs/website

## [1.23.7](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.6...@docs/website@1.23.7) (2022-10-05)

### Bug Fixes

- add out to monorepo creator ([67d8054](https://github.com/ttoss/ttoss/commit/67d80541928a3709579a8b97bb3a670e749943fc))

## [1.23.6](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.5...@docs/website@1.23.6) (2022-09-26)

**Note:** Version bump only for package @docs/website

## [1.23.5](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.4...@docs/website@1.23.5) (2022-09-26)

**Note:** Version bump only for package @docs/website

## [1.23.4](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.3...@docs/website@1.23.4) (2022-09-20)

**Note:** Version bump only for package @docs/website

## [1.23.3](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.2...@docs/website@1.23.3) (2022-09-19)

**Note:** Version bump only for package @docs/website

## [1.23.2](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.1...@docs/website@1.23.2) (2022-09-12)

### Bug Fixes

- builds ([968c82b](https://github.com/ttoss/ttoss/commit/968c82bbeccb598978c3dfdd34ae78f9deeebcb9))

## [1.23.1](https://github.com/ttoss/ttoss/compare/@docs/website@1.23.0...@docs/website@1.23.1) (2022-08-08)

**Note:** Version bump only for package @docs/website

# [1.23.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.22.0...@docs/website@1.23.0) (2022-08-07)

### Features

- add toast ([#28](https://github.com/ttoss/ttoss/issues/28)) ([da1dfc7](https://github.com/ttoss/ttoss/commit/da1dfc7f0fea3d69b61c82c2ced8612c7be65f8b))

# [1.22.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.21.0...@docs/website@1.22.0) (2022-08-04)

### Features

- roadmap ([#27](https://github.com/ttoss/ttoss/issues/27)) ([2df374d](https://github.com/ttoss/ttoss/commit/2df374d8dfff2a9a686a20e14187fb359d837b92))

# [1.21.0](https://github.com/ttoss/ttoss/compare/@docs/website@1.20.0...@docs/website@1.21.0) (2022-07-30)

### Features

- add accordion ([#25](https://github.com/ttoss/ttoss/issues/25)) ([9ef8732](https://github.com/ttoss/ttoss/commit/9ef8732658749a3232b0dece09e4b4bba63bab0b))
- add proposals to docs ([#24](https://github.com/ttoss/ttoss/issues/24)) ([5d83f18](https://github.com/ttoss/ttoss/commit/5d83f18f1d3d3693c51ac761b4541f0ee11e033e))

# 1.20.0 (2022-07-22)

## 1.19.1 (2022-07-21)

### Bug Fixes

- carlin template and update docs ([#21](https://github.com/ttoss/ttoss/issues/21)) ([45a31a9](https://github.com/ttoss/ttoss/commit/45a31a9ce4740a2a3e606c34e83f0641fcac1f50))

# 1.18.0 (2022-07-14)

### Features

- create modal component ([#17](https://github.com/ttoss/ttoss/issues/17)) ([b89db3f](https://github.com/ttoss/ttoss/commit/b89db3fb7ae16973667e07ab2dcf0e492cf4043a))

# 1.17.0 (2022-07-12)

### Features

- add onboarding apps ([#13](https://github.com/ttoss/ttoss/issues/13)) ([0685034](https://github.com/ttoss/ttoss/commit/068503412ef20395988c613ff8e9867578f04c22))

## 1.16.5 (2022-06-29)

### Bug Fixes

- add config deps ([#11](https://github.com/ttoss/ttoss/issues/11)) ([5098205](https://github.com/ttoss/ttoss/commit/5098205cc1859977cf6554e0698781bc37166f50))
- deploy carlin command ([a0f60f6](https://github.com/ttoss/ttoss/commit/a0f60f6beb54f516221926e26041630335130f74))

### Features

- redirect from landing page to another page ([#7](https://github.com/ttoss/ttoss/issues/7)) ([662d48a](https://github.com/ttoss/ttoss/commit/662d48a8e5dcc58c9118ab2d153854dbd203e7d5))

## 1.16.1 (2022-06-27)

# 1.16.0 (2022-06-27)

### Features

- add turborepo ([#2](https://github.com/ttoss/ttoss/issues/2)) ([4c599e6](https://github.com/ttoss/ttoss/commit/4c599e67000f8ef346811045c6676238fc2212bb))
- page start ([#6](https://github.com/ttoss/ttoss/issues/6)) ([f8ec3ca](https://github.com/ttoss/ttoss/commit/f8ec3ca31963c6dfb9445655418af242e061e12f))
- ttoss monorepo ([#8](https://github.com/ttoss/ttoss/issues/8)) ([4e0079d](https://github.com/ttoss/ttoss/commit/4e0079d385437aea9e4d488517c433fe5ba6bd17))

## [1.19.1](https://github.com/ttoss/ttoss/compare/v1.19.0...v1.19.1) (2022-07-21)

### Bug Fixes

- carlin template and update docs ([#21](https://github.com/ttoss/ttoss/issues/21)) ([45a31a9](https://github.com/ttoss/ttoss/commit/45a31a9ce4740a2a3e606c34e83f0641fcac1f50))

# [1.18.0](https://github.com/ttoss/ttoss/compare/v1.17.0...v1.18.0) (2022-07-14)

### Features

- create modal component ([#17](https://github.com/ttoss/ttoss/issues/17)) ([b89db3f](https://github.com/ttoss/ttoss/commit/b89db3fb7ae16973667e07ab2dcf0e492cf4043a))

# [1.17.0](https://github.com/ttoss/ttoss/compare/v1.16.5...v1.17.0) (2022-07-12)

### Features

- add onboarding apps ([#13](https://github.com/ttoss/ttoss/issues/13)) ([0685034](https://github.com/ttoss/ttoss/commit/068503412ef20395988c613ff8e9867578f04c22))

## [1.16.5](https://github.com/ttoss/ttoss/compare/v1.16.4...v1.16.5) (2022-06-29)

**Note:** Version bump only for package @docs/website

## [1.16.1](https://github.com/ttoss/ttoss/compare/v1.16.0...v1.16.1) (2022-06-27)

**Note:** Version bump only for package website

# 1.16.0 (2022-06-27)

### Features

- add turborepo ([#2](https://github.com/ttoss/ttoss/issues/2)) ([4c599e6](https://github.com/ttoss/ttoss/commit/4c599e67000f8ef346811045c6676238fc2212bb))
- page start ([#6](https://github.com/ttoss/ttoss/issues/6)) ([f8ec3ca](https://github.com/ttoss/ttoss/commit/f8ec3ca31963c6dfb9445655418af242e061e12f))
- ttoss monorepo ([#8](https://github.com/ttoss/ttoss/issues/8)) ([4e0079d](https://github.com/ttoss/ttoss/commit/4e0079d385437aea9e4d488517c433fe5ba6bd17))
