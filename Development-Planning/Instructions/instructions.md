# Permanent Codex development instructions

Read [master source](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [index](../../DOCUMENTATION_INDEX.md), [report/decisions](../../PRE_DEVELOPMENT_REPORT.md), the approved phase and its linked specifications before work. At the current stage, stop after documentation and wait for user approval. This file does not itself authorize implementation.

## Authority and change discipline

- Follow approved product and architecture documents. Never silently change core product requirements or remove working features without approval.
- Distinguish confirmed requirements, recommended defaults and unresolved decisions. Ask for approval before major architectural changes. Record approved changes with rationale and consequences in the owning architecture document and decision register.
- Inspect the directory and applicable AGENTS instructions first. Preserve existing user files/data; get permission before modifying pre-existing user work when required by the master instructions. Future phase authorization determines permissible implementation edits; it never authorizes unrelated deletion.
- Do not proceed to another phase until the current phase is reviewed and approved. Milestone completion is not permission for a later phase. Stop and report blockers honestly.

## Engineering rules

- Use maintainable, modular and well-documented code; keep domain boundaries and avoid unnecessary dependencies or microservices.
- Follow secure coding practices and least privilege. Use environment variables and secure secrets management; never commit API keys, credentials or passwords. Validate server-side authorization on every material, job, retrieval, export and citation.
- Maintain database migration discipline: reviewed versioned migrations, backups, tested upgrade/restore and preservation of existing data. Never edit applied migration history or perform destructive schema changes casually.
- Handle errors explicitly. Do not swallow recording, upload, extraction, provider or deletion errors. Preserve recoverable sources and drafts. Retries require idempotency and bounded budgets.
- Preserve segmented durable recording and independent retention/deletion. Do not trade data integrity/privacy for convenience. Never auto-overwrite notes when materials arrive.
- Keep AI providers behind adapters. No private-content training by default; no unsupported claims about offline ASR, AI confidence, recording survival or global legal compliance.
- Update documentation when implementation changes, including API/schema/lifecycle/phase acceptance and architectural decisions. Document compatibility pins and security advisories at freeze.

## Verification and handoff

Do not skip tests to save time. Execute the phase's unit, integration, API, device/browser, offline/recovery, security, accessibility and AI evaluations where applicable. Do not claim tests passed unless actually executed. List exact commands, environment/device/model/prompt/dataset versions, results and unresolved failures. A mock success is not provider/device evidence.

Before each milestone/phase handoff: review diff for unrelated changes/secrets, confirm no data loss or permission bypass, update acceptance evidence and known limitations, report incomplete work honestly, and describe the rollback path. Do not deploy, spend money, broaden sharing or send content to a new provider without authorization applicable to that action. An unavailable external decision blocks dependent work only; complete independent authorized tasks and document the boundary.

Canonical requirements are [product](../../Documentation/Product-Blueprint/PRODUCT_REQUIREMENTS.md); numeric policies are [lifecycle](../../Documentation/Database-Design/DATA_LIFECYCLE.md); security and testing are mandatory across every phase.
