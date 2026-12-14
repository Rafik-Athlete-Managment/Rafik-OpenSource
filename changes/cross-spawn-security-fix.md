## Changelog

- Updated vulnerable transitive dependencies, fixed the Prisma CLI's Effect advisory without downgrading Prisma, refreshed the Expo tooling backports and regression tests for the current Expo CLI, and added weekly Dependabot version checks for npm and GitHub Actions. GitHub security alerts and security update PRs still need to be enabled in repository settings.

## Ledger

- **14 December — Dependency security:** replaced `cross-spawn@7.0.6` with patched `7.1.2`, moved compatible Expo and tooling dependencies forward, and overrode Prisma CLI's exact-pinned `effect@3.20.0` to patched `3.22.1`. Updated the Expo tooling security backport and regression tests for the current CLI package layout, preserving bounded plugin input/output. Registry audit fell from 16 findings (6 high, 10 moderate) to 7 moderate findings. Remaining advisories are in the mobile Expo minimatch and SVG selector parser chains; no breaking override or Expo downgrade was applied. Added weekly npm and GitHub Actions Dependabot version checks. Repository-level Dependabot alerts/security updates and maintainer notification preferences must be enabled separately.
