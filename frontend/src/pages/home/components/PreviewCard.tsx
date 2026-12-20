// pages/home/components/PreviewCard.tsx
import peanut from '@/assets/peanut.png';
import { cn } from '@/lib/utils';
import { PREVIEW_CARD_HEIGHT } from '@/pages/home/components/homeCardHeight';
import type { HomePreview, PreviewKind } from '@/types/home';

/** 공지·광고 아이콘. 메시지는 땅콩 캐릭터를 쓴다 */
const KIND_ICON: Record<Exclude<PreviewKind, 'message'>, string> = {
  notice: '📢',
  ad: '🎁',
};

interface PreviewCardProps {
  preview: HomePreview;
  /** 카드를 눌렀을 때. 읽음 처리와 화면 이동은 홈에서 담당한다 */
  onOpen: (preview: HomePreview) => void;
}

/**
 * 홈 상단 미리보기 카드 (디자인 01 선톡 카드).
 * 회색 카드에 흰 원(캐릭터) + 보낸 곳 + 본문. 메시지는 두 줄까지만 보여주고 넘치면 자른다.
 */
export default function PreviewCard({ preview, onOpen }: PreviewCardProps) {
  const { kind, title, subtitle, content } = preview;
  const isMessage = kind === 'message';

  return (
    <button
      type="button"
      onClick={() => onOpen(preview)}
      className={cn(
        'flex w-full items-center gap-4 rounded-card bg-gray-2 px-5 text-left transition-colors active:bg-gray-3',
        PREVIEW_CARD_HEIGHT,
      )}
    >
      <span
        aria-hidden
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-background text-xl"
      >
        {isMessage ? <img src={peanut} alt="" className="h-10 w-10" /> : KIND_ICON[kind]}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-caption text-muted-foreground">
          {title}
          {subtitle && ` · ${subtitle}`}
        </span>
        <span className={cn('mt-1 block text-body font-medium', isMessage && 'line-clamp-2')}>
          {content}
        </span>
      </span>
    </button>
  );
}
