// components/DetailHeader.tsx
import { useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import IconButton from '@/components/IconButton';
import { cn } from '@/lib/utils';

interface DetailHeaderProps {
  title: string;
  /** 제목 아래 작은 보조 문구. 목표 색 점을 붙일 수 있게 노드도 받는다 */
  subtitle?: ReactNode;
  /** 뒤로 버튼과 제목 사이 (채팅방 아바타) */
  leading?: ReactNode;
  /** 오른쪽에 붙는 액션 버튼 */
  action?: ReactNode;
  /** 뒤로가기 동작. 기본은 이전 화면으로 */
  onBack?: () => void;
  className?: string;
}

/**
 * 탭바 없이 전체 화면을 쓰는 하위 화면(채팅방·모아보기·설정 등)의 공통 상단 헤더.
 * 뒤로가기 + 제목(+부제) + 액션으로 구성된다 (docs/design.md 5.1).
 */
export default function DetailHeader({
  title,
  subtitle,
  leading,
  action,
  onBack,
  className,
}: DetailHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className={cn('flex shrink-0 items-center gap-3 bg-background py-3', className)}>
      <IconButton label="뒤로 가기" onClick={onBack ?? (() => navigate(-1))}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </IconButton>

      {leading}

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-button font-bold">{title}</h1>
        {subtitle && (
          <div className="mt-0.5 truncate text-caption text-muted-foreground">{subtitle}</div>
        )}
      </div>

      {action}
    </header>
  );
}
