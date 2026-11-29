# Implemented API contracts

`openapi.foundation.json` preserves the Phase 3 process-health and database-readiness contract. `openapi.phase4.json` adds the implemented development account, session and private-workspace routes. Generate the Phase 4 contract with `backend\.venv\Scripts\python.exe scripts/export_openapi.py --phase4` from the workspace root. Provider credentials and the Web gateway are configured locally. The proposed product API remains a separate design.
