// pages/archive/components/FileCard.tsx
import type { Attachment } from '@/types/archive';
import { formatFileSize } from '@/utils/time';

/** 확장자별 아이콘 색 */
const EXTENSION_COLORS: Record<string, string> = {
  pdf: 'bg-goal-4-soft text-goal-5',
  zip: 'bg-goal-2-soft text-goal-7',
  ppt: 'bg-goal-3-soft text-goal-5',
  pptx: 'bg-goal-3-soft text-goal-5',
  xlsx: 'bg-goal-6-soft text-goal-7',
};

const getExtension = (name: string) => name.split('.').pop()?.toLowerCase() ?? '';

interface FileCardProps {
  file: Attachment;
}

/**
 * 파일 한 개 카드. 아이콘 + 파일명 + 크기.
 *
 * 누르면 새 탭에서 연다. pdf처럼 브라우저가 그릴 수 있는 형식은 미리보기로 뜨고,
 * zip·xlsx처럼 그럴 수 없는 형식은 브라우저가 알아서 내려받는다.
 * url이 아직 없으면(서버 연동 전) 누를 수 없는 카드로 둔다.
 */
export default function FileCard({ file }: FileCardProps) {
  const Card = file.url ? 'a' : 'div';

  return (
    <Card
      {...(file.url && {
        href: file.url,
        download: file.name,
        target: '_blank',
        rel: 'noreferrer',
      })}
      className="block h-full rounded-xl border border-line bg-background p-3 transition-colors active:bg-gray-1"
    >
      <span
        aria-hidden
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
          EXTENSION_COLORS[getExtension(file.name)] ?? 'bg-primary/10 text-foreground'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M14 3v5h5" />
          <path d="M19 8v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7Z" />
        </svg>
      </span>
      <p className="mt-2.5 line-clamp-2 text-body font-bold break-all">{file.name}</p>
      <p className="mt-1 text-caption text-muted-foreground">{formatFileSize(file.sizeBytes)}</p>
    </Card>
  );
}
