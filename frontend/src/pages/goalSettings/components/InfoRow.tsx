// pages/goalSettings/components/InfoRow.tsx
import type { ReactNode } from 'react';

interface InfoRowProps {
  label: string;
  /** 오른쪽 값·입력·스위치 */
  children: ReactNode;
  /** 줄 전체를 누르면 무언가 열리는 줄(목표 색)은 오른쪽에 > 를 붙인다 */
  hasChevron?: boolean;
}

/** 오른쪽 '>' */
export function Chevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 text-muted-foreground"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/**
 * 설정 목록 카드의 한 줄 (디자인 09, 5.8).
 * 왼쪽 라벨(Body Sub), 오른쪽 값(Body Bold Ink). 줄 사이는 Gray 3 구분선(카드 쪽에서 긋는다).
 * relative: 값 위에 투명한 select·date 입력을 덮어 줄을 누르면 바로 고를 수 있게 한다.
 */
export default function InfoRow({ label, children, hasChevron }: InfoRowProps) {
  return (
    <div className="relative flex min-h-14 items-center gap-3 px-5 py-3">
      <span className="shrink-0 text-body text-muted-foreground">{label}</span>
      <div className="flex min-w-0 flex-1 items-center justify-end gap-1 text-body leading-5 font-bold">
        {children}
      </div>
      {hasChevron && <Chevron />}
    </div>
  );
}
