"""tarjetas de la pantalla aprende

Revision ID: 5b8d2f7c9e13
Revises: 3a7c5e9b1d24
Create Date: 2026-12-08 22:40:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = '5b8d2f7c9e13'
down_revision: Union[str, Sequence[str], None] = '3a7c5e9b1d24'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column(
        'lessons',
        sa.Column(
            'learn_cards',
            postgresql.JSONB(astext_type=sa.Text()),
            server_default='[]',
            nullable=False,
        ),
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('lessons', 'learn_cards')
