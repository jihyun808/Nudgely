// pages/home/components/GoalCard.tsx
import type { Goal } from '@/types/goal';
import { formatMonthDayDot } from '@/utils/date';
import { goalColor } from '@/utils/goalColor';
import { progressPercent } from '@/utils/progress';

interface GoalCardProps {
  goal: Goal;
  /** 누르면 그 목표의 채팅방으로 */
  onClick: () => void;
}

/** 카드 아래 한 줄: 언제부터 진행 중인지 · 진행률. 둘 다 없으면 막 시작한 목표다 */
function summaryOf({ startedAt, progress }: Goal) {
  const parts: string[] = [];
  if (startedAt) parts.push(`${formatMonthDayDot(startedAt)}부터 진행 중`);
  // 모아보기 진도 탭과 같은 함수를 쓴다(두 화면 숫자가 갈라지지 않게)
  if (progress) parts.push(`진행률 ${progressPercent(progress)}%`);
  return parts.length > 0 ? parts.join(' · ') : '이제 막 시작했어요';
}

/**
 * 진행 중인 목표 카드 (디자인 01).
 * [사진 칸] ● 목표 이름 + D-day 배지, 아래에 진행 요약 한 줄.
 * 점 색은 목표 색이고, 사진이 없으면 채팅방 이름 앞 두 글자를 넣는다.
 */
export default function GoalCard({ goal, onClick }: GoalCardProps) {
  const { name, title, imageUrl, color, remainingDays } = goal;

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-4 rounded-card border border-line bg-background p-5 text-left transition-colors active:bg-gray-1"
    >
      <span
        aria-hidden
        className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-2 text-caption font-bold text-muted-foreground"
      >
        {imageUrl ? (
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          name.slice(0, 2)
        )}
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span
            aria-hidden
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: goalColor(color) }}
          />
          <span className="truncate text-body leading-5 font-bold">{title ?? name}</span>
        </span>
        <span className="mt-1.5 block truncate text-caption text-muted-foreground">
          {summaryOf(goal)}
        </span>
      </span>

      {remainingDays !== undefined && (
        <span className="shrink-0 self-start rounded-full bg-gray-2 px-3 py-1 text-tag font-bold">
          D-{remainingDays}
        </span>
      )}
    </button>
  );
}
