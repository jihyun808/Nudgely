// components/SectionTitle.tsx
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionTitleProps {
  title: string;
  /** 오른쪽 보조 문구나 작은 버튼 ('오늘 기준', '2개', '눌러서 바꾸기') */
  aside?: ReactNode;
  className?: string;
}

/** 섹션 제목 줄: 왼쪽 17 Bold, 오른쪽 Caption Sub (docs/design.md 5.1) */
export default function SectionTitle({ title, aside, className }: SectionTitleProps) {
  return (
    <div className={cn('mb-3 flex items-center justify-between gap-2', className)}>
      <h2 className="text-button font-bold">{title}</h2>
      {aside && <div className="shrink-0 text-caption text-muted-foreground">{aside}</div>}
    </div>
  );
}
