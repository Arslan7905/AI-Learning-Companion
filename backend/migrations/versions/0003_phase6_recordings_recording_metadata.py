"""recording metadata

Revision ID: 0003_phase6_recordings
Revises: 0002_phase5_learning
"""

import sqlalchemy as sa
from alembic import op

revision = "0003_phase6_recordings"
down_revision = "0002_phase5_learning"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_unique_constraint(
        "uq_lectures_ancestry", "lectures", ["workspace_id", "course_id", "id"]
    )
    op.create_table(
        "recordings",
        sa.Column("id", sa.Uuid(), nullable=False),
        sa.Column("owner_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("course_id", sa.Uuid(), nullable=False),
        sa.Column("lecture_id", sa.Uuid(), nullable=False),
        sa.Column("title", sa.String(length=120), nullable=False),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("ended_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("duration_ms", sa.Integer(), nullable=False),
        sa.Column("sample_rate", sa.Integer(), nullable=False),
        sa.Column("origin", sa.String(length=8), nullable=False),
        sa.Column("status", sa.String(length=10), nullable=False),
        sa.Column("retain_transcript", sa.Boolean(), nullable=True),
        sa.Column("fingerprint", sa.String(length=64), nullable=False),
        sa.Column("revision", sa.Integer(), server_default="1", nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.Column("deleted_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint("origin IN ('web', 'android')", name="ck_recordings_origin"),
        sa.CheckConstraint("status IN ('saved', 'recovered')", name="ck_recordings_status"),
        sa.CheckConstraint("duration_ms > 0", name="ck_recordings_duration"),
        sa.CheckConstraint("ended_at >= started_at", name="ck_recordings_timestamps"),
        sa.CheckConstraint("sample_rate BETWEEN 8000 AND 192000", name="ck_recordings_rate"),
        sa.ForeignKeyConstraint(["owner_id"], ["users.id"], ondelete="RESTRICT"),
        sa.ForeignKeyConstraint(
            ["workspace_id", "course_id", "lecture_id"],
            ["lectures.workspace_id", "lectures.course_id", "lectures.id"],
            name="fk_recordings_lecture_ancestry",
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "ix_recordings_lecture",
        "recordings",
        ["workspace_id", "course_id", "lecture_id", "id"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index("ix_recordings_lecture", table_name="recordings")
    op.drop_table("recordings")
    op.drop_constraint("uq_lectures_ancestry", "lectures", type_="unique")
