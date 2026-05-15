"""create patient table

Revision ID: 50033361ac28
Revises: 
Create Date: 2026-05-14 20:08:13.026385

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '50033361ac28'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        'patients',
        sa.Column('id', sa.Integer, primary_key=True),
        sa.Column('first_name', sa.String),
        sa.Column('last_name', sa.String),
        sa.Column('dob', sa.Date),
        sa.Column('email', sa.String, unique=True),
        sa.Column('phone_type', sa.String),
        sa.Column('phone_number', sa.String),
        sa.Column('street_address', sa.String),
        sa.Column('city', sa.String),
        sa.Column('state', sa.String),
        sa.Column('zip_code', sa.String),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
    )

def downgrade() -> None:
    op.drop_table('patients')
