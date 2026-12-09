"""ejemplos resueltos por unidad

Revision ID: 7c4e1a9d2b56
Revises: 5b8d2f7c9e13
Create Date: 2026-12-09 02:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = '7c4e1a9d2b56'
down_revision: Union[str, Sequence[str], None] = '5b8d2f7c9e13'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column(
        'units',
        sa.Column(
            'walkthroughs',
            postgresql.JSONB(astext_type=sa.Text()),
            server_default='[]',
            nullable=False,
        ),
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('units', 'walkthroughs')
