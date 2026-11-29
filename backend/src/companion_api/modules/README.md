# Future domain modules

The backend is one modular monolith. Future approved domains (identity, workspaces, courses, media, notes, AI, sync and billing) will own explicit service boundaries within this package. None is implemented or exposed now. Workers will reuse domain services; this directory is not a set of premature microservices.
