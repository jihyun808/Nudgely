// pages/focus/components/FocusGoalPicker.tsx
import { useCallback, useEffect } from 'react';
import { fetchGoals } from '@/api/goal';
import SectionTitle from '@/components/SectionTitle';
import { cn } from '@/lib/utils';
import { useCachedQuery } from '@/lib/useCachedQuery';
import type { Goal } from '@/types/goal';
import { goalColor } from '@/utils/goalColor';

interface FocusGoalPickerProps {
  /** 고른 목표 id. 안 골랐으면 undefined */
  value?: string;
  onChange: (goalId: string | undefined) => void;
  /** 아직 저장되지 않은 집중이 진행 중이면 잠근다 */
  disabled?: boolean;
  className?: string;
}

const EMPTY: Goal[] = [];

/**
 * "집중할 목표" — 집중 세션에 붙일 목표를 고른다 (디자인 04·05).
 *
 * 카드 모양([사진 칸] ● 목표 이름 ⌃⌄)이지만, 고르는 건 위에 투명하게 덮은 기본 select 가
 * 맡는다. 폰마다 익숙한 선택 창이 뜨고 스크린리더도 그대로 읽는다.
 * 진행 중이면 잠기고 오른쪽이 자물쇠로 바뀐다.
 *
 * 고르면 그 목표의 집중 시간으로 쌓여 모아보기 진도 탭에 나온다.
 * 고르지 않아도 오늘 집중 시간에는 그대로 들어가므로 선택은 어디까지나 선택이다.
 * 진행 중인 목표가 하나도 없으면 고를 게 없으니 아예 그리지 않는다.
 */
export default function FocusGoalPicker({
  value,
  onChange,
  disabled,
  className,
}: FocusGoalPickerProps) {
  const load = useCallback(() => fetchGoals(), []);
  // 탭에 들어올 때마다 새로 받으면 토글이 한 박자 늦게 나타난다
  const { data: goals } = useCachedQuery<Goal[]>('focus:goals', load, EMPTY);

  // 고를 수 없게 된 목표(삭제·완주)가 남아 있으면 선택을 비운다
  useEffect(() => {
    if (value && goals.length > 0 && !goals.some(({ id }) => id === value)) onChange(undefined);
  }, [goals, value, onChange]);

  if (goals.length === 0) return null;

  const selected = goals.find(({ id }) => id === value);

  return (
    <section className={className}>
      <SectionTitle title="집중할 목표" aside={disabled ? '잠김' : '눌러서 바꾸기'} />

      <div
        className={cn(
          'relative flex items-center gap-4 rounded-card border border-line bg-background p-3 pr-5',
          !disabled && 'active:bg-gray-1',
        )}
      >
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-2 text-caption font-bold text-muted-foreground"
        >
          {selected?.imageUrl ? (
            <img src={selected.imageUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            selected?.name.slice(0, 2)
          )}
        </span>

        <span className="flex min-w-0 flex-1 items-center gap-2.5">
          {selected && (
            <span
              aria-hidden
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: goalColor(selected.color) }}
            />
          )}
          <span
            className={cn('truncate text-body font-medium', !selected && 'text-muted-foreground')}
          >
            {selected ? selected.title || selected.name : '목표를 고르지 않았어요'}
          </span>
        </span>

        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 shrink-0 text-muted-foreground"
        >
          {disabled ? (
            <>
              <rect x="5" y="11" width="14" height="10" rx="2.5" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </>
          ) : (
            <path d="m8 9 4-4 4 4M8 15l4 4 4-4" />
          )}
        </svg>

        <select
          aria-label="집중할 목표"
          value={value ?? ''}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value || undefined)}
          className="absolute inset-0 cursor-pointer opacity-0 disabled:cursor-default"
        >
          <option value="">선택 안 함</option>
          {goals.map((goal) => (
            <option key={goal.id} value={goal.id}>
              {goal.title || goal.name}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
