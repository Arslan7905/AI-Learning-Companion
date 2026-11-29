# Migration revisions

Phase 4 adds `0001_phase4_accounts` for users, private workspaces and Web sessions. Run explicit Alembic commands with the separate migration role on an authorized development database. The app runs without startup DDL. `alembic heads` inspects the graph without connecting. Verify rollback only on a disposable database because downgrade removes the Phase 4 tables.
