// components/CreateGoalModal.tsx
import { useState, type FormEvent } from 'react';
import FieldLabel from '@/components/FieldLabel';
import ImagePicker from '@/components/ImagePicker';
import InputField from '@/components/InputField';
import Modal from '@/components/Modal';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { GOAL_LIMITS, GOAL_PERSONAS, type CreateGoalInput, type GoalPersona } from '@/types/goal';

interface CreateGoalModalProps {
  onClose: () => void;
  onCreate: (input: CreateGoalInput) => Promise<void> | void;
}

/**
 * 목표(=채팅방) 개설 팝업 (디자인 10).
 * 채팅 탭의 + 버튼과 홈의 '목표 추가하기'가 같은 팝업을 쓴다.
 * 채팅방 이름(별명) / 사진 / AI 성격 / 목표 이름 / 프롬프트를 받고, 필수값은 채팅방 이름 하나뿐이다.
 */
export default function CreateGoalModal({ onClose, onCreate }: CreateGoalModalProps) {
  const [name, setName] = useState('');
  const [imageUrl, setImageUrl] = useState<string>();
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  /** 빈 문자열이면 '선택 안 함' */
  const [persona, setPersona] = useState<GoalPersona | ''>('');
  const [submitError, setSubmitError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // 사진·목표 이름·프롬프트는 비워도 되고 나중에 설정에서 수정한다
    if (!name.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(undefined);
    try {
      await onCreate({
        name: name.trim(),
        imageUrl,
        title: title.trim(),
        prompt: prompt.trim(),
        persona: persona || undefined,
      });
      onClose();
    } catch {
      setSubmitError('목표를 만들지 못했어요. 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal title="목표 개설" onClose={onClose}>
      <form onSubmit={(e) => void handleSubmit(e)}>
        <div className="mt-5">
          <ImagePicker
            imageUrl={imageUrl}
            onChange={setImageUrl}
            label="목표 사진 선택"
            caption="사진 (선택)"
          />
        </div>

        {/* 채팅방 이름 (필수) */}
        <InputField
          className="mt-5"
          label="채팅방 이름"
          isRequired
          showsCount
          maxLength={GOAL_LIMITS.name}
          value={name}
          onChange={setName}
          placeholder="예) 헬스 코치"
          autoFocus
        />

        {/* AI 성격 (선택). 하나만 고르는 칩: 고른 것만 Ink (디자인 10) */}
        <div className="mt-4">
          <p id="goal-persona-label" className="text-caption font-medium text-muted-foreground">
            AI 성격
          </p>
          <div
            role="radiogroup"
            aria-labelledby="goal-persona-label"
            className="mt-2 flex flex-wrap gap-2"
          >
            {[{ value: '' as const, label: '선택 안 함' }, ...GOAL_PERSONAS].map(
              ({ value, label }) => {
                const isSelected = persona === value;
                return (
                  <button
                    key={label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setPersona(value)}
                    className={cn(
                      'h-10 rounded-full px-4 text-body font-bold transition-colors',
                      isSelected ? 'bg-ink text-background' : 'bg-gray-2 text-muted-foreground',
                    )}
                  >
                    {label}
                  </button>
                );
              },
            )}
          </div>
        </div>

        {/* 목표 이름 (홈·기록 카드 제목으로도 쓰인다) */}
        <InputField
          className="mt-4"
          label="목표 이름"
          showsCount
          maxLength={GOAL_LIMITS.title}
          value={title}
          onChange={setTitle}
          placeholder="예) 매일 헬스장 가기"
        />

        {/* 프롬프트 */}
        <div className="mt-4 flex flex-col gap-1.5">
          <FieldLabel
            htmlFor="goal-prompt"
            label="프롬프트"
            length={prompt.length}
            maxLength={GOAL_LIMITS.prompt}
          />
          <Textarea
            id="goal-prompt"
            value={prompt}
            maxLength={GOAL_LIMITS.prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="AI에게 바라는 말투 · 역할을 적어요"
            className="h-28 resize-none"
          />
        </div>

        {submitError && (
          <p role="alert" className="mt-4 text-center text-caption text-destructive">
            {submitError}
          </p>
        )}

        <div className="mt-6 flex gap-3">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="flex-1"
            onClick={onClose}
            disabled={isSubmitting}
          >
            취소
          </Button>
          <Button
            type="submit"
            size="lg"
            className="flex-1"
            disabled={!name.trim() || isSubmitting}
          >
            {isSubmitting ? '저장 중...' : '저장'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
