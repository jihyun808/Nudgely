// pages/chat/components/QuickReplyChips.tsx
import { cn } from '@/lib/utils';

interface QuickReplyChipsProps {
  /** AI가 물은 보기들 */
  replies: string[];
  /** 답한 뒤 고른 보기. 직접 써서 답했으면 null, 아직이면 undefined */
  picked?: string | null;
  onPick: (reply: string) => void;
  disabled?: boolean;
}

/**
 * AI 말풍선 바로 아래에 붙는 선택지 칩 (디자인 03, 5.5).
 *
 * "오늘 할 일에 추가할까?" 처럼 AI가 보기를 물었을 때, 모바일에서 'y'를 타이핑하는
 * 대신 눌러서 답한다. 누르면 그 글자를 그대로 보내므로 직접 입력한 것과 같다.
 * 답한 뒤에는 고른 칩만 민트 + ✓ 로 남고 나머지는 흐려진다(다시 누를 수 없다).
 */
export default function QuickReplyChips({
  replies,
  picked,
  onPick,
  disabled,
}: QuickReplyChipsProps) {
  const isAnswered = picked !== undefined;

  return (
    // pl-10: 말풍선과 같은 줄에 서도록 아바타(32) + 간격(8)만큼 띄운다
    <div className="flex flex-wrap gap-2 pl-10">
      {replies.map((reply) => {
        const isPicked = reply === picked;
        return (
          <button
            key={reply}
            type="button"
            disabled={disabled || isAnswered}
            onClick={() => onPick(reply)}
            className={cn(
              'flex h-10 items-center gap-1.5 rounded-full px-5 text-body transition-colors',
              isPicked
                ? 'bg-primary font-bold text-primary-foreground'
                : isAnswered
                  ? 'bg-gray-1 font-medium text-off'
                  : 'bg-gray-2 font-medium text-foreground active:bg-primary disabled:opacity-50',
            )}
          >
            {isPicked && (
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            )}
            {reply}
          </button>
        );
      })}
    </div>
  );
}
