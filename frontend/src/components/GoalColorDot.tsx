// components/GoalColorDot.tsx
import { cn } from '@/lib/utils';
import { goalColor } from '@/utils/goalColor';

interface GoalColorDotProps {
  /** 목표 색 번호 1~8 */
  color: number;
  /** 크기. 기본은 목표 카드·투두 카드 제목 앞의 12px */
  className?: string;
}

/** 어느 목표인지 알려주는 목표 색 점 (docs/design.md 1.2) */
export default function GoalColorDot({ color, className }: GoalColorDotProps) {
  return (
    <span
      aria-hidden
      className={cn('h-3 w-3 shrink-0 rounded-full', className)}
      style={{ backgroundColor: goalColor(color) }}
    />
  );
}
