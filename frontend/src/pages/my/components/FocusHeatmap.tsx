// pages/my/components/FocusHeatmap.tsx
import { useEffect, useMemo, useRef } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { cn } from '@/lib/utils';
import { formatDateKey } from '@/utils/date';

/**
 * 집중량 5단계 색 (디자인 08: 연한 민트 → Primary).
 * 기록이 없는 날은 이 5단계에 들어가지 않고 Gray 3 빈 칸으로 둔다.
 */
const LEVEL_COLORS = [
  'bg-tint-30',
  'bg-primary/35',
  'bg-primary/55',
  'bg-primary/80',
  'bg-primary',
] as const;

const DAY = 24 * 60 * 60 * 1000;

const HOUR = 60 * 60;

/** 색 단계를 가르는 집중 시간(초). ~1시간 / ~4시간 / ~7시간 / ~10시간 / 10시간+ */
const LEVEL_THRESHOLDS = [1 * HOUR, 4 * HOUR, 7 * HOUR, 10 * HOUR] as const;

/** 하루 집중 시간(초) → 0(기록 없음) 또는 1~5단계 */
function toLevel(seconds: number) {
  if (seconds <= 0) return 0;
  return LEVEL_THRESHOLDS.filter((threshold) => seconds > threshold).length + 1;
}

/** 월요일을 0으로 두는 요일 인덱스 */
const toMondayFirst = (date: Date) => (date.getDay() + 6) % 7;

interface FocusHeatmapProps {
  /** 가입일 (ISO 문자열). 히트맵은 이 날부터 오늘까지를 그린다 */
  joinedAt: string;
  /** 날짜별 집중 시간(초). 기록이 없는 날은 키 자체가 없다 */
  secondsByDate: Record<string, number>;
}

/**
 * 집중 잔디 (디자인 08).
 * 가입일부터 오늘까지를 세로 7칸(월~일) × 가로 주 단위로 그린다.
 * 왼쪽이 오래된 날, 오른쪽 끝이 오늘이며, 쓸수록 오른쪽으로 늘어난다.
 */
export default function FocusHeatmap({ joinedAt, secondsByDate }: FocusHeatmapProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  /** 주 단위 열. 각 열은 월~일 7칸이고, 기간 밖은 null이다 */
  const weeks = useMemo(() => {
    const start = new Date(joinedAt);
    start.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 가입일이 속한 주의 월요일부터 시작해 요일 줄을 맞춘다
    const firstMonday = new Date(start.getTime() - toMondayFirst(start) * DAY);
    const columnCount = Math.floor((today.getTime() - firstMonday.getTime()) / (7 * DAY)) + 1;

    return Array.from({ length: columnCount }, (_, columnIndex) => {
      const columnStart = new Date(firstMonday.getTime() + columnIndex * 7 * DAY);
      const days = Array.from({ length: 7 }, (_, dayIndex) => {
        const date = new Date(columnStart.getTime() + dayIndex * DAY);
        if (date < start || date > today) return null;
        return toLevel(secondsByDate[formatDateKey(date)] ?? 0);
      });
      return { columnStart, days };
    });
  }, [joinedAt, secondsByDate]);

  // 기록이 길어지면 가로로 넘치므로, 처음에는 가장 최근(오른쪽 끝)이 보이게 둔다
  useEffect(() => {
    const scroller = scrollRef.current;
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  }, [weeks.length]);

  return (
    <section>
      <SectionTitle title="집중 잔디" aside="가입일부터" />
      <div className="rounded-card border border-line bg-background p-5">
        <div
          ref={scrollRef}
          aria-label="가입일부터 오늘까지의 집중 기록"
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max gap-1">
            {weeks.map(({ columnStart, days }) => (
              <div key={columnStart.toISOString()} className="flex flex-col gap-1">
                {days.map((level, dayIndex) => (
                  <span
                    key={dayIndex}
                    className={cn(
                      'h-4 w-4 rounded-[4px]',
                      // 기간 밖(null)과 기록 없는 날(0)은 빈 칸
                      level === null || level === 0 ? 'bg-gray-3' : LEVEL_COLORS[level - 1],
                    )}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
