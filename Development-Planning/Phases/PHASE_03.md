# Phase 3 — Course Intelligence

Status: planned, separate approval required. PR-01,03,05,07,09,12–14. Read [AI design](../../Documentation/Architecture/AI_ARCHITECTURE.md), [security](../../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md) and [quality](../Testing-Strategy/TESTING_AND_QUALITY.md).

## 1. Objective

Deliver course memory, grounded lecture/course questions, search and useful study tools without widening source access.

## 2. Scope

A retained-source knowledge base; B hybrid retrieval, search/chat/floating assistant; C flashcards/quizzes and personal progress. Collaborative UI remains Phase 4; restricted-scope authorization must already work at the service boundary and in adversarial fixtures.

## 3. Features to implement

Index retained transcript revisions, PDF text and saved notes with provenance. Show index/pending/stale states. Deliver lecture chat and course chat across all permitted lectures, search with source snippets, citation navigation and insufficient-evidence answers. Assistant is reachable throughout the shell, with visible selected scope, navigation/help-only behavior when unscoped and no obstruction of recording controls.

Generate/edit source-linked flashcards and quizzes, show answer explanations, record attempts and due reviews privately, support downloaded study sets offline and deduplicated queued attempts. Course-wide study selection must expose actual source coverage; no implied access to restricted lectures. Distinguish AI-generated explanations and graded suggestions from source facts/formal assessment.

## 4. Technical requirements

Versioned chunks/embeddings with model/dimension metadata, bounded hybrid retrieval and reranking. Enforce workspace/course/restricted-lecture predicates before retrieval, rerank, snippet rendering and citation delivery; recheck at response publication. Prompt context is bounded evidence, never entire course history. Cache keys include principal/grant/index/source/model revision. Delete/revoke removes retrieval availability immediately and physical derivatives per lifecycle. Model/index migrations use parallel versioned rebuild and cutover. Personal attempts use append-only UUID deduplication.

## 5. Dependencies

Approved Phase 2/source provenance and deletion; approved embeddings model/terms/budget; bilingual annotated retrieval and quiz fixtures. Confirm filtered-vector recall/latency on selected PostgreSQL/pgvector. No external search service introduced without architectural approval.

## 6. Expected deliverables

Knowledge base/index rebuild runbook, search, lecture/course threads and assistant, study review UI, personal progress, API/schema additions and bilingual retrieval/generation evaluation report.

## 7. Testing requirements

Quality gates 3–5,7–8; hybrid retrieval recall under ACL filters, cross-lecture support, absent/conflicting evidence, malicious documents, embedding reindex, source correction/deletion, grant revision changes mid-answer and cache reuse between users. Quiz correctness, citation validity, attempt replay and offline study accessibility require E2E evidence.

## 8. Security requirements

No cross-user/tenant snippets, no restricted lecture leakage through counts/citations, no tool execution from evidence. Chat history is separately deletable and not auto-indexed as course truth. No model answer may grant access or decide authorization.

## 9. Acceptance criteria

Answerable questions meet reviewed retrieval/support thresholds; unanswerable questions expose limitations. Lecture and course scopes remain distinct. Every tested hidden source is excluded from retrieval and final artifacts, even during revoke/delete races. Index rebuilding never mixes model dimensions. Non-retained transcripts remain absent from vectors. Cards/quizzes are editable, source-linked and attempts replay once. Floating assistant works in English/Urdu across primary screens without obstructing capture.

## 10. Definition of done

A/B/C complete, permission and AI benchmark gates passed, study E2E/offline tests run, rebuild/rollback documented, limitations and cost reported, phase reviewed. Stop for Phase 4 approval.

## 11. Explicitly outside phase

Professional session intelligence, collaboration invitation UI, subscriptions/payments/admin, visual understanding, iOS and institutions.

## 12. Documentation to update

AI retrieval/chunk settings, API/schema/index decisions, lifecycle derivative graph, assistant/study screens, feature specification, quality evidence, roadmap and [report](../../PRE_DEVELOPMENT_REPORT.md).
