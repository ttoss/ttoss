# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.17.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.16.1...%40ttoss%2Fhttp-server-auth%400.17.0) (2026-12-18)

### Features

- **auth-core:** token revocation endpoint (RFC 7009) ([#1516](https://github.com/ttoss/ttoss/issues/1516)) ([0e4aa91](https://github.com/ttoss/ttoss/commit/0e4aa91edad10f7f88969efe68b9e16ef7a56464))

## [0.16.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.16.0...%40ttoss%2Fhttp-server-auth%400.16.1) (2026-12-09)

**Note:** Version bump only for package @ttoss/http-server-auth

# [0.16.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.15.0...%40ttoss%2Fhttp-server-auth%400.16.0) (2026-12-09)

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

# [0.15.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.14.0...%40ttoss%2Fhttp-server-auth%400.15.0) (2026-12-09)

- fix(http-server-auth)!: the user id is always the verified token subject, and jwt verifies eddsa and es256 (#1504) ([8399a25](https://github.com/ttoss/ttoss/commit/8399a254b554101d7c8a7e41ace6d7c369c0099c)), closes [#1504](https://github.com/ttoss/ttoss/issues/1504)

### Bug Fixes

- **auth-core:** answer invalid_client on a malformed basic header ([#1499](https://github.com/ttoss/ttoss/issues/1499)) ([828667e](https://github.com/ttoss/ttoss/commit/828667e4e121d976a747efa6483c4f53ee372c92))

### BREAKING CHANGES

- a `jwt.mapPayload` or `oauth.mapPayload` result no longer
  sets `id`; it is always the token's `sub`. Put an application id under another field.

# [0.14.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.13.6...%40ttoss%2Fhttp-server-auth%400.14.0) (2026-12-09)

- feat(auth-core)!: verifyjwt enforces exp, nbf, aud, iss and typ; signjwt requires an expiry (#1500) ([dbdb5e4](https://github.com/ttoss/ttoss/commit/dbdb5e4e6b02d7aefd6105bf29781b71c288fd2a)), closes [#1500](https://github.com/ttoss/ttoss/issues/1500)

### BREAKING CHANGES

- verifyJwt, SigningKeySet.verify and the
  @ttoss/http-server-auth jwt strategy require `audience` and `issuer`
  (each may be null to skip the check); SigningKeySet.verify takes
  `{ token, audience, issuer }` instead of a token string; signJwt and
  SigningKeySet.sign require `expiresInSeconds` or a payload `exp`.
  Tokens without `exp` no longer verify.

## 0.13.6 (2026-12-09)

### Bug Fixes

- **theme:** the Oca layout.container no longer forces a 1200px minimum width ([#1484](https://github.com/ttoss/ttoss/issues/1484)) ([f6451fa](https://github.com/ttoss/ttoss/commit/f6451fa058931fc6441a8a349ca159a1e2056278))

## [0.13.5](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.13.4...%40ttoss%2Fhttp-server-auth%400.13.5) (2026-11-30)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.13.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.13.3...%40ttoss%2Fhttp-server-auth%400.13.4) (2026-11-30)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.13.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.13.2...%40ttoss%2Fhttp-server-auth%400.13.3) (2026-11-28)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.13.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.13.1...%40ttoss%2Fhttp-server-auth%400.13.2) (2026-11-25)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.13.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.13.0...%40ttoss%2Fhttp-server-auth%400.13.1) (2026-11-16)

**Note:** Version bump only for package @ttoss/http-server-auth

# [0.13.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.12.5...%40ttoss%2Fhttp-server-auth%400.13.0) (2026-11-13)

### Features

- **auth-core:** asymmetric access tokens (EdDSA/ES256) with a published JWKS and key rotation ([#1453](https://github.com/ttoss/ttoss/issues/1453)) ([5b8235a](https://github.com/ttoss/ttoss/commit/5b8235a2123c633cdb43d7a079f9f1590b188417))

## [0.12.5](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.12.4...%40ttoss%2Fhttp-server-auth%400.12.5) (2026-11-13)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.12.4](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.12.3...%40ttoss%2Fhttp-server-auth%400.12.4) (2026-11-10)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.12.3](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.12.2...%40ttoss%2Fhttp-server-auth%400.12.3) (2026-11-10)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.12.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.12.1...%40ttoss%2Fhttp-server-auth%400.12.2) (2026-11-10)

**Note:** Version bump only for package @ttoss/http-server-auth

## 0.12.1 (2026-11-09)

**Note:** Version bump only for package @ttoss/http-server-auth

# 0.12.0 (2026-10-27)

### Bug Fixes

- **auth-core:** advertise refresh_token grant only when onRefreshToken is set ([#1369](https://github.com/ttoss/ttoss/issues/1369)) ([9a99e5e](https://github.com/ttoss/ttoss/commit/9a99e5e94a0da78b9eed241ec559df0e9e69d95b))

### Features

- **openapi-codegen:** refuse items without type: array ([#1353](https://github.com/ttoss/ttoss/issues/1353)) ([2b00f2a](https://github.com/ttoss/ttoss/commit/2b00f2af65002c7c6b4750904b4464b229cd7387))

# 0.11.0 (2026-10-21)

### Bug Fixes

- **auth:** serve RFC 9728 protected-resource metadata at the path-derived location, from one shared primitive ([#1212](https://github.com/ttoss/ttoss/issues/1212)) ([174bfca](https://github.com/ttoss/ttoss/commit/174bfca15dfd7c5d5048f5fd87a5da81faf37189))

### chore

- **deps:** update all dependencies to latest and fix breaking changes ([#1325](https://github.com/ttoss/ttoss/issues/1325)) ([6997247](https://github.com/ttoss/ttoss/commit/6997247a6f03638c1d8469eb141e6e7ace694463)), closes [#private](https://github.com/ttoss/ttoss/issues/private)

### Features

- **auth-core,http-server-auth,http-server-mcp:** resource indicators and scopes_supported ([#1316](https://github.com/ttoss/ttoss/issues/1316)) ([8203460](https://github.com/ttoss/ttoss/commit/82034600ba2eab429ed625f85e74296abf5bcefc))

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

## [0.10.2](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.10.1...%40ttoss%2Fhttp-server-auth%400.10.2) (2026-10-15)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.10.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.10.0...%40ttoss%2Fhttp-server-auth%400.10.1) (2026-10-14)

**Note:** Version bump only for package @ttoss/http-server-auth

# [0.10.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-auth%400.9.0...%40ttoss%2Fhttp-server-auth%400.10.0) (2026-10-14)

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

# [0.9.0](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.8.5...@ttoss/http-server-auth@0.9.0) (2026-10-09)

### Features

- **auth-core,http-server-auth,http-server-mcp:** resource indicators and scopes_supported ([#1316](https://github.com/ttoss/ttoss/issues/1316)) ([8203460](https://github.com/ttoss/ttoss/commit/82034600ba2eab429ed625f85e74296abf5bcefc))

## [0.8.5](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.8.4...@ttoss/http-server-auth@0.8.5) (2026-10-09)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.8.4](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.8.3...@ttoss/http-server-auth@0.8.4) (2026-10-07)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.8.3](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.8.2...@ttoss/http-server-auth@0.8.3) (2026-10-07)

**Note:** Version bump only for package @ttoss/http-server-auth

## 0.8.2 (2026-10-06)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.8.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.8.0...@ttoss/http-server-auth@0.8.1) (2026-10-01)

**Note:** Version bump only for package @ttoss/http-server-auth

# 0.8.0 (2026-09-30)

### Bug Fixes

- **auth:** serve RFC 9728 protected-resource metadata at the path-derived location, from one shared primitive ([#1212](https://github.com/ttoss/ttoss/issues/1212)) ([174bfca](https://github.com/ttoss/ttoss/commit/174bfca15dfd7c5d5048f5fd87a5da81faf37189))

### Features

- **auth-core:** add configurable email and password auth flows ([#1172](https://github.com/ttoss/ttoss/issues/1172)) ([5e75701](https://github.com/ttoss/ttoss/commit/5e7570145fdeafea947c3a78dbb00132b8f3744c))
- **auth-core:** cap how often one address can be mailed ([#1175](https://github.com/ttoss/ttoss/issues/1175)) ([ef5ea08](https://github.com/ttoss/ttoss/commit/ef5ea08b9e3fce60b9c1861df4ac0c5a3ab88cc7))

## [0.7.5](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.7.4...@ttoss/http-server-auth@0.7.5) (2026-09-29)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.7.4](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.7.3...@ttoss/http-server-auth@0.7.4) (2026-09-29)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.7.3](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.7.2...@ttoss/http-server-auth@0.7.3) (2026-09-28)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.7.2](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.7.1...@ttoss/http-server-auth@0.7.2) (2026-09-28)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.7.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.7.0...@ttoss/http-server-auth@0.7.1) (2026-09-28)

**Note:** Version bump only for package @ttoss/http-server-auth

# 0.7.0 (2026-09-28)

### Features

- **openapi-codegen:** pull referenced files into the merged document ([#1249](https://github.com/ttoss/ttoss/issues/1249)) ([0da2566](https://github.com/ttoss/ttoss/commit/0da25663f72e22e403c7182eee9951b58c9c14e1))

## [0.6.4](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.6.3...@ttoss/http-server-auth@0.6.4) (2026-08-31)

### Bug Fixes

- **auth:** serve RFC 9728 protected-resource metadata at the path-derived location, from one shared primitive ([#1212](https://github.com/ttoss/ttoss/issues/1212)) ([174bfca](https://github.com/ttoss/ttoss/commit/174bfca15dfd7c5d5048f5fd87a5da81faf37189))

## 0.6.3 (2026-08-31)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.6.2](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.6.1...@ttoss/http-server-auth@0.6.2) (2026-07-30)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.6.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.6.0...@ttoss/http-server-auth@0.6.1) (2026-07-30)

**Note:** Version bump only for package @ttoss/http-server-auth

# [0.6.0](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.5.0...@ttoss/http-server-auth@0.6.0) (2026-07-29)

### Features

- **auth-core:** cap how often one address can be mailed ([#1175](https://github.com/ttoss/ttoss/issues/1175)) ([ef5ea08](https://github.com/ttoss/ttoss/commit/ef5ea08b9e3fce60b9c1861df4ac0c5a3ab88cc7))

# [0.5.0](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.4.0...@ttoss/http-server-auth@0.5.0) (2026-07-29)

### Features

- **auth-core:** add configurable email and password auth flows ([#1172](https://github.com/ttoss/ttoss/issues/1172)) ([5e75701](https://github.com/ttoss/ttoss/commit/5e7570145fdeafea947c3a78dbb00132b8f3744c))

# 0.4.0 (2026-07-29)

### Features

- **http-server-mcp-openapi:** generate MCP tools from OpenAPI specs ([#1157](https://github.com/ttoss/ttoss/issues/1157)) ([1de1203](https://github.com/ttoss/ttoss/commit/1de1203d19065e095a2ff10090b48465fc2c4300))

## [0.3.7](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.3.6...@ttoss/http-server-auth@0.3.7) (2026-06-28)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.3.6](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.3.5...@ttoss/http-server-auth@0.3.6) (2026-06-27)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.3.5](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.3.4...@ttoss/http-server-auth@0.3.5) (2026-06-19)

**Note:** Version bump only for package @ttoss/http-server-auth

## 0.3.4 (2026-06-19)

### Bug Fixes

- **http-server-auth,http-server-mcp:** accept scopes[] and warn on missing scope claim ([#1090](https://github.com/ttoss/ttoss/issues/1090)) ([2c5427e](https://github.com/ttoss/ttoss/commit/2c5427e034606737b8aaa323b0e66b389148ac0d))

## [0.3.3](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.3.2...@ttoss/http-server-auth@0.3.3) (2026-06-14)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.3.2](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.3.1...@ttoss/http-server-auth@0.3.2) (2026-06-14)

**Note:** Version bump only for package @ttoss/http-server-auth

## [0.3.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.3.0...@ttoss/http-server-auth@0.3.1) (2026-06-14)

**Note:** Version bump only for package @ttoss/http-server-auth

# [0.3.0](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.2.1...@ttoss/http-server-auth@0.3.0) (2026-06-14)

### Features

- **http-server-auth:** pass ctx to auth callbacks + MCP OAuth guideline ([#1061](https://github.com/ttoss/ttoss/issues/1061)) ([c627241](https://github.com/ttoss/ttoss/commit/c627241748d27d93849cb81569d08e0773a466f3)), closes [#1058](https://github.com/ttoss/ttoss/issues/1058)

## [0.2.1](https://github.com/ttoss/ttoss/compare/@ttoss/http-server-auth@0.2.0...@ttoss/http-server-auth@0.2.1) (2026-06-11)

**Note:** Version bump only for package @ttoss/http-server-auth

# 0.2.0 (2026-06-10)

### Features

- **@ttoss/http-server-auth:** add authentication middleware package ([#1038](https://github.com/ttoss/ttoss/issues/1038)) ([a1e995e](https://github.com/ttoss/ttoss/commit/a1e995e93d0224c5cc3e1683c486fd4c162a17d6))
