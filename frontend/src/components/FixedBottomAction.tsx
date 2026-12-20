// components/FixedBottomAction.tsx
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FixedBottomActionProps {
  /** 보통 메인 Button 하나, 또는 보조 + 메인 두 개 */
  children: ReactNode;
  /** 탭바가 없는 상세 화면(목표 설정 등)이면 화면 맨 아래에 붙인다 */
  hasTabBar?: boolean;
}

/**
 * 탭바 바로 위에 고정되는 메인 버튼 자리 (docs/design.md 5.3).
 * 고정 요소는 흐름에서 빠지므로, 같은 높이의 빈 칸을 남겨 마지막 내용이 가려지지 않게 한다.
 *
 * bottom: 탭바 높이(약 4rem) + 안전 영역 + 띄움 0.75rem. 탭바(BottomNav) 높이를 바꾸면 같이 고친다.
 * 탭바가 없으면 안전 영역 + 띄움만 둔다.
 */
export default function FixedBottomAction({ children, hasTabBar = true }: FixedBottomActionProps) {
  return (
    <>
      <div aria-hidden className="h-20" />
      <div
        className={cn(
          'fixed inset-x-0 z-10',
          hasTabBar
            ? 'bottom-[calc(env(safe-area-inset-bottom)+4.75rem)]'
            : 'bottom-[calc(env(safe-area-inset-bottom)+0.75rem)]',
        )}
      >
        <div className="mx-auto flex max-w-md gap-3 px-5">{children}</div>
      </div>
    </>
  );
}
