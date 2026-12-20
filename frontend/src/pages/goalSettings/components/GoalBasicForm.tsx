// pages/goalSettings/components/GoalBasicForm.tsx
import SectionTitle from '@/components/SectionTitle';
import InfoRow from '@/pages/goalSettings/components/InfoRow';
import { GOAL_LIMITS, GOAL_PERSONAS, type GoalPersona } from '@/types/goal';
import { goalColor } from '@/utils/goalColor';

export interface GoalBasicValues {
  name: string;
  title: string;
  /** AI 성격. 고르지 않으면 기본 말투로 답한다 */
  persona?: GoalPersona;
}

interface GoalBasicFormProps {
  values: GoalBasicValues;
  onChange: (values: GoalBasicValues) => void;
  /** 목표 색 번호. 줄을 누르면 색 고르기 팝업이 뜬다 */
  color: number;
  onPressColor: () => void;
}

/** 줄 오른쪽에 글자처럼 보이는 입력칸 (누르면 바로 고친다) */
const INLINE_INPUT =
  'w-full min-w-0 bg-transparent text-right text-body leading-5 font-bold outline-none placeholder:font-medium placeholder:text-off';

/**
 * 기본 정보 카드 (디자인 09): 채팅방 이름 · AI 성격 · 목표 이름 · 목표 색.
 * 이름들은 그 자리에서 고치고 '저장하기' 로 반영한다. 색은 팝업에서 바로 저장된다.
 */
export default function GoalBasicForm({
  values,
  onChange,
  color,
  onPressColor,
}: GoalBasicFormProps) {
  const update = (patch: Partial<GoalBasicValues>) => onChange({ ...values, ...patch });
  const personaLabel =
    GOAL_PERSONAS.find(({ value }) => value === values.persona)?.label ?? '선택 안 함';

  return (
    <section>
      <SectionTitle title="기본 정보" />
      <div className="divide-y divide-gray-3 rounded-card border border-line bg-background">
        <InfoRow label="채팅방 이름">
          <input
            aria-label="채팅방 이름"
            value={values.name}
            maxLength={GOAL_LIMITS.name}
            onChange={(e) => update({ name: e.target.value })}
            className={INLINE_INPUT}
          />
        </InfoRow>

        {/* 고르는 건 위에 투명하게 덮은 기본 select 가 맡는다(폰마다 익숙한 선택 창) */}
        <InfoRow label="AI 성격" hasChevron>
          <span className="truncate">{personaLabel}</span>
          <select
            aria-label="AI 성격"
            value={values.persona ?? ''}
            onChange={(e) => update({ persona: (e.target.value || undefined) as GoalPersona })}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            <option value="">선택 안 함</option>
            {GOAL_PERSONAS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </InfoRow>

        <InfoRow label="목표 이름">
          <input
            aria-label="목표 이름"
            value={values.title}
            maxLength={GOAL_LIMITS.title}
            onChange={(e) => update({ title: e.target.value })}
            placeholder="예) 매일 헬스장 가기"
            className={INLINE_INPUT}
          />
        </InfoRow>

        <button
          type="button"
          onClick={onPressColor}
          aria-label="목표 색 바꾸기"
          className="block w-full text-left transition-colors active:bg-gray-1"
        >
          <InfoRow label="목표 색" hasChevron>
            <span
              aria-hidden
              className="h-6 w-6 rounded-full"
              style={{ backgroundColor: goalColor(color) }}
            />
          </InfoRow>
        </button>
      </div>
    </section>
  );
}
