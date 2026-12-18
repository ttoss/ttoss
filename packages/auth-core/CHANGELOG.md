# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.35.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.34.0...%40ttoss%2Fauth-core%400.35.0) (2026-12-18)

### Features

- **auth-core:** token revocation endpoint (RFC 7009) ([#1516](https://github.com/ttoss/ttoss/issues/1516)) ([0e4aa91](https://github.com/ttoss/ttoss/commit/0e4aa91edad10f7f88969efe68b9e16ef7a56464))

# [0.34.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.33.0...%40ttoss%2Fauth-core%400.34.0) (2026-12-09)

### Features

- **auth-core:** refresh rotation revokes per session family and tolerates a reuse grace window ([#1510](https://github.com/ttoss/ttoss/issues/1510)) ([060d185](https://github.com/ttoss/ttoss/commit/060d185589765af701fadc9d2cd489daa196107a))

# [0.33.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.32.0...%40ttoss%2Fauth-core%400.33.0) (2026-12-09)

- fix(auth-core)!: redeem an authorization code once under concurrent token requests (#1506) ([0e83a7a](https://github.com/ttoss/ttoss/commit/0e83a7ae5eb866ede0ca7f2208068b70558b9e36)), closes [#1506](https://github.com/ttoss/ttoss/issues/1506)
- refactor(auth-core)!: one sha256 helper, one constant-time compare and one postgres consent store (#1505) ([bd6a742](https://github.com/ttoss/ttoss/commit/bd6a742de46b21f40c77b8776ced95f42cb1468a)), closes [#1505](https://github.com/ttoss/ttoss/issues/1505)

### BREAKING CHANGES

- custom AuthCodeStore implementations must replace get
  and delete with consume(code), which atomically removes the code and
  returns it, or undefined if it is unknown or already redeemed.
- removed buildAuthorizationServerMetadata and
  Rfc8414Metadata (createOAuthHandlers' authorizationServerMetadata serves
  the document), buildProtectedResourceMetadata and Rfc9728Metadata (use
  protectedResourceMetadataDocument and ProtectedResourceMetadata), and
  createPostgresConsentStore, CreatePostgresConsentStoreOptions and
  ConsentStoreQuery (use @ttoss/auth-postgresdb's createConsentStore).
  hashPassword takes `{ password, iterations? }` instead of
  `(password, options?)`; comparePassword takes `{ password, storedHash }`
  instead of `(password, storedHash)`.

# [0.32.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.31.0...%40ttoss%2Fauth-core%400.32.0) (2026-12-09)

### Bug Fixes

- **auth-core:** answer invalid_client on a malformed basic header ([#1499](https://github.com/ttoss/ttoss/issues/1499)) ([828667e](https://github.com/ttoss/ttoss/commit/828667e4e121d976a747efa6483c4f53ee372c92))

### Features

- **auth-core:** oidc verifier takes a jwks uri, an audience and an injected fetch ([#1498](https://github.com/ttoss/ttoss/issues/1498)) ([c63f74d](https://github.com/ttoss/ttoss/commit/c63f74db9233b1d8a589c3e989c4ba04f4b72fa6))

# [0.31.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.30.0...%40ttoss%2Fauth-core%400.31.0) (2026-12-09)

- feat(auth-core)!: verifyjwt enforces exp, nbf, aud, iss and typ; signjwt requires an expiry (#1500) ([dbdb5e4](https://github.com/ttoss/ttoss/commit/dbdb5e4e6b02d7aefd6105bf29781b71c288fd2a)), closes [#1500](https://github.com/ttoss/ttoss/issues/1500)

### BREAKING CHANGES

- verifyJwt, SigningKeySet.verify and the
  @ttoss/http-server-auth jwt strategy require `audience` and `issuer`
  (each may be null to skip the check); SigningKeySet.verify takes
  `{ token, audience, issuer }` instead of a token string; signJwt and
  SigningKeySet.sign require `expiresInSeconds` or a payload `exp`.
  Tokens without `exp` no longer verify.

# 0.30.0 (2026-12-09)

### Bug Fixes

- **theme:** the Oca layout.container no longer forces a 1200px minimum width ([#1484](https://github.com/ttoss/ttoss/issues/1484)) ([f6451fa](https://github.com/ttoss/ttoss/commit/f6451fa058931fc6441a8a349ca159a1e2056278))

### Features

- **auth-core:** timestamped webhook signatures; refuse an empty secret ([#1494](https://github.com/ttoss/ttoss/issues/1494)) ([611f599](https://github.com/ttoss/ttoss/commit/611f599987f711a399daaad5c5b9e75f9ed279fb))

# 0.29.0 (2026-11-28)

### Features

- **auth-core:** generateApiToken takes encoding 'base62' ([#1473](https://github.com/ttoss/ttoss/issues/1473)) ([85b6123](https://github.com/ttoss/ttoss/commit/85b61237e51840daf67f9f30d8435ed56582367c))
- **http-server-mcp:** a failed tool call carries the REST error envelope as structured content ([#1463](https://github.com/ttoss/ttoss/issues/1463)) ([4856bd8](https://github.com/ttoss/ttoss/commit/4856bd8335a3580c052ea0697abf50092ee588b6))

## [0.28.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.28.0...%40ttoss%2Fauth-core%400.28.1) (2026-11-16)

**Note:** Version bump only for package @ttoss/auth-core

# [0.28.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.27.0...%40ttoss%2Fauth-core%400.28.0) (2026-11-13)

### Features

- **auth-core:** asymmetric access tokens (EdDSA/ES256) with a published JWKS and key rotation ([#1453](https://github.com/ttoss/ttoss/issues/1453)) ([5b8235a](https://github.com/ttoss/ttoss/commit/5b8235a2123c633cdb43d7a079f9f1590b188417))

# [0.27.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.26.0...%40ttoss%2Fauth-core%400.27.0) (2026-11-13)

- fix(auth-core)!: atomic consume for refresh tokens and one-time tokens (#1452) ([8c8021b](https://github.com/ttoss/ttoss/commit/8c8021b803112c58d9b2159d5436f6fbb063c747)), closes [#1452](https://github.com/ttoss/ttoss/issues/1452)

### BREAKING CHANGES

- custom RefreshTokenStore implementations must add consume,
  and OneTimeTokenStore.delete must report whether it removed the row.

# [0.26.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.25.0...%40ttoss%2Fauth-core%400.26.0) (2026-11-10)

### Features

- **auth-core:** approveConsentRequest's authorizeUrl is optional ([#1439](https://github.com/ttoss/ttoss/issues/1439)) ([0fca8ec](https://github.com/ttoss/ttoss/commit/0fca8ec0b7c0acb76976ba9c4502cdff5f44d86b))

# [0.25.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.24.0...%40ttoss%2Fauth-core%400.25.0) (2026-11-10)

### Features

- **auth-postgresdb:** pending authorization store; auth-core returns resume params ([#1437](https://github.com/ttoss/ttoss/issues/1437)) ([ad12dd7](https://github.com/ttoss/ttoss/commit/ad12dd7a81665d3dced3741ef0026e5ef5f1ef7d))

# [0.24.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.23.0...%40ttoss%2Fauth-core%400.24.0) (2026-11-10)

- fix(auth-core)!: redeem a consent approval only with the approver's resume secret (#1435) ([bdd77ba](https://github.com/ttoss/ttoss/commit/bdd77bad4cc6f70847b56d2658ad06abdd57bc5c)), closes [#1435](https://github.com/ttoss/ttoss/issues/1435)

### BREAKING CHANGES

- PendingAuthorizationStore gains approve (record an
  approval only on an unapproved record) and consume (remove and return),
  both atomic, so concurrent approvals or resumes never both succeed.
  PendingAuthorization.approval carries resumeSecretHash. denyConsentRequest
  leaves an approved request alone.

# 0.23.0 (2026-11-09)

### Features

- **auth-core:** server-held consent requests bound to what the user saw ([#1434](https://github.com/ttoss/ttoss/issues/1434)) ([ec33e11](https://github.com/ttoss/ttoss/commit/ec33e1130c622e25827fcdf762e03cd51b0417f7))

# 0.22.0 (2026-10-27)

### Bug Fixes

- **auth-core:** advertise refresh_token grant only when onRefreshToken is set ([#1369](https://github.com/ttoss/ttoss/issues/1369)) ([9a99e5e](https://github.com/ttoss/ttoss/commit/9a99e5e94a0da78b9eed241ec559df0e9e69d95b))

### Features

- **openapi-codegen:** refuse items without type: array ([#1353](https://github.com/ttoss/ttoss/issues/1353)) ([2b00f2a](https://github.com/ttoss/ttoss/commit/2b00f2af65002c7c6b4750904b4464b229cd7387))

# 0.21.0 (2026-10-21)

- feat!: ESLint 10 with maintained React/import/a11y plugins, and a lint-clean monorepo (#1323) ([6efae16](https://github.com/ttoss/ttoss/commit/6efae16a0ee2e036bb9fe41c132aa8cd03fe3489)), closes [#1323](https://github.com/ttoss/ttoss/issues/1323) [jsx-eslint/eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) [#958](https://github.com/ttoss/ttoss/issues/958)

### Bug Fixes

- **auth:** serve RFC 9728 protected-resource metadata at the path-derived location, from one shared primitive ([#1212](https://github.com/ttoss/ttoss/issues/1212)) ([174bfca](https://github.com/ttoss/ttoss/commit/174bfca15dfd7c5d5048f5fd87a5da81faf37189))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **auth-core,http-server-auth,http-server-mcp:** resource indicators and scopes_supported ([#1316](https://github.com/ttoss/ttoss/issues/1316)) ([8203460](https://github.com/ttoss/ttoss/commit/82034600ba2eab429ed625f85e74296abf5bcefc))
- **errors:** add @ttoss/errors; http-server and auth-core adopt it ([#1306](https://github.com/ttoss/ttoss/issues/1306)) ([b5b7a11](https://github.com/ttoss/ttoss/commit/b5b7a1193c9b5e231a7a8d3ef6362e9ce9e58570))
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

## [0.20.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.20.0...%40ttoss%2Fauth-core%400.20.1) (2026-10-15)

**Note:** Version bump only for package @ttoss/auth-core

# [0.20.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.19.0...%40ttoss%2Fauth-core%400.20.0) (2026-10-14)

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

# [0.19.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fauth-core%400.18.0...%40ttoss%2Fauth-core%400.19.0) (2026-10-14)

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

# [0.18.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.17.2...@ttoss/auth-core@0.18.0) (2026-10-09)

### Features

- **auth-core,http-server-auth,http-server-mcp:** resource indicators and scopes_supported ([#1316](https://github.com/ttoss/ttoss/issues/1316)) ([8203460](https://github.com/ttoss/ttoss/commit/82034600ba2eab429ed625f85e74296abf5bcefc))

## [0.17.2](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.17.1...@ttoss/auth-core@0.17.2) (2026-10-07)

**Note:** Version bump only for package @ttoss/auth-core

## [0.17.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.17.0...@ttoss/auth-core@0.17.1) (2026-10-07)

**Note:** Version bump only for package @ttoss/auth-core

# 0.17.0 (2026-10-06)

### Features

- **errors:** add @ttoss/errors; http-server and auth-core adopt it ([#1306](https://github.com/ttoss/ttoss/issues/1306)) ([b5b7a11](https://github.com/ttoss/ttoss/commit/b5b7a1193c9b5e231a7a8d3ef6362e9ce9e58570))

## [0.16.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.16.0...@ttoss/auth-core@0.16.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/auth-core

# 0.16.0 (2026-09-30)

### Bug Fixes

- **auth-core:** use absolute docs URL for the http-server-auth cross-link ([#1173](https://github.com/ttoss/ttoss/issues/1173)) ([a59a316](https://github.com/ttoss/ttoss/commit/a59a31676a15c3e947016b84eae451ca0b6d307d))
- **auth:** hash client secrets at rest instead of storing plaintext ([#1182](https://github.com/ttoss/ttoss/issues/1182)) ([8f7b24e](https://github.com/ttoss/ttoss/commit/8f7b24ea7c74779d5ddf52d41f05fa0e075349da))
- **auth:** serve RFC 9728 protected-resource metadata at the path-derived location, from one shared primitive ([#1212](https://github.com/ttoss/ttoss/issues/1212)) ([174bfca](https://github.com/ttoss/ttoss/commit/174bfca15dfd7c5d5048f5fd87a5da81faf37189))

### Features

- **auth-core:** add configurable email and password auth flows ([#1172](https://github.com/ttoss/ttoss/issues/1172)) ([5e75701](https://github.com/ttoss/ttoss/commit/5e7570145fdeafea947c3a78dbb00132b8f3744c))
- **auth-core:** cap how often one address can be mailed ([#1175](https://github.com/ttoss/ttoss/issues/1175)) ([ef5ea08](https://github.com/ttoss/ttoss/commit/ef5ea08b9e3fce60b9c1861df4ac0c5a3ab88cc7))
- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)
- **http-server-mcp,auth-core:** add resource indicator and OIDC verifier ([#1170](https://github.com/ttoss/ttoss/issues/1170)) ([7646b7c](https://github.com/ttoss/ttoss/commit/7646b7ca55844a2d087587865cb9e218b392141b))

## [0.15.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.15.0...@ttoss/auth-core@0.15.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/auth-core

# 0.15.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## [0.14.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.14.0...@ttoss/auth-core@0.14.1) (2026-08-31)

### Bug Fixes

- **auth:** serve RFC 9728 protected-resource metadata at the path-derived location, from one shared primitive ([#1212](https://github.com/ttoss/ttoss/issues/1212)) ([174bfca](https://github.com/ttoss/ttoss/commit/174bfca15dfd7c5d5048f5fd87a5da81faf37189))

# 0.14.0 (2026-08-31)

### Features

- **eslint-config:** enforce the quality metrics ESLint can, drop the config that does nothing ([#1211](https://github.com/ttoss/ttoss/issues/1211)) ([5673a18](https://github.com/ttoss/ttoss/commit/5673a1817b104a403466d07ac2ecd589bc4ddd49)), closes [ttoss/i18n-cli#build-config](https://github.com/ttoss/i18n-cli/issues/build-config)

## [0.13.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.13.0...@ttoss/auth-core@0.13.1) (2026-07-30)

### Bug Fixes

- **auth:** hash client secrets at rest instead of storing plaintext ([#1182](https://github.com/ttoss/ttoss/issues/1182)) ([8f7b24e](https://github.com/ttoss/ttoss/commit/8f7b24ea7c74779d5ddf52d41f05fa0e075349da))

# [0.13.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.12.0...@ttoss/auth-core@0.13.0) (2026-07-29)

### Features

- **auth-core:** cap how often one address can be mailed ([#1175](https://github.com/ttoss/ttoss/issues/1175)) ([ef5ea08](https://github.com/ttoss/ttoss/commit/ef5ea08b9e3fce60b9c1861df4ac0c5a3ab88cc7))

# [0.12.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.11.0...@ttoss/auth-core@0.12.0) (2026-07-29)

### Bug Fixes

- **auth-core:** use absolute docs URL for the http-server-auth cross-link ([#1173](https://github.com/ttoss/ttoss/issues/1173)) ([a59a316](https://github.com/ttoss/ttoss/commit/a59a31676a15c3e947016b84eae451ca0b6d307d))

### Features

- **auth-core:** add configurable email and password auth flows ([#1172](https://github.com/ttoss/ttoss/issues/1172)) ([5e75701](https://github.com/ttoss/ttoss/commit/5e7570145fdeafea947c3a78dbb00132b8f3744c))

# 0.11.0 (2026-07-29)

### Features

- **http-server-mcp-openapi:** generate MCP tools from OpenAPI specs ([#1157](https://github.com/ttoss/ttoss/issues/1157)) ([1de1203](https://github.com/ttoss/ttoss/commit/1de1203d19065e095a2ff10090b48465fc2c4300))
- **http-server-mcp,auth-core:** add resource indicator and OIDC verifier ([#1170](https://github.com/ttoss/ttoss/issues/1170)) ([7646b7c](https://github.com/ttoss/ttoss/commit/7646b7ca55844a2d087587865cb9e218b392141b))

# [0.10.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.9.0...@ttoss/auth-core@0.10.0) (2026-06-28)

### Features

- gated MCP tool registrar, consent enrichment, logoUri prop, token primitives ([#1108](https://github.com/ttoss/ttoss/issues/1108)) ([710fdf8](https://github.com/ttoss/ttoss/commit/710fdf86effd3b2a4c6b22bb07187d3cbaf74bd9))

# [0.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.8.0...@ttoss/auth-core@0.9.0) (2026-06-27)

### Features

- **auth-core:** add opaque access-token store and hash-at-rest verifier ([#1107](https://github.com/ttoss/ttoss/issues/1107)) ([df5a37b](https://github.com/ttoss/ttoss/commit/df5a37b0a516268e952d14bf8c27efa5d43e6e99))

# 0.8.0 (2026-06-19)

### Features

- **auth-core:** add createRedirectConsentOnAuthorize and Postgres consent store ([#1094](https://github.com/ttoss/ttoss/issues/1094)) ([93d4855](https://github.com/ttoss/ttoss/commit/93d4855961a2a6a4ab23f7ce88fb8d95867bd901))

# [0.7.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.6.2...@ttoss/auth-core@0.7.0) (2026-06-14)

### Features

- **auth-core:** refresh-token rotation + in-memory OAuth stores ([#1072](https://github.com/ttoss/ttoss/issues/1072)) ([c1a51b1](https://github.com/ttoss/ttoss/commit/c1a51b1fd7e83412e5824708f7106567787613b1)), closes [ttoss/ttoss#1062](https://github.com/ttoss/ttoss/issues/1062)

## [0.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.6.1...@ttoss/auth-core@0.6.2) (2026-06-14)

**Note:** Version bump only for package @ttoss/auth-core

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.6.0...@ttoss/auth-core@0.6.1) (2026-06-14)

**Note:** Version bump only for package @ttoss/auth-core

# [0.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.5.1...@ttoss/auth-core@0.6.0) (2026-06-11)

### Features

- **auth-core:** add OAuth 2.1 authorization-server primitives ([#1045](https://github.com/ttoss/ttoss/issues/1045)) ([7b8e90d](https://github.com/ttoss/ttoss/commit/7b8e90d5d47d9d993279f650c22156be6e4eef43))

## [0.5.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.5.0...@ttoss/auth-core@0.5.1) (2026-06-10)

**Note:** Version bump only for package @ttoss/auth-core

# [0.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.4.17...@ttoss/auth-core@0.5.0) (2026-06-10)

### Features

- **@ttoss/auth-core:** add JWT, one-time token, and API token primitives; harden password hashing ([#1035](https://github.com/ttoss/ttoss/issues/1035)) ([ae6b5a5](https://github.com/ttoss/ttoss/commit/ae6b5a56ec40b0dae855299703f82df393d36e4f))

## [0.4.17](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.4.16...@ttoss/auth-core@0.4.17) (2026-06-05)

### Bug Fixes

- **@ttoss/http-server-mcp:** improve test coverage and fix peerDependencies ([#1022](https://github.com/ttoss/ttoss/issues/1022)) ([253bd98](https://github.com/ttoss/ttoss/commit/253bd98eaa29f690d4e198ad994b5d1aed4e89c5))

## [0.4.16](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.4.15...@ttoss/auth-core@0.4.16) (2026-06-05)

**Note:** Version bump only for package @ttoss/auth-core

## [0.4.15](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.4.14...@ttoss/auth-core@0.4.15) (2026-06-05)

**Note:** Version bump only for package @ttoss/auth-core

## [0.4.14](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.4.13...@ttoss/auth-core@0.4.14) (2026-06-05)

### Bug Fixes

- update publishConfig.exports for tsdown output format ([#1017](https://github.com/ttoss/ttoss/issues/1017)) ([982c7fc](https://github.com/ttoss/ttoss/commit/982c7fc5d5a40adf3b61a3ebbbef6d649a04d65d))

## [0.4.13](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.4.12...@ttoss/auth-core@0.4.13) (2026-06-03)

**Note:** Version bump only for package @ttoss/auth-core

## [0.4.12](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.4.11...@ttoss/auth-core@0.4.12) (2026-06-02)

**Note:** Version bump only for package @ttoss/auth-core

## 0.4.11 (2026-05-13)

### Bug Fixes

- **forms:** map field.value to checked prop in FormFieldSwitch ([#981](https://github.com/ttoss/ttoss/issues/981)) ([9581d66](https://github.com/ttoss/ttoss/commit/9581d66470293699f775009698e5cc1d0eaeeee1))

## [0.4.10](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.4.9...@ttoss/auth-core@0.4.10) (2026-04-23)

**Note:** Version bump only for package @ttoss/auth-core

## 0.4.9 (2026-04-23)

**Note:** Version bump only for package @ttoss/auth-core

## 0.4.8 (2026-04-04)

### Bug Fixes

- main sh ([8f99d3c](https://github.com/ttoss/ttoss/commit/8f99d3cc3f9e6a394508a6c91f3c5c80615a9c13))

## 0.4.7 (2026-04-03)

### Bug Fixes

- main sh ([78eedbb](https://github.com/ttoss/ttoss/commit/78eedbb13da832d4725fd3aec6d996ca4de672fd))

## 0.4.6 (2026-04-01)

**Note:** Version bump only for package @ttoss/auth-core

## 0.4.5 (2026-04-01)

**Note:** Version bump only for package @ttoss/auth-core

## 0.4.4 (2026-04-01)

**Note:** Version bump only for package @ttoss/auth-core

## 0.4.3 (2026-04-01)

**Note:** Version bump only for package @ttoss/auth-core

## 0.4.2 (2026-03-31)

### Bug Fixes

- phone number ([#904](https://github.com/ttoss/ttoss/issues/904)) ([a1c30bd](https://github.com/ttoss/ttoss/commit/a1c30bd29a56a35e5b105b100d1cd1c35350607a))

## 0.4.1 (2026-03-31)

**Note:** Version bump only for package @ttoss/auth-core

# 0.4.0 (2026-03-31)

### Features

- create form actions ([#895](https://github.com/ttoss/ttoss/issues/895)) ([5537ba4](https://github.com/ttoss/ttoss/commit/5537ba40cb44f47804a6b03a8b5e4db561fa059c)), closes [#896](https://github.com/ttoss/ttoss/issues/896)

## 0.3.13 (2026-02-15)

### Bug Fixes

- disabled auxiliary checkbox ([#857](https://github.com/ttoss/ttoss/issues/857)) ([7704df6](https://github.com/ttoss/ttoss/commit/7704df618093dd60d89f8ba1a866840b51e84e9b))

## [0.3.12](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.3.11...@ttoss/auth-core@0.3.12) (2025-11-22)

**Note:** Version bump only for package @ttoss/auth-core

## [0.3.11](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.3.10...@ttoss/auth-core@0.3.11) (2025-11-21)

**Note:** Version bump only for package @ttoss/auth-core

## [0.3.10](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.3.9...@ttoss/auth-core@0.3.10) (2025-11-19)

**Note:** Version bump only for package @ttoss/auth-core

## [0.3.9](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.3.8...@ttoss/auth-core@0.3.9) (2025-11-05)

### Bug Fixes

- tests utils and change import to default ([#746](https://github.com/ttoss/ttoss/issues/746)) ([21d71f8](https://github.com/ttoss/ttoss/commit/21d71f877dda1f82e02afe377dac18ef23407866))

## [0.3.8](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.3.7...@ttoss/auth-core@0.3.8) (2025-10-12)

**Note:** Version bump only for package @ttoss/auth-core

## 0.3.7 (2025-10-12)

**Note:** Version bump only for package @ttoss/auth-core

## [0.3.6](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.3.5...@ttoss/auth-core@0.3.6) (2025-08-05)

**Note:** Version bump only for package @ttoss/auth-core

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.3.4...@ttoss/auth-core@0.3.5) (2025-07-04)

**Note:** Version bump only for package @ttoss/auth-core

## 0.3.4 (2025-06-20)

**Note:** Version bump only for package @ttoss/auth-core

## 0.3.3 (2025-03-02)

**Note:** Version bump only for package @ttoss/auth-core

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.3.1...@ttoss/auth-core@0.3.2) (2024-12-31)

**Note:** Version bump only for package @ttoss/auth-core

## 0.3.1 (2024-12-31)

### Bug Fixes

- remove sequelize-typescript import star ([df41d4d](https://github.com/ttoss/ttoss/commit/df41d4d03b7696cb2f30648e91f56e9e2cad8013))

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.2.3...@ttoss/auth-core@0.3.0) (2024-12-02)

### Features

- add type module to auth-core ([209427d](https://github.com/ttoss/ttoss/commit/209427dae2448ff568ccce688a9141f5c8791e96))

## [0.2.3](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.2.2...@ttoss/auth-core@0.2.3) (2024-12-02)

**Note:** Version bump only for package @ttoss/auth-core

## 0.2.2 (2024-11-26)

**Note:** Version bump only for package @ttoss/auth-core

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.2.0...@ttoss/auth-core@0.2.1) (2024-10-03)

**Note:** Version bump only for package @ttoss/auth-core

# [0.2.0](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.12...@ttoss/auth-core@0.2.0) (2024-09-27)

### Features

- add hash to auth-core ([#600](https://github.com/ttoss/ttoss/issues/600)) ([42a698c](https://github.com/ttoss/ttoss/commit/42a698c600b5a7c92f63b9a70b3bdaec154a546c))

## [0.1.12](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.11...@ttoss/auth-core@0.1.12) (2024-09-27)

**Note:** Version bump only for package @ttoss/auth-core

## [0.1.11](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.10...@ttoss/auth-core@0.1.11) (2024-09-26)

**Note:** Version bump only for package @ttoss/auth-core

## 0.1.10 (2024-09-17)

**Note:** Version bump only for package @ttoss/auth-core

## [0.1.9](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.8...@ttoss/auth-core@0.1.9) (2024-08-28)

**Note:** Version bump only for package @ttoss/auth-core

## [0.1.8](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.7...@ttoss/auth-core@0.1.8) (2024-08-20)

**Note:** Version bump only for package @ttoss/auth-core

## 0.1.7 (2024-08-20)

**Note:** Version bump only for package @ttoss/auth-core

## [0.1.6](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.5...@ttoss/auth-core@0.1.6) (2024-06-28)

**Note:** Version bump only for package @ttoss/auth-core

## [0.1.5](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.4...@ttoss/auth-core@0.1.5) (2024-06-06)

### Bug Fixes

- decorators babel ([#560](https://github.com/ttoss/ttoss/issues/560)) ([cd2376a](https://github.com/ttoss/ttoss/commit/cd2376a67c37205b205ef4d7a64d8055c05531f1))

## [0.1.4](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.3...@ttoss/auth-core@0.1.4) (2024-05-18)

**Note:** Version bump only for package @ttoss/auth-core

## [0.1.3](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.2...@ttoss/auth-core@0.1.3) (2024-05-04)

**Note:** Version bump only for package @ttoss/auth-core

## [0.1.2](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.1...@ttoss/auth-core@0.1.2) (2024-04-27)

**Note:** Version bump only for package @ttoss/auth-core

## [0.1.1](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.1.0...@ttoss/auth-core@0.1.1) (2024-04-17)

**Note:** Version bump only for package @ttoss/auth-core

# 0.1.0 (2024-04-17)

### Features

- add components table ([#514](https://github.com/ttoss/ttoss/issues/514)) ([958f79c](https://github.com/ttoss/ttoss/commit/958f79c6ee7301b6c7b3671f7c846a1f6a2c7b03))

## [0.0.3](https://github.com/ttoss/ttoss/compare/@ttoss/auth-core@0.0.2...@ttoss/auth-core@0.0.3) (2024-02-24)

**Note:** Version bump only for package @ttoss/auth-core

## 0.0.2 (2024-02-15)

### Bug Fixes

- graphql api server export router ([#483](https://github.com/ttoss/ttoss/issues/483)) ([80a1bb1](https://github.com/ttoss/ttoss/commit/80a1bb11f8f19735035f0cebe29c70f05b2f96d6))
