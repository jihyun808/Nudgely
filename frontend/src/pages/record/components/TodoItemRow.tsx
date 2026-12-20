// pages/record/components/TodoItemRow.tsx
import { cn } from '@/lib/utils';
import type { TodoItem } from '@/types/record';

interface TodoItemRowProps {
  item: TodoItem;
  /** 오늘, 진행 중인 목표의 투두만 손댈 수 있다 */
  isEditable: boolean;
  onToggle: () => void;
  /** 글씨를 눌렀을 때 (수정). AI가 넣은 항목도 고칠 수 있다 */
  onPressContent: () => void;
}

/** 체크 표시 아이콘 */
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * 투두 카드 안의 항목 한 줄 (디자인 06, 5.7): 체크 원 + 내용 + 태그.
 * 체크 전은 Empty 윤곽 원, 체크하면 Ink 로 채운 원 + 흰 ✓.
 */
export default function TodoItemRow({
  item,
  isEditable,
  onToggle,
  onPressContent,
}: TodoItemRowProps) {
  const { content, isDone, tag } = item;

  const checkboxClassName = cn(
    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
    isDone ? 'border-ink bg-ink text-background' : 'border-empty bg-background',
  );
  const contentClassName = 'min-w-0 flex-1 truncate text-body text-foreground';

  return (
    <li className="flex items-center gap-3 border-b border-gray-3 py-3.5 last:border-b-0">
      {isEditable ? (
        <button
          type="button"
          role="checkbox"
          aria-checked={isDone}
          aria-label={content}
          onClick={onToggle}
          className={checkboxClassName}
        >
          {isDone && <CheckIcon />}
        </button>
      ) : (
        <span
          role="checkbox"
          aria-checked={isDone}
          aria-label={content}
          className={checkboxClassName}
        >
          {isDone && <CheckIcon />}
        </span>
      )}

      {isEditable ? (
        <button
          type="button"
          onClick={onPressContent}
          aria-label={`${content} 수정`}
          className={cn(contentClassName, 'text-left')}
        >
          {content}
        </button>
      ) : (
        <span className={contentClassName}>{content}</span>
      )}

      {tag && (
        <span className="shrink-0 rounded-full bg-gray-2 px-3 py-1 text-tag font-bold text-muted-foreground">
          {tag}
        </span>
      )}
    </li>
  );
}
