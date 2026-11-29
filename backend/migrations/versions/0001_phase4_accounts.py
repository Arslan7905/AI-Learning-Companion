"""Create development account, workspace and Web session tables."""

import sqlalchemy as sa
from alembic import op

revision = "0001_phase4_accounts"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column("issuer", sa.String(512), nullable=False),
        sa.Column("subject", sa.String(255), nullable=False),
        sa.Column("locale", sa.String(2), nullable=False, server_default="en"),
        sa.Column("output_language", sa.String(2), nullable=False, server_default="en"),
        sa.Column("timezone", sa.String(63), nullable=False, server_default="UTC"),
        sa.Column("active_workspace_id", sa.Uuid(), nullable=True),
        sa.Column(
            "created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()
        ),
        sa.Column(
            "updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()
        ),
        sa.UniqueConstraint("issuer", "subject", name="uq_users_identity"),
        sa.CheckConstraint("locale IN ('en', 'ur')", name="ck_users_locale"),
        sa.CheckConstraint("output_language IN ('en', 'ur')", name="ck_users_output_language"),
    )
    op.create_table(
        "workspaces",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column(
            "owner_id", sa.Uuid(), sa.ForeignKey("users.id", ondelete="RESTRICT"), nullable=False
        ),
        sa.Column("name", sa.String(100), nullable=False),
        sa.Column("creation_key", sa.Uuid(), nullable=True),
        sa.Column("creation_name_hash", sa.String(64), nullable=True),
        sa.Column("kind", sa.String(16), nullable=False, server_default="private"),
        sa.Column(
            "created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()
        ),
        sa.Column(
            "updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()
        ),
        sa.UniqueConstraint("owner_id", "id", name="uq_workspaces_owner_id"),
        sa.UniqueConstraint("owner_id", "creation_key", name="uq_workspaces_creation_key"),
        sa.CheckConstraint("kind = 'private'", name="ck_workspaces_private"),
        sa.CheckConstraint("length(btrim(name)) > 0", name="ck_workspaces_name"),
    )
    op.create_foreign_key(
        "fk_users_active_owned_workspace",
        "users",
        "workspaces",
        ["id", "active_workspace_id"],
        ["owner_id", "id"],
    )
    op.create_table(
        "web_sessions",
        sa.Column("digest", sa.String(64), primary_key=True),
        sa.Column(
            "user_id", sa.Uuid(), sa.ForeignKey("users.id", ondelete="RESTRICT"), nullable=False
        ),
        sa.Column("access_ciphertext", sa.Text(), nullable=False),
        sa.Column("refresh_ciphertext", sa.Text(), nullable=False),
        sa.Column("access_expires_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column(
            "created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()
        ),
        sa.Column(
            "updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()
        ),
    )
    op.create_index("ix_web_sessions_user_id", "web_sessions", ["user_id"])
    op.create_index("ix_web_sessions_expires_at", "web_sessions", ["expires_at"])


def downgrade() -> None:
    op.drop_table("web_sessions")
    op.drop_constraint("fk_users_active_owned_workspace", "users", type_="foreignkey")
    op.drop_table("workspaces")
    op.drop_table("users")
