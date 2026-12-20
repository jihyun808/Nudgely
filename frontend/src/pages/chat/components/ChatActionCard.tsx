// pages/chat/components/ChatActionCard.tsx
import GoalColorLabel from '@/components/GoalColorLabel';
import type { ChatAction } from '@/types/chat';

interface ChatActionCardProps {
  action: ChatAction;
  /** 이 채팅방 목표의 색 번호. 내용 앞 점 색이 된다 */
  goalColor: number;
}

/**
 * AI 가 이 답에서 실제로 바꾼 것을 알리는 카드 (디자인 03 '투두에 넣었어요').
 * Gray 1 카드 + 왼쪽 Ink 체크 원 + 굵은 제목, 아래에 '● 내용' 한 줄.
 * 말로만 "넣었어" 한 게 아니라 정말 저장됐다는 표시라서, 서버가 쓰기에 성공했을 때만 온다.
 */
export default function ChatActionCard({ action, goalColor }: ChatActionCardProps) {
  return (
    // pl-10 자리: 말풍선과 같은 줄에 서도록 쓰는 쪽(목록)에서 띄운다
    <div className="flex max-w-[78%] items-center gap-3 rounded-card bg-gray-1 px-4 py-3">
      <span
        aria-hidden
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-background"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-body leading-5 font-bold">{action.title}</p>
        {action.detail && (
          <div className="mt-1 text-caption text-muted-foreground">
            <GoalColorLabel color={goalColor}>{action.detail}</GoalColorLabel>
          </div>
        )}
      </div>
    </div>
  );
}
