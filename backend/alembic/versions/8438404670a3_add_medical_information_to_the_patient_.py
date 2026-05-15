"""Add medical information to the patient table

Revision ID: 8438404670a3
Revises: fce359cee896
Create Date: 2026-05-15 04:34:04.075808

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '8438404670a3'
down_revision: Union[str, Sequence[str], None] = '14d04ff81325'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    sa.Enum('active', 'inactive', name='patient_status').create(op.get_bind())
    op.add_column('patients', sa.Column('conditions', sa.Text(), nullable=True))
    op.add_column('patients', sa.Column('allergies', sa.Text(), nullable=True))
    op.add_column('patients', sa.Column('blood_type', sa.Text(), nullable=True))
    op.add_column('patients', sa.Column('status', sa.Enum('active', 'inactive', name='patient_status'), nullable=True))


def downgrade() -> None:
    op.drop_column('patients', 'status')
    sa.Enum(name='patient_status').drop(op.get_bind())
    op.drop_column('patients', 'blood_type')
    op.drop_column('patients', 'allergies')
    op.drop_column('patients', 'conditions')