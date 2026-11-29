# Phase 5 — Advanced Intelligence

Status: planned, separate approval required. PR-17 and strengthened PR-04/07. Read [AI architecture](../../Documentation/Architecture/AI_ARCHITECTURE.md), [security](../../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md) and [quality](../Testing-Strategy/TESTING_AND_QUALITY.md).

## 1. Objective

Add visually grounded lecture understanding and improved multilingual capabilities without reducing existing source fidelity or privacy.

## 2. Scope

A visual input/storage/consent and benchmark; B slide/whiteboard/handwriting/diagram/equation recognition and correction; C multilingual/model improvements and measured rollout. Discovery may narrow supported input formats only through explicit review, preserving planned product scope.

## 3. Features to implement

Support approved slide/image/frame inputs and optional scanned-PDF OCR. Associate visual regions with page/frame/media time when actual alignment evidence exists. Extract slide text, whiteboard/handwriting, diagrams and equations with preview, uncertainty and correction. Surface ambiguous symbols rather than silently normalizing incorrect math. Link visual evidence into notes/RAG with type-specific anchors. Improve language detection/code switching, Urdu mixed-script handling and evaluation cohorts; additional languages are individually capability-gated.

## 4. Technical requirements

Extend material and source-anchor types with image region/frame/page and recognition method/revision. Use bounded-resolution/frame sampling, deduplication and compute/spend budgets. Preserve originals; recognized text is a derived artifact with independent lifecycle and access checks. Do not infer synchronization from file order. Model/provider upgrades use versioned adapters, evaluated prompts and index migration if embeddings change. Native slide support requires sandboxed conversion and fidelity tests before being listed as accepted format.

## 5. Dependencies

Approved Phase 4; explicit input-format/capture-source decision, visual provider terms/region/cost review, consented benchmark including Urdu handwriting/equations, device performance/storage assessment and approved budgets. No camera/screen capture starts without deliberate permissions/consent.

## 6. Expected deliverables

Visual ingestion/review/correction UI, OCR/diagram/equation pipeline, region/frame anchors, RAG integration, bilingual/visual benchmark with per-class results and staged feature flags/rollback runbook.

## 7. Testing requirements

Evaluate slide text accuracy, region alignment, handwriting CER, mathematical exact-match/semantic correctness, diagram label relationships and source support across lighting/rotation/resolution classes. Publish class-specific acceptance proposals before implementation freeze; product approves thresholds using pilot evidence. Include failures/unknowns, adversarial images, parser bombs, long visual sessions, revoke/delete races, accessibility and old text/audio regression suites.

## 8. Security requirements

Images may contain bystander/sensitive information; minimize sampling and provider transfer, show user-selected source scope. Apply quarantine/resource limits and prompt-injection defenses to visual text. No face/biometric identification inferred from speaker/video material. Derivative OCR/embeddings follow source deletion.

## 9. Acceptance criteria

Every visual claim has a valid region/page/frame anchor or a clear AI-explanation/uncertainty label. Supported input classes meet their preapproved measured thresholds; unsupported handwriting/equations prompt correction or limitation. No silent loss of symbols/pages or unsubstantiated time alignment. Existing English/Urdu groundedness/permissions/recovery gates remain passing. Compute/storage cost fits approved budget and source deletion removes visual derivatives.

## 10. Definition of done

All approved input classes evaluated, corrections/lifecycle verified, multilingual non-regression complete, capability matrix and limits published, user review complete. Stop for Phase 6 approval. Unmeasured classes remain explicitly unsupported, not declared completed.

## 11. Explicitly outside phase

iOS, institutional deployments, external integrations, unapproved languages, unrestricted continuous video processing and guarantees of perfect handwriting/math recognition.

## 12. Documentation to update

Product supported formats/capabilities, AI models/benchmarks, API/schema anchors, lifecycle derivative graph, visual screens/design, security consent, business cost model, quality thresholds, roadmap and [report](../../PRE_DEVELOPMENT_REPORT.md).
