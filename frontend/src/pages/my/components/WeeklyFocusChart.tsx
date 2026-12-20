// pages/my/components/WeeklyFocusChart.tsx
import { cn } from '@/lib/utils';

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일'] as const;
/** 막대 영역 높이(px) */
const CHART_HEIGHT = 64;
/** 집중이 없는 날도 바닥에 얇게 남기는 높이(px). 요일 자리가 비어 보이지 않게 */
const MIN_BAR_HEIGHT = 6;

interface WeeklyFocusChartProps {
  /** 월요일부터 일요일까지의 집중 시간 */
  hours: number[];
  /** 강조할 요일 인덱스(월=0). 오늘이다 */
  highlightIndex?: number;
}

/**
 * 요일별 집중 막대 (디자인 08).
 * 가장 많이 한 날을 꽉 차게 두고 나머지는 비율대로. 오늘만 민트, 나머지는 Empty.
 */
export default function WeeklyFocusChart({ hours, highlightIndex }: WeeklyFocusChartProps) {
  const max = Math.max(...hours, 0);

  return (
    <div className="flex items-end justify-between gap-2">
      {WEEKDAYS.map((weekday, index) => {
        const value = hours[index] ?? 0;
        const isHighlighted = index === highlightIndex;
        const height =
          max > 0 ? Math.max((value / max) * CHART_HEIGHT, MIN_BAR_HEIGHT) : MIN_BAR_HEIGHT;

        return (
          <div key={weekday} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full items-end" style={{ height: CHART_HEIGHT }}>
              <div
                className={cn(
                  'w-full rounded-xl transition-[height] duration-300',
                  isHighlighted ? 'bg-primary' : 'bg-empty',
                )}
                style={{ height }}
              />
            </div>
            <span
              className={cn(
                'text-caption',
                isHighlighted ? 'font-bold text-foreground' : 'text-muted-foreground',
              )}
            >
              {weekday}
            </span>
          </div>
        );
      })}
    </div>
  );
}
