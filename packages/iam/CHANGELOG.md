# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.7.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fiam%400.6.0...%40ttoss%2Fiam%400.7.0) (2026-12-20)

### Features

- **iam:** an absent per-check key decides only its own clause ([#1517](https://github.com/ttoss/ttoss/issues/1517)) ([a0eee3e](https://github.com/ttoss/ttoss/commit/a0eee3edce7314108f5a432430412cee6ed99b83))

# [0.6.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fiam%400.5.0...%40ttoss%2Fiam%400.6.0) (2026-12-17)

### Features

- **iam:** createAuthorizer carries a check's systemTagBags onto the chain ([#1515](https://github.com/ttoss/ttoss/issues/1515)) ([8b66a6b](https://github.com/ttoss/ttoss/commit/8b66a6b98e9d4dc0f67813661bab5cdc6a7bedfa))

# 0.5.0 (2026-12-17)

### Features

- **auth-core:** oidc verifier takes a jwks uri, an audience and an injected fetch ([#1498](https://github.com/ttoss/ttoss/issues/1498)) ([c63f74d](https://github.com/ttoss/ttoss/commit/c63f74db9233b1d8a589c3e989c4ba04f4b72fa6))
- **iam:** system-tag and request-context condition key families ([#1513](https://github.com/ttoss/ttoss/issues/1513)) ([d6ab901](https://github.com/ttoss/ttoss/commit/d6ab901f878fd60993d642b2e652ba2dfd15164d))

# [0.4.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fiam%400.3.1...%40ttoss%2Fiam%400.4.0) (2026-12-06)

### Features

- **iam:** read the catalog and denial codes from a runtime registry ([#1490](https://github.com/ttoss/ttoss/issues/1490)) ([b302c54](https://github.com/ttoss/ttoss/commit/b302c54a8c0ff9c830d6cd884253ace068441a7e))

## [0.3.1](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fiam%400.3.0...%40ttoss%2Fiam%400.3.1) (2026-12-05)

### Bug Fixes

- **iam:** fail closed on an unknown condition operator in evaluation and listing ([#1488](https://github.com/ttoss/ttoss/issues/1488)) ([48d267e](https://github.com/ttoss/ttoss/commit/48d267e32b7879f541e5f4c98ab217a214ae2bac))

# [0.3.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fiam%400.2.0...%40ttoss%2Fiam%400.3.0) (2026-12-04)

### Features

- **iam:** resource-type lookup; iam-postgresdb drops the postgresdb peer ([#1487](https://github.com/ttoss/ttoss/issues/1487)) ([d0598d7](https://github.com/ttoss/ttoss/commit/d0598d73fa2893932d5f9320c9ae0c91ca179eba))

# [0.2.0](https://github.com/ttoss/ttoss/compare/%40ttoss%2Fiam%400.1.0...%40ttoss%2Fiam%400.2.0) (2026-12-04)

### Features

- **iam-postgresdb:** compile iam policies into sequelize where clauses ([#1486](https://github.com/ttoss/ttoss/issues/1486)) ([d4a9e55](https://github.com/ttoss/ttoss/commit/d4a9e555e1af84d42d0f81703c75ec3a6b611015))

# 0.1.0 (2026-12-04)

### Features

- **iam:** add @ttoss/iam, policy-based access control ([#1485](https://github.com/ttoss/ttoss/issues/1485)) ([907c74c](https://github.com/ttoss/ttoss/commit/907c74c306717a2c35a822db9268c24f20054d34))
