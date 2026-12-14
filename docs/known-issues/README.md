# Known issues and release gaps

The [phone UI audit](mobile-ui-audit.md) inventories the unreleased field screens, findings, refinements and device-validation limits. Source changes are checked separately from rendered acceptance.

## Code quality audit — 31 October 2026

The [beta.3 release review](beta3-release-review.md) records the release-wide correctness review, fixed defects and open product questions. The [monorepo audit](code-quality-audit.md) records typing, duplication, unused-code, styling and dependency findings, safe changes and intentionally deferred work. The formatter and unused-code baselines are closed by the follow-up; the audit distinguishes completed source checks from device acceptance.

## Dependency review — 29 October 2026

Updated compatible lockfile resolutions from node-forge 1.4.0 to 1.4.2 and fast-uri 3.1.8 to 3.1.9. The [Forge release notes](https://github.com/digitalbazaar/forge/blob/v1.4.2/CHANGELOG.md) confirm the RSA verification fix; the [fast-uri advisory](https://github.com/advisories/GHSA-w74x-v6f9-j3xg) identifies 3.1.9 as patched. Earlier dated counts below are historical checkpoints.

**Upstream alerts remain; identified Expo call paths locally patched:** Zod 3.25.76 ([collection memory exhaustion](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5), high) and deepmerge 4.3.1 ([prototype poisoning](https://github.com/advisories/GHSA-gcqx-w48m-w2h4), low), through Expo CLI/config tooling. The live after-audit reports 8 affected-package entries: 3 high and 5 low, propagated from these two underlying advisories. The registry has no patched Zod 3 or deepmerge release at review time. Latest Expo CLI 58.1.17 still requires Zod ^3.25.76. Forcing Zod 4 or npm's proposed Expo SDK 51 downgrade is not a compatible fix.

Both production workspace audits (backend/frontend, omit development dependencies) report zero findings. Source inspection places the remaining calls in development plugin/MCP-schema validation and local Expo configuration merging, not Rafik HTTP handlers. Guarded local backports now reject unsafe deepmerge keys and stop oversized bounded Zod3 collections before child parsing; Expo plugin/output limits cover its formerly unbounded arrays. See [ADR 0035](../decisions/ADR-0035-expo-tooling-security-backports.md). Unused bundled Zod v4 paths are not patched or approved for use. These focused fixes do not prove arbitrary plugin code or schemas safe. Keep project/plugins trusted and Metro/dev tools private; reassess compatible upstream fixes before native release. Npm prod/dev flags alone do not identify tooling pulled in by Expo. Version-based npm/GitHub alerts remain even after these local patches and must not be dismissed as upstream-fixed. Main is unchanged pending release approval. See [verification](../verification/README.md#dependency-patches--29-october-2026) and the [live report](../verification/receipts/2026-10-29-dependency-audit-after.json).

## Coach UX revamp follow-up — 27 October 2026

The [coach dashboard UX revamp plan](ui-ux-audit.md#coach-dashboard-ux-revamp--27-october-2026) is approved for phased implementation; nothing is implemented yet. Open items:

- **Terminology (deferred by founder):** one record type is labelled "Workout history" in navigation, "Session history" on Athlete plans and "recorded sessions" in its empty state. The founder has not chosen names for these; do not rename them until a decision is recorded. Resolved 28 October 2026: the consent-gated participation-status feature, formerly "Injury status", "Athlete status" and "Participation", is now "Athlete health" everywhere in the web app.
- **Groups observation (resolved, intended scoping):** coaches see groups they created or belong to; the seeded group was created by an administrator without the coach as a member. The coach empty state now says so.
- **Exercises layout (fixed in phase 4):** the sort control keeps its caret padding and the list pagination has its own padded footer.
- **Event time display (rendered, cause unconfirmed):** a seeded event showed "GMT+0" in an Asia/Dubai institution. Check whether this is the stored event timezone or a display defect.

## Founder walkthrough follow-up — 25 October 2026

The current correction slice addresses athlete program scope, staff-route rendering, assigned-group discovery, conversation initiation and typing, coach selection and food recording. Its [validation guide](../testing/instance-validation.md) records expected behavior and the remaining observations. The first fixed-time individual workout agenda/start/resume/scheduling UI is implemented on the release branch. Weekly/automatic individual preparation and group templates/results are now implemented on the release branch. Remaining beta.3 work includes historical occurrence reconciliation, Android workout capture and a bulk attendance-to-results journey with revisitable corrections. Do not treat these as delivered by the UI fixes. Exercise redundancy and starter food breadth need a source/rights-aware content-curation pass; preserve immutable exercise identities and do not claim a comprehensive or live USDA service.

The [web UI/UX audit](ui-ux-audit.md) records design inconsistencies, rendered/source evidence, remaining review coverage and the proposed standardization sequence. The [design system](../DESIGN_SYSTEM.md) awaits founder approval; these proposals are not release claims.

Beta.1, including Android, is published and accepted for beta evaluation. This page lists remaining product limitations, follow-up coverage and per-installation operational checks; these are not all beta.1 release blockers. The [beta readiness table](../operations/release-checklist.md#project-beta-readiness-19-october-2026) distinguishes publishing actions, accepted first-user backlog and institution-specific live-data gates. A gap is not described as a reproduced defect unless a failure was observed. Historical gym-first issues are kept in the [archive](../archive/README.md), not treated as current university requirements.

| Priority | Status and evidence                                                                                                                                                                                                                      | Impact                                                                    | Proposed next step                                                                                                                                 |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1       | **First-user backlog (deferred by founder, 17 October 2026):** sport-task taxonomy and field-drill coverage have not been evaluated with a university coach. See the [Stage 4 workflow audit](../requirements/stage4-workflow-audit.md). | Existing content may not match a real university sport's tasks.           | During first-user evaluation, capture actual field tasks and decide the required taxonomy/content before claiming broad sport coverage.            |
| P1       | **First-user / pre-production backlog (deferred by founder):** university task review and institution privacy/security sign-off have not occurred. The injury workflow is limited participation status, not a clinical record.           | Local checks cannot establish usability or local policy/legal compliance. | Run with synthetic data first. Obtain institution approval before entering real athlete data.                                                      |
| P1       | **Operations backlog (first-user deployment):** retention checkpointing and failure retry exist, but deployment alert wiring/delivery are unverified. See [operations](../operations/README.md).                                         | Operators may not be notified when retention cleanup stops succeeding.    | Configure and rehearse a university-owned alert before relying on injury retention in a live deployment.                                           |
| P1       | **Live-data deployment gate:** Stage 3 update/rollback rehearsal and production security review remain open; backup/restore has founder acceptance.                                                                                      | Local Compose startup does not prove safe production updates or rollback. | Complete the disposable Unix-host rehearsal and review production configuration using the [release checklist](../operations/release-checklist.md). |

**Stale offline banner — source fix and founder phone report (20 October 2026):** transport failures now have localized messages. The signed-in runtime rechecks access after authenticated recovery or active retry and keeps roster/editor UI mounted. The final rebuilt candidate from `5d1ce76` includes the fix and passed packaging/signature checks; the founder subsequently reported the instructed S20+ phone walkthrough passed on 20 October. Exact installed build and per-step visual evidence were not supplied; broader native coverage remains open. The original APK’s emulator receipt is historical evidence. See [verification](../verification/README.md).

Code-inspection hypotheses must be labeled as such and accompanied by their impact and a way to confirm them.

## Web beta evidence still to collect

**Collected in R0, 19 October 2026:** focused rendered journeys now cover later-page athlete plans, nutrition plans and events (Chromium desktop, WebKit phone, Arabic dark at 320 px), plus multi-file message send, exact retry, reload and recipient revocation. These are focused checks, not every screen, theme or device combination. See [verification](../verification/README.md#r0-beta1-close-out--19-october-2026).

**P3 — build-tool compatibility warning:** the current Vite build succeeds but warns that the JSON import in `apps/frontend/vite.config.ts` needs an import attribute for a future native config-loader default. This is a future toolchain compatibility issue, not an observed production-app failure. Address before adopting that default/major upgrade; do not suppress it as evidence of compatibility.

## Code-inspection findings — 19 October 2026

These came from reading `main` at `8ae1fbf` while preparing the [post-beta.1 release plan](../requirements/release-plan-post-beta1.md). R0 checked them in disposable browser and API runs; see [verification](../verification/README.md#r0-beta1-close-out--19-october-2026).

- **Fixed — D1:** after a workout, **Rate your session** linked to `/institution/{workspace}/trainee/feedback`, which only the not-found route matched. Reproduced in Chromium, fixed, and covered by a browser regression check.
- **P3 — H1, confirmed as dormant behavior:** changing an athlete's coach keeps their active assignment, which matches organization-owned history. Deactivating an athlete leaves the assignment `active`, but sign-in access, active-plan analytics, follow-up tasks and athlete-plan lists all exclude inactive members. **Impact:** a reactivated athlete gets the old plan back as active. **Next step:** the explicit end-assignment command planned in Release 1 slice 1c.
- **P3 — H2, audit gap:** `organization_injury_access_log` records sensitive reads and changes, but no screen or export reads it. **Next step:** founder decision on an athlete-visible access history or an operator export.

## Browser test maintenance

**P2 — stale browser specs outside CI, observed 19 October 2026:** these fail the same way on unmodified source, so they are test debt rather than product regressions. CI runs only the onboarding journey.

- `instance-branding.e2e.ts` waits for a setup field labelled **Your full name** that no longer exists.
- The first test in `organization-feedback.e2e.ts` runs `docker compose exec` without the Compose file path.
- Both tests in `responsive-inbox.e2e.ts` use superseded conversation and client-row selectors.

**Impact:** these journeys have no current automated browser coverage. **Next step:** update each spec to the current UI, or retire it in favor of an equivalent journey. The stale single-file attachment test was replaced in R0.

**P3 — revoked staff see no explanation:** after membership deactivation, a staff member's next load returns them to the workspace chooser without saying their access ended. Access and data are removed correctly. **Next step:** show a short notice on the chooser when the previous institution is no longer available.

**Repaired in Release 1b:** `organizations.e2e.ts` now creates its institution through the API instead of a retired setup button. It asserts the current outcomes of primary reassignment, revocation and the last-admin refusal.

**Repaired in Release 1c:**

- `programming.e2e.ts` now reviews workouts from Session history and adapts programs from the athlete plan detail.
- The independent-coach test that opened retired `/coach` screens was removed (ADR 0021).
- Restored the coach "Adapt this program" entry point. The 18 October browse change had left it reachable only from the athlete's own view.

**P3 — retry toast overlap:** a failed send shows a generic 5-second error toast. After a successful **Retry saved change**, that toast can stay visible for the rest of its timer next to the acknowledged message. **Next step:** close error toasts when the same command is acknowledged; this changes shared feedback, so regression-test every consumer.

## Android follow-up coverage and limitations

- **Follow-up coverage — not a beta.1 blocker:** isolated API checks passed auth/receipt/history/conflict and membership revocation. A resumed Android emulator pass confirmed offline score replay after app force-stop, native storage initialization/header evidence, rendered history/completion, recovery share cancellation and Arabic dark recovery. Temporary-profile cleanup is complete. A later signed Android 14 emulator pass proved cold offline startup without Metro and current-format state preservation through a controlled versionCode upgrade. The founder reported the first S20+ walkthrough passed on 20 October. Historical/schema migration, native account switching/conflict/revocation, accessibility and broader phone coverage remain open. See [actual evidence and limits](../verification/README.md).
- **Follow-up scope/evidence — not a beta.1 blocker:** online attendance/score correction history, server/device comparison, explicit plain-text recovery sharing and English/Arabic UI are implemented. Their populated pagination, denied reads, recovery/share behavior and locale/draft persistence need native acceptance. Instance URL scanning remains unimplemented. Text sharing rejects oversized copies without truncation; individual-item sharing is available, with assisted recovery required if an individual record exceeds the limit. No auto-import, remote wipe or secure-erasure guarantee exists.

- **P1 — unpatched tooling dependencies, corrected 19 October 2026:** the earlier zero-advisory result came from npm offline mode and is invalid as registry evidence. Explicit online audit found 27 affected package entries. The scoped Xcode UUID 11.1.1 override removes eight moderate entries; 19 high entries remain through two underlying dependencies: `braces@3.0.3` ([GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm)) and `node-forge@1.4.0` ([GHSA-86w9-cpqp-85rv](https://github.com/advisories/GHSA-86w9-cpqp-85rv)). No compatible patched version was available in the registry during this review; npm's proposed Expo/React Native downgrades are not accepted fixes. These paths belong to Expo/Metro and signing tooling, not the backend API dependency graph; this is not proof of zero runtime exposure. Keep build inputs trusted and development services private. The published evaluation beta retains these disclosed tooling advisories; track compatible upstream fixes for subsequent builds; see the online [before](../verification/receipts/2026-10-19-ci-audit-before.json) and [after](../verification/receipts/2026-10-19-ci-audit-after.json) receipts.

## Dependency audit — 22 October 2026

Registry-backed npm audit initially reported 22 affected-package entries (20 high, 2 moderate). Compatible Vite 8.3.5/Vitest 5.0.5 patches reduce this to 19 high entries propagated from two underlying advisories: [braces stack-exhaustion](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm) and [node-forge RSA verification](https://github.com/advisories/GHSA-86w9-cpqp-85rv). npm reports no patched release for the underlying packages at the audit date (latest braces 3.0.3, node-forge 1.4.0). Downgrading Expo/React Native is not an accepted fix.

These dependencies are in the Expo/Metro/native development tooling tree. The deployed backend audit with `--omit=dev --workspace @rafik/backend` reports zero findings. Static frontend hosting and the bundled native runtime do not expose Metro’s development server. This narrows deployment exposure; it does not claim the development tooling is vulnerability-free. Keep development services private, build trusted source, and track upstream patches. Reassess when those versions change.

## Dependency audit — 14 December 2026

The registry-backed root audit found 16 vulnerabilities before remediation, including the reported high-severity [cross-spawn Windows command-injection advisory](https://github.com/advisories/GHSA-w3gc-668g-rf8f). The lockfile now resolves `cross-spawn@7.1.2` (the advisory's patched range starts at 7.1.1). Compatible updates also move Expo CLI, `@expo/fingerprint`, `glob`, `node-forge`, `terser`, and `ws` forward. A root `effect@3.22.1` override addresses the Prisma CLI's exact-pinned vulnerable Effect dependency without downgrading Prisma. The Expo tooling backport and tests now target the current CLI package layout and retain bounded plugin schemas/output.

The final online root audit reports seven moderate advisory instances and no high findings. They remain in the Expo fingerprint/minimatch/glob chain and the `react-native-svg`/`css-select`/`css-what` chain, both used by the mobile workspace. npm offers no safe compatible fix for the SVG parser chain and proposes an Expo downgrade for minimatch; do not force either major change without compatibility testing. These are still present in the mobile production dependency audit, so the app dependency graph is not vulnerability-free. Review the online audit again after upstream Expo and SVG releases address those chains.

Dependabot version updates are scheduled weekly in `.github/dependabot.yml`. GitHub repository administrators must also enable the dependency graph, Dependabot alerts and Dependabot security updates under **Settings → Code security and analysis**. Security update PRs are event-driven and do not wait for the weekly version-update schedule; email/web notifications depend on each maintainer's GitHub notification settings. Review and run CI before merging any security PR; automatic merging is intentionally not enabled.
