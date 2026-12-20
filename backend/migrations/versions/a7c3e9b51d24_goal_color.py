"""goal color

Revision ID: a7c3e9b51d24
Revises: d2f5a9c3e811
Create Date: 2026-12-21 12:00:00.000000
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision: str = "a7c3e9b51d24"
down_revision: str | None = "d2f5a9c3e811"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

#: app.schemas.goal.GOAL_COLOR_COUNT 와 같다 (마이그레이션은 앱 코드를 import 하지 않는다)
GOAL_COLOR_COUNT = 8


def upgrade() -> None:
    with op.batch_alter_table("goals", schema=None) as batch_op:
        batch_op.add_column(
            sa.Column("color", sa.Integer(), nullable=False, server_default="1")
        )

    # 이미 있는 목표는 사용자별로 만든 순서대로 1, 2, … 8 을 붙인다 (새 목표와 같은 규칙)
    bind = op.get_bind()
    rows = bind.execute(
        sa.text("SELECT id, user_id FROM goals ORDER BY user_id, created_at, id")
    ).all()
    order_by_user: dict[str, int] = {}
    for goal_id, user_id in rows:
        order = order_by_user.get(user_id, 0)
        order_by_user[user_id] = order + 1
        bind.execute(
            sa.text("UPDATE goals SET color = :color WHERE id = :id"),
            {"color": order % GOAL_COLOR_COUNT + 1, "id": goal_id},
        )


def downgrade() -> None:
    with op.batch_alter_table("goals", schema=None) as batch_op:
        batch_op.drop_column("color")
