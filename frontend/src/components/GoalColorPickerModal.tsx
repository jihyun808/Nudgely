// components/GoalColorPickerModal.tsx
import { useState } from 'react';
import Modal from '@/components/Modal';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { goalColor } from '@/utils/goalColor';

/** 목표 색 번호 1~8 (docs/design.md 1.2) */
const COLORS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

interface GoalColorPickerModalProps {
  /** 지금 목표 색 번호 */
  value: number;
  onSave: (color: number) => Promise<void> | void;
  onClose: () => void;
}

/**
 * 목표 색 고르기 팝업 (디자인 09-2).
 * 8색을 4×2 원으로 두고, 고른 색에 Ink 링 + ✓. 저장을 눌러야 바뀐다.
 */
export default function GoalColorPickerModal({
  value,
  onSave,
  onClose,
}: GoalColorPickerModalProps) {
  const [selected, setSelected] = useState(value);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await onSave(selected);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal title="목표 색" onClose={onClose}>
      <p className="mt-1 text-body text-muted-foreground">
        이 목표의 꽃 · 점 · 테두리에 쓰는 색이에요
      </p>

      <div role="radiogroup" aria-label="목표 색" className="mt-6 grid grid-cols-4 gap-4">
        {COLORS.map((color) => {
          const isSelected = color === selected;
          return (
            <button
              key={color}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${color}번 색`}
              onClick={() => setSelected(color)}
              className={cn(
                'flex aspect-square items-center justify-center rounded-full',
                // 고른 색은 흰 틈을 두고 Ink 링을 두른다
                isSelected && 'ring-2 ring-ink ring-offset-2 ring-offset-background',
              )}
              style={{ backgroundColor: goalColor(color) }}
            >
              {isSelected && (
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-ink"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-body text-muted-foreground">
        다른 목표와 같은 색을 써도 돼요
      </p>

      <div className="mt-6 flex gap-3">
        <Button
          variant="secondary"
          size="lg"
          className="flex-1"
          onClick={onClose}
          disabled={isSaving}
        >
          취소
        </Button>
        <Button size="lg" className="flex-1" onClick={() => void handleSave()} disabled={isSaving}>
          저장
        </Button>
      </div>
    </Modal>
  );
}
