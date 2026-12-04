# Implemented API contracts

`openapi.foundation.json` preserves the Phase 3 process-health and database-readiness contract. `openapi.phase4.json` adds the implemented development account, session and private-workspace routes. Generate the Phase 4 contract with `backend\.venv\Scripts\python.exe scripts/export_openapi.py --phase4` from the workspace root. Provider credentials and the Web gateway are configured locally. The proposed product API remains a separate design.

`openapi.phase5.json` adds the private course and lecture hierarchy. From the workspace root, run `backend\.venv\Scripts\python.exe scripts/export_openapi.py --phase5` to regenerate it. [Phase 05 library and API setup](../Development-Planning/PHASE_05_LOCAL_LIBRARY.md)

`openapi.phase6.json` adds recording metadata. Generate it with `backend\.venv\Scripts\python.exe scripts/export_openapi.py --phase6`. [Recording design](../Documentation/Architecture/PHASE_06_RECORDING.md)
