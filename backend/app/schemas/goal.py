"""목표(=채팅방) · 메시지 스키마.

프론트 types/goal.ts · types/chat.ts 와 1:1 로 맞춘다(camelCase).
"""

from datetime import date

from pydantic import Field

from app.schemas.common import CamelModel, UtcDatetime

NAME_MAX = 10
TITLE_MAX = 50
PROMPT_MAX = 500
#: 장기 노트. 매 턴 실리므로 프롬프트와 같은 선에서 막는다
MEMORY_MAX = 500
PERSONAS = ("teacher", "instructor", "friend")
#: 목표 색 가짓수 (docs/design.md 1.2 브랜드컬러 8색). 색 번호는 1부터
GOAL_COLOR_COUNT = 8


class Progress(CamelModel):
    current: int
    total: int
    unit: str


class GoalOut(CamelModel):
    """채팅 목록 · 홈 목표 카드 공용 (types/goal.ts Goal)."""

    id: str
    name: str
    title: str | None = None
    image_url: str | None = None
    #: 목표 색 번호 1~8
    color: int = 1

    last_message: str
    last_message_at: UtcDatetime
    unread_count: int

    started_at: UtcDatetime | None = None
    remaining_days: int | None = None
    completed_at: UtcDatetime | None = None
    progress: Progress | None = None


class GoalDetailOut(GoalOut):
    """목표 상세 (설정 화면). Goal + 설정용 필드."""

    prompt: str | None = None
    memory: str | None = None
    persona: str | None = None
    due_date: date | None = None
    is_notification_muted: bool = False
    is_hidden: bool = False


class UpdateGoalIn(CamelModel):
    """PATCH /goals/{id}. 보낸 필드만 갱신한다.

    이미지는 파일 스토리지 슬라이스에서 multipart 로 붙인다(여기선 제외).
    """

    name: str | None = Field(default=None, min_length=1, max_length=NAME_MAX)
    title: str | None = Field(default=None, max_length=TITLE_MAX)
    prompt: str | None = Field(default=None, max_length=PROMPT_MAX)
    memory: str | None = Field(default=None, max_length=MEMORY_MAX)
    persona: str | None = None
    color: int | None = Field(default=None, ge=1, le=GOAL_COLOR_COUNT)
    due_date: date | None = None
    # 사용자가 직접 고치는 진도. AI 가 set_progress 로 잘못 세웠을 때 바로잡는 길이다.
    # null 을 보내면 '진도 없음' 으로 되돌린다.
    progress: Progress | None = None
    is_notification_muted: bool | None = None
    is_hidden: bool | None = None


# ── 메시지 ──


class MessageFile(CamelModel):
    name: str
    caption: str | None = None
    url: str | None = None


class ChatAction(CamelModel):
    """AI 가 이 답에서 실제로 바꾼 것 하나. 말풍선 아래 카드로 보인다."""

    kind: str  # todo_added | todo_checked | todo_unchecked | planner_added
    title: str  # '투두에 넣었어요'
    detail: str  # '듀오링고 1강, 단어 50개'


class MessageOut(CamelModel):
    """채팅 메시지 (types/chat.ts ChatMessage)."""

    id: str
    role: str
    content: str
    created_at: UtcDatetime
    file: MessageFile | None = None
    actions: list[ChatAction] | None = None


class MessagePage(CamelModel):
    """메시지 목록 응답 (최신 → 과거 순). 프론트가 뒤집어 그린다."""

    messages: list[MessageOut]
    next_cursor: str | None = None


# 입력창 최대 길이(types/chat.ts MESSAGE_MAX_LENGTH)
MESSAGE_CONTENT_MAX = 1000


class SendMessageIn(CamelModel):
    """POST /goals/{id}/messages 본문 (텍스트).

    파일 첨부(multipart)는 파일 스토리지 슬라이스에서 추가한다.
    """

    content: str = Field(min_length=1, max_length=MESSAGE_CONTENT_MAX)
