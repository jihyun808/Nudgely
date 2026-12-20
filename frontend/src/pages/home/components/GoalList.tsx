// pages/home/components/GoalList.tsx
import { Button } from '@/components/ui/button';
import GoalCard from '@/pages/home/components/GoalCard';
import type { Goal } from '@/types/goal';

interface GoalListProps {
  goals: Goal[];
  onAddGoal: () => void;
  /** 카드를 누르면 그 목표의 채팅방으로 */
  onOpenGoal: (goal: Goal) => void;
}

/**
 * 진행 중인 목표 목록 (디자인 01).
 * 카드를 세로로 쌓고, 맨 아래 가운데에 '+ 목표 추가하기' 보조 버튼을 둔다.
 * 집중 시작 버튼이 화면 아래에 고정돼 있어 목표가 많아도 그냥 스크롤한다.
 */
export default function GoalList({ goals, onAddGoal, onOpenGoal }: GoalListProps) {
  return (
    <div>
      {goals.length > 0 && (
        <div className="space-y-3">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} onClick={() => onOpenGoal(goal)} />
          ))}
        </div>
      )}

      <div className="mt-4 flex justify-center">
        <Button variant="secondary" onClick={onAddGoal}>
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            className="h-5 w-5"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          목표 추가하기
        </Button>
      </div>
    </div>
  );
}
