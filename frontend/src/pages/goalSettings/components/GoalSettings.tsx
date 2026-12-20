// pages/goalSettings/components/GoalSettings.tsx
import { useState } from 'react';
import { updateGoal } from '@/api/goal';
import FixedBottomAction from '@/components/FixedBottomAction';
import GoalColorPickerModal from '@/components/GoalColorPickerModal';
import { Button } from '@/components/ui/button';
import GoalBasicForm, { type GoalBasicValues } from '@/pages/goalSettings/components/GoalBasicForm';
import GoalManageDialogs, {
  type GoalDialog,
} from '@/pages/goalSettings/components/GoalManageDialogs';
import GoalManageSection from '@/pages/goalSettings/components/GoalManageSection';
import GoalOptionsSection from '@/pages/goalSettings/components/GoalOptionsSection';
import { useGoalActions } from '@/pages/goalSettings/useGoalActions';
import { showToast } from '@/stores/toastStore';
import type { GoalDetail } from '@/types/goal';

interface GoalSettingsProps {
  goal: GoalDetail;
  /** 저장 후 상위 화면의 목표 정보를 갱신한다 */
  onUpdated: (goal: GoalDetail) => void;
}

/**
 * 목표(채팅방) 설정 본문 (디자인 09).
 * 기본 정보(이름 · AI 성격 · 목표 이름)는 '저장하기' 를 눌러야 반영되고,
 * 목표 색 · 기한 · 진도 · 알림 · 장기 노트는 바꾸는 즉시 저장된다.
 * 맨 아래 목표 관리(완료 · 숨기기 · 대화 삭제 · 삭제)는 확인 팝업을 거친다.
 */
export default function GoalSettings({ goal, onUpdated }: GoalSettingsProps) {
  const [basic, setBasic] = useState<GoalBasicValues>({
    name: goal.name,
    title: goal.title ?? '',
    persona: goal.persona,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isColorOpen, setIsColorOpen] = useState(false);
  const [openDialog, setOpenDialog] = useState<GoalDialog>(null);
  const actions = useGoalActions(goal, onUpdated);

  /** 기본 정보에 바뀐 값이 있는지 (있을 때만 저장 버튼이 살아난다) */
  const isDirty =
    basic.name !== goal.name ||
    basic.title !== (goal.title ?? '') ||
    basic.persona !== goal.persona;

  const handleSave = async () => {
    if (!isDirty || !basic.name.trim() || isSaving) return;
    setIsSaving(true);
    try {
      onUpdated(
        await updateGoal(goal.id, {
          name: basic.name.trim(),
          title: basic.title.trim(),
          persona: basic.persona,
        }),
      );
      showToast('목표 정보를 저장했어요', { variant: 'success' });
    } catch {
      showToast('저장하지 못했어요', { variant: 'warning' });
    } finally {
      setIsSaving(false);
    }
  };

  /** 기한·알림처럼 바로 반영되는 값. 실패하면 되돌리고 토스트로 알린다 */
  const patchImmediately = (patch: Partial<GoalDetail>) => {
    const previous = goal;
    onUpdated({ ...goal, ...patch });
    void updateGoal(goal.id, patch).catch(() => {
      onUpdated(previous);
      showToast('설정을 저장하지 못했어요', { variant: 'warning' });
    });
  };

  return (
    <div>
      <GoalBasicForm
        values={basic}
        onChange={setBasic}
        color={goal.color}
        onPressColor={() => setIsColorOpen(true)}
      />

      <GoalOptionsSection
        goal={goal}
        dueDate={goal.dueDate ?? ''}
        onChangeDueDate={(dueDate) => patchImmediately({ dueDate })}
        onChangeProgress={(progress) => patchImmediately({ progress })}
        onChangeMemory={(memory) => patchImmediately({ memory })}
        onToggleMute={(isNotificationMuted) => patchImmediately({ isNotificationMuted })}
      />

      <GoalManageSection
        isCompleted={Boolean(goal.completedAt)}
        onComplete={() => setOpenDialog('complete')}
        onHide={() => setOpenDialog('hide')}
        onClearMessages={() => setOpenDialog('clearMessages')}
        onDelete={() => setOpenDialog('delete')}
      />

      <FixedBottomAction hasTabBar={false}>
        <Button
          size="lg"
          className="w-full"
          onClick={() => void handleSave()}
          disabled={!isDirty || !basic.name.trim() || isSaving}
        >
          {isSaving ? '저장 중...' : '저장하기'}
        </Button>
      </FixedBottomAction>

      <GoalManageDialogs
        openDialog={openDialog}
        onClose={() => setOpenDialog(null)}
        onComplete={actions.complete}
        onHide={actions.hide}
        onClearMessages={actions.clearMessages}
        onDelete={actions.remove}
      />

      {isColorOpen && (
        <GoalColorPickerModal
          value={goal.color}
          onSave={(color) => patchImmediately({ color })}
          onClose={() => setIsColorOpen(false)}
        />
      )}
    </div>
  );
}
