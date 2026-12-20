// pages/record/components/TodoCard.tsx
import { cn } from '@/lib/utils';
import TodoItemRow from '@/pages/record/components/TodoItemRow';
import type { DailyTodo, TodoItem } from '@/types/record';
import { goalColor } from '@/utils/goalColor';

interface TodoCardProps {
  todo: DailyTodo;
  /** 몇 번째 카드인지와 전체 장 수. 두 장 이상이면 머리 오른쪽에 점으로 보인다 */
  position: { index: number; total: number };
  /**
   * 손댈 수 있는 카드인지. 지난 날짜나 완주한 목표는 읽기 전용이다.
   * 지난 기록을 나중에 고치면 캘린더 꽃 표시와 진도가 뒤늦게 흔들린다.
   */
  isEditable: boolean;
  onToggleItem: (item: TodoItem) => void;
  /** 항목 글씨를 눌렀을 때 (수정) */
  onPressItem: (item: TodoItem) => void;
}

/**
 * 목표 하나의 하루치 투두 카드 (디자인 06).
 * 머리: ● 목표 이름 + 오른쪽에 몇 번째 카드인지(Ink 막대 + 회색 점). 아래로 항목 줄.
 * 항목은 AI 가 만든 것과 내가 넣은 것이 섞이고, 둘 다 체크·수정·삭제할 수 있다.
 */
export default function TodoCard({
  todo,
  position,
  isEditable,
  onToggleItem,
  onPressItem,
}: TodoCardProps) {
  const { goalTitle, goalColor: color, items } = todo;

  return (
    <div className="rounded-card border border-line bg-background px-5 pt-4 pb-1">
      <div className="flex items-center gap-3 border-b border-gray-3 pb-3">
        <span
          aria-hidden
          className="h-3 w-3 shrink-0 rounded-full"
          style={{ backgroundColor: goalColor(color) }}
        />
        <h3 className="min-w-0 flex-1 truncate text-body leading-5 font-bold">{goalTitle}</h3>

        {position.total > 1 && (
          <span
            aria-label={`${position.total}장 중 ${position.index + 1}번째`}
            className="flex shrink-0 items-center gap-1"
          >
            {Array.from({ length: position.total }, (_, i) => (
              <span
                key={i}
                className={cn(
                  'h-1.5 rounded-full',
                  i === position.index ? 'w-5 bg-ink' : 'w-1.5 bg-empty',
                )}
              />
            ))}
          </span>
        )}
      </div>

      <ul>
        {items.map((item) => (
          <TodoItemRow
            key={item.id}
            item={item}
            isEditable={isEditable}
            onToggle={() => onToggleItem(item)}
            onPressContent={() => onPressItem(item)}
          />
        ))}

        {items.length === 0 && (
          <li className="py-6 text-center text-caption text-muted-foreground">
            아직 할 일이 없어요. AI와 대화하면 자동으로 채워져요
          </li>
        )}
      </ul>
    </div>
  );
}
