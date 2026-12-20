"""AI 가 이번 답에서 실제로 바꾼 것. 채팅에 '투두에 넣었어요' 카드로 보여준다(디자인 03).

도구는 쓰기가 성공한 자리에서 record_action 을 부르고, 답을 만드는 쪽(reply_service)이
collect_actions 로 모아 그 답의 마지막 말풍선에 저장한다.

contextvar 로 둔 이유: 도구 함수 시그니처를 바꾸지 않아도 되고, 답 생성 밖(테스트에서 도구만
부를 때 등)에서는 모을 곳이 없어 아무 일도 하지 않는다. 한 답 안에서 도구를 병렬로 불러도
같은 리스트를 공유하므로 빠지지 않는다.
"""

from collections.abc import Iterator
from contextlib import contextmanager
from contextvars import ContextVar

#: 카드 종류. 프론트가 아이콘을 고를 때 쓴다(문구는 서버가 정해 보낸다)
TODO_ADDED = "todo_added"
TODO_CHECKED = "todo_checked"
TODO_UNCHECKED = "todo_unchecked"
PLANNER_ADDED = "planner_added"

_actions: ContextVar[list[dict] | None] = ContextVar("ai_actions", default=None)


def record_action(kind: str, title: str, detail: str) -> None:
    """한 일 하나를 남긴다. 모으는 중이 아니면 버린다."""
    actions = _actions.get()
    if actions is not None:
        actions.append({"kind": kind, "title": title, "detail": detail})


@contextmanager
def collect_actions() -> Iterator[list[dict]]:
    """이 블록 안에서 남긴 한 일을 모은다. 블록이 끝나도 리스트는 그대로 쓸 수 있다."""
    actions: list[dict] = []
    token = _actions.set(actions)
    try:
        yield actions
    finally:
        _actions.reset(token)
