// pages/goalSettings/components/GoalManageSection.tsx
import SectionTitle from '@/components/SectionTitle';
import { cn } from '@/lib/utils';
import { Chevron } from '@/pages/goalSettings/components/InfoRow';

interface GoalManageSectionProps {
  /** 이미 완료된 목표면 완료 처리 항목을 감춘다 */
  isCompleted: boolean;
  onComplete: () => void;
  onHide: () => void;
  onClearMessages: () => void;
  onDelete: () => void;
}

/**
 * 목표 관리 카드: 완료 · 숨기기 · 대화 삭제 · 목표 삭제. 모두 확인 팝업을 거친다.
 * 시안 09 에는 없는 묶음이라 위쪽 카드(기본 정보 · 목표)와 같은 모양으로 맨 아래에 둔다.
 * 되돌릴 수 없는 목표 삭제만 Alert 색 글자다.
 */
export default function GoalManageSection({
  isCompleted,
  onComplete,
  onHide,
  onClearMessages,
  onDelete,
}: GoalManageSectionProps) {
  const items = [
    ...(isCompleted ? [] : [{ label: '목표 완료 처리', onClick: onComplete }]),
    { label: '채팅방 숨기기', onClick: onHide },
    { label: '대화 내용 삭제', onClick: onClearMessages },
    { label: '목표 삭제', onClick: onDelete, isDestructive: true },
  ];

  return (
    <section className="mt-8">
      <SectionTitle title="목표 관리" />
      <div className="divide-y divide-gray-3 rounded-card border border-line bg-background">
        {items.map(({ label, onClick, isDestructive }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="flex min-h-14 w-full items-center gap-3 px-5 py-3 text-left transition-colors active:bg-gray-1"
          >
            <span
              className={cn('flex-1 text-body', isDestructive ? 'text-alert' : 'text-foreground')}
            >
              {label}
            </span>
            <Chevron />
          </button>
        ))}
      </div>
    </section>
  );
}
