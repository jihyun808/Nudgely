// pages/record/components/CalendarDay.tsx
import { cn } from '@/lib/utils';
import TodoFlower from '@/pages/record/components/TodoFlower';

interface CalendarDayProps {
  date: Date;
  /** 그날 완료한 항목들의 목표 색 번호 (꽃잎이 된다) */
  doneColors: number[];
  isSelected: boolean;
  isToday: boolean;
  /** 오늘보다 뒤인 날. 아직 오지 않아 숫자를 흐리게 둔다 */
  isFuture: boolean;
  /** 방금 눌러 흔들리는 중인지 */
  isWiggling: boolean;
  onSelect: () => void;
  onWiggleEnd: () => void;
}

/**
 * 캘린더의 날짜 한 칸 (디자인 06): 위에 꽃, 아래에 날짜 숫자.
 * 고른 날(처음엔 오늘)은 숫자를 Ink 원으로 감싸고, 아직 오지 않은 날은 Off 색이다.
 */
export default function CalendarDay({
  date,
  doneColors,
  isSelected,
  isToday,
  isFuture,
  isWiggling,
  onSelect,
  onWiggleEnd,
}: CalendarDayProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onAnimationEnd={onWiggleEnd}
      aria-pressed={isSelected}
      aria-label={`${date.getMonth() + 1}월 ${date.getDate()}일${isToday ? ' (오늘)' : ''}`}
      className="flex flex-col items-center gap-1"
    >
      <span className={cn(isWiggling && 'flower-wiggle')}>
        <TodoFlower colors={doneColors} />
      </span>

      <span
        className={cn(
          'flex h-7 w-7 items-center justify-center rounded-full text-body transition-colors',
          isSelected
            ? 'bg-ink font-bold text-background'
            : isFuture
              ? 'text-off'
              : 'text-foreground',
          isToday && 'font-bold',
        )}
      >
        {date.getDate()}
      </span>
    </button>
  );
}
