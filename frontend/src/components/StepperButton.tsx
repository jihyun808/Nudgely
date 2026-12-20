// components/StepperButton.tsx
import { cn } from '@/lib/utils';

interface StepperButtonProps {
  direction: 'prev' | 'next';
  onClick: () => void;
  disabled?: boolean;
  /** 스크린리더용 설명 (예: '이전 달') */
  label: string;
  className?: string;
}

/** 달·주·날짜를 앞뒤로 넘기는 화살표 버튼 (캘린더·플래너·주간 집중 공용) */
export default function StepperButton({
  direction,
  onClick,
  disabled,
  label,
  className,
}: StepperButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        // 바탕 없는 화살표만 (디자인 06·07). 더 갈 수 없으면 옅게
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-foreground transition-colors active:bg-gray-2 disabled:text-empty',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d={direction === 'prev' ? 'm15 18-6-6 6-6' : 'm9 6 6 6-6 6'} />
      </svg>
    </button>
  );
}
