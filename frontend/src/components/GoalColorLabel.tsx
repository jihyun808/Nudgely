// components/GoalColorLabel.tsx
import { goalColor } from '@/utils/goalColor';

interface GoalColorLabelProps {
  /** 목표 색 번호 1~8 */
  color: number;
  children: string;
}

/** '● 목표 이름' 한 줄. 상세 헤더 부제처럼 어느 목표 이야기인지 색으로 보여준다 */
export default function GoalColorLabel({ color, children }: GoalColorLabelProps) {
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <span
        aria-hidden
        className="h-2.5 w-2.5 shrink-0 rounded-full"
        style={{ backgroundColor: goalColor(color) }}
      />
      <span className="truncate">{children}</span>
    </span>
  );
}
