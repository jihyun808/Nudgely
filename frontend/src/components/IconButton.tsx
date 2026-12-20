// components/IconButton.tsx
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

interface IconButtonProps extends ComponentProps<'button'> {
  /** 스크린리더용 이름 (아이콘만 있어서 꼭 필요하다) */
  label: string;
}

/**
 * 44px 원형 아이콘 버튼: 흰 바탕 + Line 테두리 (docs/design.md 4).
 * 헤더의 뒤로·더보기·추가·설정, 채팅 입력 바의 + 에 쓴다.
 */
export default function IconButton({ label, className, children, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-background text-foreground transition-colors active:bg-gray-1 disabled:opacity-40',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
