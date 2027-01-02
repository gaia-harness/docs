# GAIA's actual surface

Verified against gaia `7481ad997` (the 2.5.2 release candidate), 2027-01-02. Volatile: re-check before publishing. When this file disagrees with `.gaia/release-exclude` or the source, the source wins. At each release tag, bump the SHA above and refresh the lists.

Read by the `docs-audit` agent and the `source-survey` skill at start, and by anyone checking whether something ships.

GAIA is a pnpm workspace: the shared harness at the root (`.claude/`, `.gaia/`, `.githooks/`, `.github/`, `wiki/`, root `CLAUDE.md`), apps in `apps/<name>`, and libraries in `packages/<name>`. The React app and its frontend-only harness are in `apps/web/` (`apps/web/app/`, `apps/web/.claude/{rules,skills,instructions}`, `apps/web/CLAUDE.md`). The folder was `frontend/` from 2.0.0 to 2.3.1. Releases ship as `gaia-bundle-<tag>.tar.gz` with a `.sha256`.

**Layer 1: commands.** Each is a skill at `gaia/.claude/skills/<name>/SKILL.md`. GAIA ships no `.claude/commands/` files since 2.4.0; the typed names did not change.

| Adopter | Contributor-only |
|---|---|
| `/gaia-init`, `/setup-gaia`, `/gaia-debt`, `/gaia-next` (2.4.0), `/gaia-residue`, `/gaia-cleanse`, `/gaia-codify`, `/gaia-fitness`, `/gaia-forensics`, `/gaia-wiki`, `/update-deps`, `/update-gaia` | `/gaia-release`, `/distribution-vet`, `/gaia-truth`, `release-notes` |

User-only commands set `disable-model-invocation`: `/gaia-init`, `/setup-gaia`, `/gaia-fitness`, `/gaia-forensics`, `/gaia-codify`, `/gaia-residue`. `/gaia-spec` and `/gaia-plan` are removed in 2.4.0. `/health-audit`, `/gaia-handoff` and `/gaia-pickup` were removed earlier.

**Layer 2: other skills.** Root: `file-tech-debt`, plus the `gaia/` references folder (no slash entry) and `gaia-mod/` (2.5.2; `gaia-usage/` in 2.5.0 and 2.5.1), a Claude Code mod rather than a skill: it stores the 5-hour and 7-day usage reading, shows the usage message and pauses at 99%, adds `/gaia-limits`, shows a running audit's progress, and draws the nudges as buttons outside the terminal. Nobody has tried it in VS Code. `apps/web/.claude/skills/gaia-mod/` is its generated copy. Frontend, `gaia/apps/web/.claude/skills/`: `gaia-react-perf`, `new-component`, `new-hook`, `new-route`, `new-service`, `playwright-cli`, `react-code`, `skeleton-loaders`. `react-doctor` installs per machine under `apps/web/.claude/skills/` (gitignored). Removed in 2.4.0: `naming-conventions`, `tdd`, `tdd-react`, `typescript`, `tailwind`, `a11y-fixes`, `eslint-fixes`. Frontend runbooks Claude follows on request are in `gaia/apps/web/.claude/instructions/` (`add-locale.md`, `remove-i18n.md`, `snake-case-api.md`).

**Layer 3: workflow references** at `gaia/.claude/skills/gaia/references/`: `cleanse.md` (+`cleanse/`), `codify.md`, `debt.md` (+`debt/`), `fitness.md`, `forensics.md` (+`forensics/`), `residue.md`, `wiki.md` (+`wiki/`), `setup/`, `cost-record.md`, `isolation.md`, `pr-review.md`, `toolchain.md`, `work-lifecycle.md`, `worthiness-step.md`. Contributor-only blocks inside them are marked `gaia:maintainer-only`. Specs, plans and research live in the gitignored `.notebook/` at the main checkout.

**Layer 4: bundled CLI** at `gaia/.gaia/cli/gaia` (ships): `audit` (run, exempt, gate-paths, specialist-question, runs), `scaffold`, `react-perf reduce`, `wiki` (state, commit-classify, state-init, state-bump, page-index, orphans, near-collisions, dead-paths, frontmatter, empty-sections, broken-links, chain), `fitness`, `labels sync`, `migrate-csf4`, `packages sync-settings`, `codify-ledger`, `codify-tally`, `finding-class`, `update`, `update-deps`, `init`, `setup`, `sandbox`, `ping`, `residue-tally`, `residue-cursor`, `residue-record`, `value-sets`. `gaia --help` is authoritative. The release namespace lives only in `.gaia/cli/gaia-maintainer` (contributor-only). CLI source (`.gaia/cli/src/`, `test-fixtures/`, configs) and `.gaia/cli/health/` are contributor-only.

