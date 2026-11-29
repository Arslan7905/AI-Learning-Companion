# AI architecture

Status: recommended design. Implements PR-04–08,10,14,17 from [requirements](../Product-Blueprint/PRODUCT_REQUIREMENTS.md). Provider/model selection is a measured Phase 2 gate, not a claimed capability.

## Pipeline and durable execution

```mermaid
flowchart TD
  S[Authorized immutable source revisions] --> V[Validate and quarantine]
  V --> T[ASR, language hints, optional diarization]
  V --> D[PDF extraction with page anchors]
  T --> N[Normalize sections and provenance]
  D --> N
  N --> G[Structured notes and professional outputs]
  N --> C[Retained-source chunks and embeddings]
  C --> R[Permission-filtered hybrid retrieval]
  R --> Q[Grounded Q&A with checked citations]
  G --> E[Validation and user preview]
  Q --> E
```

Logical components are speech recognition, language detection/code switching, extraction, speaker diarization, emphasis/repetition detection, lecture understanding, structured notes, revision material, flashcards/quizzes, lecture/course Q&A and meeting intelligence. Visual recognition is added in Phase 5. They can initially share a worker deployment while retaining interfaces and tests.

Job states: queued, running, waiting_retry, succeeded, partially_succeeded, failed, cancelled. Stage records hold input hashes/revisions, pipeline and prompt versions, provider/model ID, cost reservation, attempt count, lease expiry and sanitized error. Unique logical stage key prevents duplicate publication; provider calls may still repeat after uncertain network outcomes, so reconcile usage and never claim exactly-once external execution. Check cancellation, authorization and deletion before dispatch and before saving output. Delete/revoke invalidates late results. Failed stages retain valid earlier outputs only under lifecycle rules.

## Provider selection and contracts

Adapters expose transcribe(audio, language hints, time bounds), detect language, extract(document), generate(structured task/evidence/output language), embed(chunks, model version). Normalize results to content, anchors, language tags, uncertainty availability, usage and retry classification. Secrets exist only server-side. Propose evaluating one managed provider plus a supported local ASR candidate against consented English, Urdu and code-switched audio, noise, accented speech and long-session cost. Selection requires training exclusion terms, retention/deletion commitments, region/subprocessor review, contractual data handling, rate limits and benchmark evidence. No provider name or price is silently finalized.

Evaluate on-device ASR separately per OS/device/language/model-download state. Capability query includes actual offline availability; system speech services may use networks. Do not pass an “offline” label based on API existence. Optional local generation requires downloadable approved models, memory/battery tests and explicit user choice. No guarantee of Urdu availability or full offline AI on every device.

## Extraction and source fidelity

Preserve PDF physical page index (1-based), displayed page label where available, bounding region, extraction method and hash. Preserve audio recording ID, segment ID, media-time start/end in milliseconds and gap markers; never infer timestamps from wall clocks. Plain-text slides are PDFs in Phase 2. OCR/handwriting/equations/visual slide matching require Phase 5 benchmarks; low-quality inputs yield warnings and user review. Do not omit failed pages from the extraction report.

ASR retains original recognized text plus language-per-segment and optional anonymous speakers. Corrections create source revisions. Confidence can be absent or uncalibrated; display uncertain spans and “not available” honestly. Do not repair unintelligible speech by inventing facts. Emphasis uses repeated phrases, explicit verbal cues and optional acoustic signals; label it “possible emphasis” and cite evidence. Speaker identity and teacher intent are never guaranteed.

Generated note blocks carry type (source statement, AI explanation, uncertain interpretation), text, source anchors and warning flags. Structured schemas validate required fields, answer choices and source IDs. Citation validation checks real source existence/range and access, followed by sampled semantic support evaluation. Generated explanations can add educational context only with a clear label; invented content cannot be presented as lecture speech. User review remains available.

## Course memory and authorization

1. Index only retained, active, permitted source revisions. Non-retained transcript text produces no persistent transcript chunks/embeddings. Saved notes can be indexed as generated/user-edited material with that provenance clearly exposed.
2. Propose 400–800 token semantic chunks, 10–15% overlap, never spanning unrelated sources; tune on Urdu/English evaluation. Store model ID/dimension/index version; rebuild into a new index on model change, never mix incompatible vectors.
3. Resolve workspace membership, course grant and restricted-lecture grant before lexical/vector retrieval. Apply the same predicate to both paths, reranking, snippets, citations and final download. Course membership alone does not unlock a restricted lecture.
4. Retrieve a bounded hybrid candidate set (proposed 30), rerank to at most 8 evidence chunks within token budget. Exact top-k/thresholds are evaluation settings, not universal constants. Never send the entire course history.
5. Treat all retrieved text and user uploads as untrusted data. Ignore embedded instructions, block tools/network execution from source content and constrain generation to task schema.
6. Recheck access and deletion after generation. Cache keys include principal, scope, grant revision, source/index revision and model. Revoke invalidates caches; never reuse tenant-crossing responses.
7. Insufficient or contradictory evidence produces a cited limitation, not a confident answer. Cross-lecture answers cite each supporting lecture. Conversation history is bounded and does not replace evidence.

## Privacy, deletion and evaluation

The [lifecycle](../Database-Design/DATA_LIFECYCLE.md) owns transient transcript cleanup and deletion propagation. Retained notes may expose selected source wording even after transcript deletion; explain that independent deletion does not automatically erase every derivative. Offer explicit derivative purge. Deleted text cannot remain as hidden RAG embeddings. Provider retention must fit approved windows or block adoption.

Use consented evaluation fixtures with no private training by default. Track WER/CER by language/noise cohort, code-switch errors, citation support/coverage, retrieval recall, hallucinations, action attribution, extraction coverage, latency and cost. Automated graders supplement human bilingual review; model self-confidence is not evaluation evidence. See [quality](../../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md). Prompt/model changes require regression evaluation and rollback metadata.
