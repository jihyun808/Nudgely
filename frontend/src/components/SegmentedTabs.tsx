// components/SegmentedTabs.tsx
import { cn } from '@/lib/utils';

interface SegmentedTabsProps<T extends string> {
  items: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * 두 개 이상의 화면을 오가는 세그먼트 탭.
 * Gray 2 알약 안에서 선택된 칸만 흰 배경 + Ink 굵은 글씨, 나머지는 Sub (docs/design.md 5.4).
 * 흰 배경(인디케이터)이 transform으로 미끄러지듯 이동한다.
 */
export default function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  className,
}: SegmentedTabsProps<T>) {
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );

  return (
    <div role="tablist" className={cn('relative flex rounded-full bg-gray-2 p-1', className)}>
      {/* 미끄러지는 흰 배경. 항목 수에 맞춰 너비를 나누고 인덱스만큼 이동한다 */}
      <span
        aria-hidden
        className="absolute top-1 bottom-1 left-1 rounded-full bg-background shadow-sm transition-transform duration-300 ease-out"
        style={{
          width: `calc((100% - 0.5rem) / ${items.length})`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />

      {items.map((item) => {
        const isActive = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.value)}
            className={cn(
              'relative z-10 flex-1 rounded-full py-2.5 text-body transition-colors duration-200',
              isActive ? 'font-bold text-foreground' : 'font-medium text-muted-foreground',
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
