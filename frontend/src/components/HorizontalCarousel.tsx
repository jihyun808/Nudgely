// components/HorizontalCarousel.tsx
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface HorizontalCarouselProps<T> {
  items: T[];
  getKey: (item: T) => string;
  /** index: 몇 번째 카드인지. 카드 안에 위치 표시를 그릴 때 쓴다 */
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
}

/**
 * 카드를 좌우로 넘겨보는 캐러셀 (기록 탭의 투두 카드).
 *
 * 카드 너비를 88%로 두어 다음 카드가 살짝 보이게 해서 넘길 수 있다는 걸 알린다(디자인 06).
 * 몇 번째 카드인지는 카드가 직접 그린다(시안은 카드 머리 오른쪽에 점을 둔다).
 */
export default function HorizontalCarousel<T>({
  items,
  getKey,
  renderItem,
  className,
}: HorizontalCarouselProps<T>) {
  const hasMultiple = items.length > 1;

  return (
    <div
      // -mx-5 px-5: 화면 좌우 여백을 넘어 스크롤되게 하면서 첫 카드는 여백에 맞춘다
      className={cn(
        '-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className,
      )}
    >
      {items.map((item, index) => (
        <div
          key={getKey(item)}
          className={cn('shrink-0 snap-start', hasMultiple ? 'w-[88%]' : 'w-full')}
        >
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
}
