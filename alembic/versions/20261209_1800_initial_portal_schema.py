"""Initial portal schema

Revision ID: 20261209_1800
Revises:
Create Date: 2026-12-09

"""
from alembic import op
import sqlalchemy as sa

revision = "20261209_1800"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    bind = op.get_bind()
    from app.db.base import Base
    from app.db import models  # noqa: F401
    Base.metadata.create_all(bind)


def downgrade() -> None:
    bind = op.get_bind()
    from app.db.base import Base
    from app.db import models  # noqa: F401
    Base.metadata.drop_all(bind)
