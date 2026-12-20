// types/chat.ts
// 채팅 '내용'에 대한 타입. 채팅방 자체는 목표(`types/goal.ts`의 Goal)와 같은 것이다.

/** 메시지 작성자. user는 나, assistant는 AI */
export type ChatMessageRole = 'user' | 'assistant';

/** 메시지에 첨부된 파일 */
export interface ChatMessageFile {
  name: string;
  /** 파일 아래에 붙는 보조 문구 (예: '분석 완료') */
  caption?: string;
  /** 다운로드 URL. 업로드 중에는 없다 */
  url?: string;
}

/**
 * AI 가 이 답에서 실제로 바꾼 것 하나 (투두 추가 등). 말풍선 아래 카드로 그린다.
 * 문구는 서버가 정해 보낸다 (api.md §3.4 done.messages[].actions)
 */
export interface ChatAction {
  kind: 'todo_added' | 'todo_checked' | 'todo_unchecked' | 'planner_added';
  /** 예: '투두에 넣었어요' */
  title: string;
  /** 예: '듀오링고 1강, 단어 50개' */
  detail: string;
}

/** 채팅방 상세의 메시지 한 개 */
export interface ChatMessage {
  id: string;
  role: ChatMessageRole;
  content: string;
  /** 작성 시각 (ISO 8601 문자열) */
  createdAt: string;
  file?: ChatMessageFile;
  /**
   * 전송 상태. 서버가 확정한 메시지는 undefined.
   * sending: 낙관적으로 먼저 그려둔 상태, failed: 전송 실패(재시도 가능)
   */
  status?: 'sending' | 'failed';
  /** 이 답에서 AI 가 실제로 바꾼 것. 마지막 말풍선에만 붙는다 */
  actions?: ChatAction[];
  /**
   * AI 가 물은 보기 (화면 전용). 서버는 응답 끝에 한 번만 주고 저장하지 않아서,
   * 그 답의 마지막 말풍선에 붙여 두고 바로 아래에 칩으로 그린다.
   */
  quickReplies?: string[];
  /** 보기에 답한 뒤 고른 것. 직접 써서 답했으면 null, 아직 답하지 않았으면 undefined */
  pickedReply?: string | null;
}

/** 메시지 입력 최대 길이 */
export const MESSAGE_MAX_LENGTH = 1000;
