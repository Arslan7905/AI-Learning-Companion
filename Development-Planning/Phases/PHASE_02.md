# Phase 2 — AI Learning Engine

Status: planned, separate approval required. PR-03–07,10,12–14. Read [AI architecture](../../Documentation/Architecture/AI_ARCHITECTURE.md), [features](../../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [lifecycle](../../Documentation/Database-Design/DATA_LIFECYCLE.md) and [quality](../Testing-Strategy/TESTING_AND_QUALITY.md).

## 1. Objective

Turn reviewed recordings and PDFs into grounded, editable learning notes with source fidelity and independent transcript retention.

## 2. Scope

Milestone A validates provider/ASR/PDF extraction; B delivers structured note forms and citations; C delivers editor/version lifecycle and deletion hardening. No course-wide RAG yet.

## 3. Features to implement

Add quarantined PDF/slide-as-PDF uploads, page-preserving extraction and explicit unsupported/corrupt/encrypted/scanned-only outcomes. Implement ASR adapters, language hints/detection, English/Urdu/code-switch evaluation, uncertainty display, timestamp alignment, supported anonymous speaker labels and transcript corrections. Supported offline ASR may ship only after actual device/language validation.

Implement explicit review-to-processing request, estimate/authorization, async stage status/retry/cancel and ephemeral non-retained transcription. Generate detailed notes, short revision notes, summary, important points, definitions, examples, important teacher explanations and evidence-based possible emphasis/repetition. Separate teacher statements from AI explanation. Add source anchors and user preview. Add immutable original AI snapshot, editable draft, save-new/replace-confirmation/restore/rename/delete version and concurrent conflict copies. New uploads only offer regeneration; never change active notes automatically.

## 4. Technical requirements

Provider-independent ASR/generation adapters; source-revision snapshots, schema-validated blocks, stage keys/leasing and SQL usage reservations. Sandboxed PDF extraction with page reports and resource limits. No persistent transcript/vector when retention disabled. Purge transient text immediately after required stages and within lifecycle maximum even if failed; retries after expiry must rederive from surviving audio. Preserve raw audio and independent PDF/notes controls. Use atomic note active-pointer revision checks.

## 5. Dependencies

Approved Phase 1 with recovery/sync evidence; first provider/model selection, contractual training exclusion/retention/region approval, ASR quality baseline and test spend budget. Confirm extraction library licensing/security and provider deletion ability before private material dispatch. Unresolved provider gates block real transfers, not deterministic adapter/interface work.

## 6. Expected deliverables

Provider decision/evaluation record, source processing pipeline, PDF/transcript viewers, note editor/history, asynchronous job UI, bilingual benchmark report and lifecycle purge evidence. Include exact model/prompt/schema versions and known noisy/code-switch limitations.

## 7. Testing requirements

Quality gates 3–6 and 8 plus editor E2E, extraction sandbox, failed/partial job recovery, cancellation race, provider timeouts/repeated responses, source-deletion-during-generation and concurrent version edits. Test retained/non-retained transcript variants, audio/PDF independent deletion and citations after source loss. Confirm ephemeral cleanup with failed jobs and provider copies.

## 8. Security requirements

Explicit cloud transfer acknowledgement, no private-content training, secrets server-only, quarantine/anti-malware, no parser network, prompt injection fixtures and tenant checks at dispatch/publication. Generated HTML/content sanitized; uncertainty is not concealed.

## 9. Acceptance criteria

PDF pages have valid anchors or explicit extraction failures. English/Urdu/code-switch ASR and grounded notes meet proposed reviewed quality thresholds or block beta. Source IDs/time/page bounds validate. Original AI snapshot survives edit/replace/restore without automatic mutation; deliberate deletion works. Concurrent edits preserve both versions. Retention-off runs leave no transcript text or transcript vectors after expiry. Provider retry never duplicates artifacts or logical user charges. Adding a file leaves current notes unchanged until explicit promotion.

## 10. Definition of done

All A/B/C acceptance and bilingual human review evidence complete; privacy/vendor gates resolved, measured cost recorded, documentation current and Phase 2 reviewed. Stop for Phase 3 approval.

## 11. Explicitly outside phase

Course retrieval/chat/search index, flashcards/quizzes, professional outputs/collaboration/payments, visual OCR guarantees, native slide conversion and iOS.

## 12. Documentation to update

AI/provider decisions, API/schema/source anchors, lifecycle/retention, features/screens, quality benchmark evidence, roadmap and [decision register](../../PRE_DEVELOPMENT_REPORT.md).
