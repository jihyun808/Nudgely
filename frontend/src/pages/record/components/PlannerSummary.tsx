// pages/record/components/PlannerSummary.tsx
import { cn } from '@/lib/utils';

interface PlannerSummaryProps {
  plannedBlocks: number;
  doneBlocks: number;
  missedBlocks: number;
  achievementRate: number;
}

/**
 * 플래너 맨 위 요약 (디자인 07). 10분이 한 블록이다.
 * '달성 7 / 계획 12 블록' + 큰 퍼센트, 계획 블록 수만큼 나눈 진행 바(달성한 만큼 민트),
 * 아래에 '오늘의 달성률' 과 '미달성 n'.
 */
export default function PlannerSummary({
  plannedBlocks,
  doneBlocks,
  missedBlocks,
  achievementRate,
}: PlannerSummaryProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-button font-bold">
          달성 {doneBlocks} / 계획 {plannedBlocks} 블록
        </p>
        <p className="text-number font-bold">{achievementRate}%</p>
      </div>

      <div
        role="progressbar"
        aria-valuenow={achievementRate}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="오늘의 달성률"
        className="mt-3 flex h-2 gap-1"
      >
        {/* 계획이 없는 날은 빈 막대 하나 */}
        {Array.from({ length: Math.max(plannedBlocks, 1) }, (_, i) => (
          <span
            key={i}
            className={cn('flex-1 rounded-full', i < doneBlocks ? 'bg-primary' : 'bg-line')}
          />
        ))}
      </div>

      <div className="mt-3 flex items-baseline justify-between text-caption text-muted-foreground">
        <span>오늘의 달성률 {achievementRate}%</span>
        <span>
          미달성 <span className="text-button font-bold text-foreground">{missedBlocks}</span>
        </span>
      </div>
    </div>
  );
}
