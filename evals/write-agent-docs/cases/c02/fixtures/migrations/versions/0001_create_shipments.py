"""create shipments

Revision ID: 0001
Revises:
"""
import sqlalchemy as sa
from alembic import op

revision = "0001"
down_revision = None


def upgrade() -> None:
    op.create_table(
        "shipments",
        sa.Column("id", sa.Integer, primary_key=True),
        sa.Column("tracking_number", sa.String(64), nullable=False, unique=True),
        sa.Column("carrier", sa.String(16), nullable=False),
        sa.Column("status", sa.String(24), nullable=False, server_default="unknown"),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )


def downgrade() -> None:
    op.drop_table("shipments")
