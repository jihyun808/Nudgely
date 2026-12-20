// components/PageHeader.tsx
import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  /** 제목 아래 한 줄 (홈의 날짜) */
  subtitle?: string;
  /** 오른쪽에 붙는 액션 버튼 (없으면 제목만) */
  action?: ReactNode;
}

/** 하단 탭 화면들(홈·채팅·기록 등)의 공통 상단 헤더 */
export default function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    // min-h-11: 오른쪽 아이콘 버튼(44)이 있든 없든 제목 높이를 같게 둔다
    <header className="flex min-h-11 items-center justify-between gap-2">
      <div className="min-w-0">
        <h1 className="truncate text-title font-bold">{title}</h1>
        {subtitle && <p className="mt-0.5 text-body text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}
