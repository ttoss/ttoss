# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.3.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fhttp-server-audit%400.2.0...%40ttoss%2Fhttp-server-audit%400.3.0) (2026-12-09)

- feat(auth-core)!: verifyjwt enforces exp, nbf, aud, iss and typ; signjwt requires an expiry (#1500) ([dbdb5e4](https://github.com/ttoss/ttoss/commit/dbdb5e4e6b02d7aefd6105bf29781b71c288fd2a)), closes [#1500](https://github.com/ttoss/ttoss/issues/1500)

### BREAKING CHANGES

- verifyJwt, SigningKeySet.verify and the
  @ttoss/http-server-auth jwt strategy require `audience` and `issuer`
  (each may be null to skip the check); SigningKeySet.verify takes
  `{ token, audience, issuer }` instead of a token string; signJwt and
  SigningKeySet.sign require `expiresInSeconds` or a payload `exp`.
  Tokens without `exp` no longer verify.

# 0.2.0 (2026-12-06)

### Features

- **audit:** add @ttoss/audit, @ttoss/audit-postgresdb and @ttoss/http-server-audit ([#1489](https://github.com/ttoss/ttoss/issues/1489)) ([bf4c865](https://github.com/ttoss/ttoss/commit/bf4c865b9cd1b07464771f799192738eb35b990d))

# 0.1.0 (2026-12-06)

### Features

- **audit:** add @ttoss/audit, @ttoss/audit-postgresdb and @ttoss/http-server-audit ([#1489](https://github.com/ttoss/ttoss/issues/1489)) ([bf4c865](https://github.com/ttoss/ttoss/commit/bf4c865b9cd1b07464771f799192738eb35b990d))
