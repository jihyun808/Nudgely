"""AI 가 이 답에서 실제로 바꾼 것(투두 추가·체크, 플래너)이 말풍선 아래 카드로 남는다."""

import json
from collections.abc import AsyncIterator

from httpx import AsyncClient
from sqlalchemy.ext.asyncio import async_sessionmaker

from app.ai.actions import collect_actions
from app.ai.streaming import get_reply_streamer
from app.ai.tools import dispatch_tool_call
from app.main import app
from app.models.goal import Goal
from tests.helpers import auth, create_goal, token_for


class _ToolStreamer:
    """도구를 먼저 부른 뒤 텍스트를 흘리는 가짜 스트리머."""

    def __init__(self, calls: list[tuple[str, dict]], text: str) -> None:
        self._calls = calls
        self._text = text

    async def stream(self, *, dispatch=None, **_) -> AsyncIterator[str]:
        for name, args in self._calls:
            await dispatch(name, args)
        yield self._text


def _done_payload(sse: str) -> dict:
    """SSE 본문에서 done 이벤트의 data 를 꺼낸다."""
    block = sse.split("event: done", 1)[1]
    line = next(x for x in block.splitlines() if x.startswith("data:"))
    return json.loads(line.removeprefix("data:").strip())


async def _send(client: AsyncClient, token: str, goal_id: str, streamer) -> dict:
    app.dependency_overrides[get_reply_streamer] = lambda: streamer
    try:
        res = await client.post(
            f"/api/goals/{goal_id}/messages", headers=auth(token), json={"content": "해줘"}
        )
    finally:
        app.dependency_overrides.pop(get_reply_streamer, None)
    return _done_payload(res.text)


async def test_added_todos_become_a_card_on_the_last_bubble(client: AsyncClient):
    token = await token_for(client)
    goal_id = await create_goal(client, token)
    calls = [
        (
            "create_todos",
            {
                "date": "2026-08-03",
                "items": [{"content": "듀오링고 1강"}, {"content": "단어 50개"}],
            },
        )
    ]

    done = await _send(client, token, goal_id, _ToolStreamer(calls, "좋아!\n\n넣어둘게"))

    *_, last = done["messages"]
    assert last["actions"] == [
        {"kind": "todo_added", "title": "투두에 넣었어요", "detail": "듀오링고 1강, 단어 50개"}
    ]
    assert all("actions" not in m for m in done["messages"][:-1])

    # 다시 들어와도 보인다 (목록 API 도 같은 카드를 준다)
    page = (await client.get(f"/api/goals/{goal_id}/messages", headers=auth(token))).json()
    stored = next(m for m in page["messages"] if m["id"] == last["messageId"])
    assert stored["actions"][0]["title"] == "투두에 넣었어요"


async def test_planner_card_shows_time_range(client: AsyncClient):
    token = await token_for(client)
    goal_id = await create_goal(client, token)
    calls = [
        (
            "create_planner",
            {
                "date": "2026-08-03",
                "blocks": [{"title": "듀오링고", "startMinutes": 1200, "durationMinutes": 30}],
            },
        )
    ]

    done = await _send(client, token, goal_id, _ToolStreamer(calls, "계획 세웠어"))

    assert done["messages"][-1]["actions"] == [
        {"kind": "planner_added", "title": "플래너에 넣었어요", "detail": "20:00~20:30 듀오링고"}
    ]


async def test_plain_reply_has_no_card(client: AsyncClient):
    token = await token_for(client)
    goal_id = await create_goal(client, token)

    done = await _send(client, token, goal_id, _ToolStreamer([], "응 좋아"))

    assert "actions" not in done["messages"][-1]
    page = (await client.get(f"/api/goals/{goal_id}/messages", headers=auth(token))).json()
    assert all(m.get("actions") is None for m in page["messages"])


async def test_failed_tool_leaves_no_card(client: AsyncClient, session_factory: async_sessionmaker):
    """없는 항목을 체크하려다 실패하면 카드를 남기지 않는다 (한 척만 하면 안 된다)."""
    token = await token_for(client)
    goal_id = await create_goal(client, token)

    async with session_factory() as db:
        goal = await db.get(Goal, goal_id)
        with collect_actions() as actions:
            await dispatch_tool_call(db, goal, "check_todo_item", {"itemId": "ti_none"})

    assert actions == []


async def test_tools_outside_a_reply_record_nothing(
    client: AsyncClient, session_factory: async_sessionmaker
):
    """답을 만드는 중이 아니면(모을 곳이 없으면) 그냥 넘어간다."""
    token = await token_for(client)
    goal_id = await create_goal(client, token)

    async with session_factory() as db:
        goal = await db.get(Goal, goal_id)
        out = await dispatch_tool_call(
            db, goal, "create_todos", {"date": "2026-08-03", "items": [{"content": "3강"}]}
        )

    assert "추가했다" in out