**Layer 5: supporting machinery**:

| Surface | Adopter-shipped | Contributor-only |
|---|---|---|
| Hooks (`.claude/hooks/*.sh`, registered in `.claude/settings.json`; `apps/web/.claude/settings.json` is generated from it plus an overlay) | All shipped: guards (`block-*`, `autonomy-gate`, `pr-merge-audit-check`, `worthiness-presence-check`), recorders and context injectors, `provision-worktree`, `usage-capture`, `wiki-session-start` | none (some hold maintainer-only blocks) |
| Doctrine (`.claude/doctrine/`, injected by hooks or read on demand) | `execution`, `rate-limit-checkpoint`, `testing`, `testing-react`, `testing-shell` | `.claude/maintainers/` |
| Native git hooks (`.githooks/`) | `pre-commit`, `commit-msg`, `post-commit`, `pre-push` (runs knip; its distribution checks are a maintainer-only block) | none |
| Rules | Root `.claude/rules/` (ambient-context-resolution, bats-assertions, code-comments, coding-guidelines, context-discipline, fenced-copy-paste-blocks, file-placement, generated-files, guards-must-fail, issue-claim, issue-writing, naming, no-pattern-kill, pr-merge, quality-gate, shell-cwd, single-source-of-truth, subagent-dispatch, typescript, user-questions, wiki-style, working-doc-ids); frontend `apps/web/.claude/rules/` (accessibility, api-service, coding-guidelines-react, design-baseline, i18n, ports, react-router-docs, routes, shadcn-ui, storybook) | `.claude/rules/maintainers/` |
| Agents (`.claude/agents/`) | `audit-refuter`, `fitness-judge`, `pr-reviewer`, `security-test-writer`, `worthiness-evaluator`. The `code-audit-*` agents are removed in 2.4.0: `gaia audit run` replaces them. | none |
| Audit data (`.gaia/audit/`) | `path-classes.json`, `checklists/`, `prompts/` | the `maintainer-*` files in both folders |
| CI workflows (`.github/workflows/`) | `tests.yml` (one required check, `Vitest and Playwright`; its `Value sets` job is a maintainer-only block), `chromatic.yml`, `pr-conventions.yml` (advisory) | `release.yml`, `cli-tests.yml`, `audit-ci-tests.yml`, `distribution-harness.yml`, `shell-lint.yml`, `forensics-triage.yml`, `harness-split-issues.yml`, `shipped-surface-leak-check.yml`. No Claude-on-Actions workflow exists. |
| Wiki (`gaia/wiki/`) | most of `modules/`, `concepts/`, `decisions/` | `entities/`, `meta/`, and the individual pages `.gaia/release-exclude` lists (Release Workflow, Audit Reliability Floor, Release-Notes, Bundle-time Scrub, CLI-Binary-Split, Folding Shell Scripts into the CLI Binary, Forensics Triage Workflow, Sharded CI Test Matrix, Shell Guard Fixture Discrimination, Local Test Runtime, Dependabot as a Data Source, Maintainer-only Debt Source Record), plus every `gaia:maintainer-only` block |
| Governance | `.gaia/templates/README.md` (regenerated at scaffold), `.gaia/LICENSE` (GAIA's MIT notice, scoped to GAIA-provided files) | repo `README.md`, `CHANGELOG.md`, `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORTERS.md`, `.github/CODEOWNERS`, `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md`, `.github/FUNDING.yml`, `.gaia/project.json` (each project writes its own) |

**Things that are protected by obscurity (do NOT document anywhere public):** CLI subcommand names beginning `_internal-`, and the `gaia-maintainer release*` subcommand list. See `do-not-document.yml` in this folder.

When in doubt, grep `.gaia/release-exclude`. When a wiki page itself ships but contains `gaia:maintainer-only` blocks, treat those blocks as nonexistent for adopter purposes.
