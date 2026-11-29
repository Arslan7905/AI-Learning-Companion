# Development and Git workflow

Applies to future authorized work; current [phase1.md](../phase1.md) is environment preparation only. Complements [permanent rules](Instructions/instructions.md) and [AGENTS.md](../AGENTS.md), without replacing them.

## Repository state and branching

One local repository was initialized at `D:\AI-Learning-Companion` with unborn `main`. No commit, index staging, remote or additional branch was created. Existing inherited Git user.name/user.email are configured; values were neither changed nor copied into reports. Global init.defaultBranch currently says `master`; `git init --initial-branch=main` selected main only for this project without changing global configuration.

| Branch | Use and integration rule |
| --- | --- |
| `main` | Stable, reviewed/approved state; never treat unreviewed local work as a release |
| `develop` | Ongoing integration; create from approved main only when actual integration work begins |
| `feature/<scope>-<short-name>` | Approved feature/task from develop, e.g. `feature/recording-recovery` only when recording is authorized |
| `fix/<scope>-<short-name>` | Nonurgent defect correction from develop |
| `release/<version>` | Stabilization from develop; fixes/documentation only, then reviewed merge to main and back to develop |
| `hotfix/<scope>-<short-name>` | Urgent production fix from main; review/tests then merge main and backport to develop/release as needed |

Do not create empty branches now. Never force-push shared branches or rewrite user history without explicit approval. For future collaboration recommend pull requests, required checks and protected main/develop after an authorized remote exists; none of those remote controls are configured locally. Review diffs for content, privacy and migration effects. Prefer merge commits for release/hotfix history and small reviewed commits for feature work; a hosting-specific merge policy remains reviewable, not an installed tool requirement.

## Initial commit procedure — deferred

The assignment explicitly authorizes repository initialization, not an automatic commit of the existing documentation. Do not infer commit authorization from a configured identity. After explicit authorization:

1. Confirm `git status --short --branch`, repository root and history; inspect each intended file, ignore behavior and secret-scan results.
2. Verify intended name/email locally without inventing or changing global identity. If missing, ask the user for exact identity.
3. Stage explicit reviewed paths using `git add -- <path> ...`; avoid `git add .`/`-A` when unrelated changes may exist.
4. Inspect `git diff --cached --check`, `git diff --cached --stat` and full staged diff. Unstage only own intended paths if needed; never discard working files.
5. Commit only the authorized, reviewed scope, e.g. `chore(environment): prepare development workflow`; then verify status/history. New repositories have no HEAD, so an ordinary `git diff` alone is insufficient to review untracked documents.
6. Create integration branches later as needed. Creating a remote, pushing or uploading project files requires separate explicit authorization. Do not invoke GitHub login/create/push now.

## Commit convention

Use `type(scope): short description`, imperative and concrete. Types: feat, fix, docs, test, refactor, chore, build, ci. Examples: `docs(architecture): clarify source retention`, `test(sync): cover replayed uploads`. Keep unrelated changes separate; explain rationale, compatibility/migration risk and validation in the body when needed. Never place secrets/private source content in messages or diffs.

## Execution loop and change management

1. Read the user's exact assigned phase file and current status; distinguish the environment 29-phase naming from the preserved six broad product phases. No automatic advancement.
2. Inspect code/docs/Git status, applicable instructions, existing behavior and architecture before editing. Record user changes and avoid staging/rewriting them.
3. Identify scope, acceptance and dependencies. Document unresolved material decisions and obtain approval before architecture/cost/privacy/security/UX changes; proceed with independent authorized work.
4. Implement small modular increments only within approved scope; avoid duplicated behavior and unnecessary dependencies. This step is deferred entirely in the current preparation assignment.
5. Execute [quality workflow](QUALITY_AND_TESTING_WORKFLOW.md), inspect failures, preserve data and report unavailable checks as unverified. Do not skip requirements silently.
6. Update owning technical documents, API/schema/migrations and decision records when implementation changes behavior. Preserve original instruction documents; do not rewrite historical phase plans as a shortcut.
7. Report completed tasks, all created/modified files, dependencies/versions introduced, tests actually run/results, limitations, open decisions and deferred scope. Request phase review and stop.

No installation, dependency resolution, application CI, deployment, database creation or cloud service is introduced by this workflow document. Migrations, tests and release procedures become executable only in their authorized phases.
