"""목표 색 번호: 만든 순서대로 붙고, 사용자가 바꾼다."""

from httpx import AsyncClient

from tests.helpers import auth, create_goal, token_for


async def _colors(client: AsyncClient, token: str) -> list[int]:
    goals = (await client.get("/api/goals", headers=auth(token))).json()
    # 목록은 최신순이라 뒤집어 만든 순서로 본다
    return [g["color"] for g in reversed(goals)]


async def test_colors_follow_creation_order_and_wrap(client: AsyncClient):
    token = await token_for(client)
    for i in range(9):
        await create_goal(client, token, name=f"G{i}")

    assert await _colors(client, token) == [1, 2, 3, 4, 5, 6, 7, 8, 1]


async def test_colors_are_counted_per_user(client: AsyncClient):
    first = await token_for(client, email="a@x.com")
    second = await token_for(client, email="b@x.com")
    await create_goal(client, first)
    await create_goal(client, first)
    await create_goal(client, second)

    assert await _colors(client, second) == [1]


async def test_user_can_change_color(client: AsyncClient):
    token = await token_for(client)
    goal_id = await create_goal(client, token)

    res = await client.patch(f"/api/goals/{goal_id}", headers=auth(token), json={"color": 5})
    assert res.status_code == 200
    assert res.json()["color"] == 5

    # 폼으로 보내도 숫자로 읽는다 (설정 화면은 multipart 로 보낼 때가 있다)
    res = await client.patch(f"/api/goals/{goal_id}", headers=auth(token), data={"color": "7"})
    assert res.json()["color"] == 7


async def test_color_out_of_range_is_rejected(client: AsyncClient):
    token = await token_for(client)
    goal_id = await create_goal(client, token)

    for bad in (0, 9):
        res = await client.patch(f"/api/goals/{goal_id}", headers=auth(token), json={"color": bad})
        assert res.status_code == 422
