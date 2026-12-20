// pages/focus/components/FocusStats.tsx
import { formatMinutes } from '@/utils/time';

interface FocusStatsProps {
  /** 오늘 누적 집중 시간(초) */
  focusedSeconds: number;
  /** 오늘 목표 시간(분) */
  targetMinutes: number;
}

/**
 * 오늘 집중 시간 카드 (디자인 04).
 * '오늘 집중 시간  24분 / 목표 없음' 한 줄과, 목표 대비 진행 막대.
 * 막대는 0%여도 민트 점 하나를 남겨 어디서 차오르는지 보여준다.
 */
export default function FocusStats({ focusedSeconds, targetMinutes }: FocusStatsProps) {
  const focusedMinutes = Math.floor(focusedSeconds / 60);
  const percent = targetMinutes > 0 ? Math.min((focusedMinutes / targetMinutes) * 100, 100) : 0;

  return (
    <div className="rounded-card border border-line bg-background p-5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-caption text-muted-foreground">오늘 집중 시간</span>
        <span className="text-body leading-5 font-bold">
          {formatMinutes(focusedMinutes)} /{' '}
          {targetMinutes > 0 ? formatMinutes(targetMinutes) : '목표 없음'}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="오늘 목표 진행률"
        className="mt-4 h-2 overflow-hidden rounded-full bg-gray-2"
      >
        <div
          className="h-full min-w-2 rounded-full bg-primary transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
