"""Add last_visit column to patient table

Revision ID: 14d04ff81325
Revises: 44c1ac1cf2c7
Create Date: 2026-05-14 22:30:56.145620

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '14d04ff81325'
down_revision: Union[str, Sequence[str], None] = '44c1ac1cf2c7'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('patients', sa.Column('last_visit', sa.Date(), nullable=True))


def downgrade() -> None:
    op.drop_column('patient', 'last_visit')