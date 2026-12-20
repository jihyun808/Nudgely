// pages/goalSettings/components/GoalOptionsSection.tsx
import { useEffect, useRef, useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { Switch } from '@/components/ui/switch';
import InfoRow from '@/pages/goalSettings/components/InfoRow';
import ProgressEditor from '@/pages/goalSettings/components/ProgressEditor';
import { GOAL_LIMITS, type GoalDetail, type GoalProgressAmount } from '@/types/goal';
import { formatMonthDay } from '@/utils/date';

interface GoalOptionsSectionProps {
  goal: GoalDetail;
  dueDate: string;
  onChangeDueDate: (dueDate: string) => void;
  onChangeProgress: (progress: GoalProgressAmount) => void;
  /** 장기 노트. 입력을 멈추면 잠시 뒤, 그리고 화면을 나갈 때 저장한다 */
  onChangeMemory: (memory: string) => void;
  onToggleMute: (isMuted: boolean) => void;
}

/** 입력을 멈추고 이만큼 지나면 장기 노트를 저장한다 */
const MEMORY_SAVE_DELAY_MS = 800;

const DAY = 24 * 60 * 60 * 1000;

/** 'YYYY-MM-DD' → '11월 23일 · D-26' (오늘이면 D-day, 지났으면 D+n) */
function formatDueDate(dueDate: string) {
  const [year, month, day] = dueDate.split('-').map(Number);
  const due = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((due.getTime() - today.getTime()) / DAY);
  const dday = diff === 0 ? 'D-day' : diff > 0 ? `D-${diff}` : `D+${-diff}`;
  return `${formatMonthDay(due)} · ${dday}`;
}

/** 목표(기한 · 진도 · 알림) 카드와 장기 노트 카드 (디자인 09). 모두 바꾸는 즉시 저장된다 */
export default function GoalOptionsSection({
  goal,
  dueDate,
  onChangeDueDate,
  onChangeProgress,
  onChangeMemory,
  onToggleMute,
}: GoalOptionsSectionProps) {
  const { progress, isNotificationMuted, completedAt } = goal;
  const [memory, setMemory] = useState(goal.memory ?? '');

  // 입력칸을 벗어날 때만 저장하면, 쓰다가 바로 뒤로 가기를 눌렀을 때 화면이 먼저
  // 사라져 저장이 안 된다. 입력을 멈추면 저장하고, 화면을 나갈 때 남은 걸 마저 저장한다
  const savedMemoryRef = useRef(goal.memory ?? '');
  const draftRef = useRef(memory);
  const onChangeMemoryRef = useRef(onChangeMemory);
  useEffect(() => {
    draftRef.current = memory;
    onChangeMemoryRef.current = onChangeMemory;
  });

  const saveMemory = () => {
    const next = draftRef.current.trim();
    if (next === savedMemoryRef.current) return;
    savedMemoryRef.current = next;
    onChangeMemoryRef.current(next);
  };

  useEffect(() => {
    const timer = setTimeout(saveMemory, MEMORY_SAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [memory]);

  useEffect(() => saveMemory, []);
  /** 완주한 목표에는 알림·선톡이 오지 않으므로 토글을 잠근다 */
  const isCompleted = Boolean(completedAt);

  return (
    <>
      <section className="mt-8">
        <SectionTitle title="목표" aside="바꾸면 바로 저장돼요" />
        <div className="divide-y divide-gray-3 rounded-card border border-line bg-background">
          {/* 고르는 건 위에 투명하게 덮은 날짜 입력이 맡는다(폰 기본 달력) */}
          <InfoRow label="기한" hasChevron>
            <span className="truncate">{dueDate ? formatDueDate(dueDate) : '없음'}</span>
            <input
              type="date"
              aria-label="목표 기한"
              value={dueDate}
              onChange={(e) => onChangeDueDate(e.target.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </InfoRow>

          <InfoRow label="진도">
            <ProgressEditor
              // 저장 뒤 서버가 잘라낸 값이 내려오면 입력칸을 새로 그린다
              key={`${progress?.current}-${progress?.total}-${progress?.unit}`}
              progress={progress}
              onCommit={onChangeProgress}
            />
          </InfoRow>

          {/* 켜짐 = 알림을 받는다. 서버 값은 '끔' 이라 뒤집어 쓴다.
          완주한 목표에는 알림·선톡이 오지 않으므로 꺼진 채로 잠근다 */}
          <InfoRow label="이 목표 알림">
            <Switch
              checked={!isCompleted && !isNotificationMuted}
              disabled={isCompleted}
              onChange={(isOn) => onToggleMute(!isOn)}
              aria-label="이 목표 알림"
            />
          </InfoRow>
        </div>
      </section>

      {/* 이 목표에서 지킬 규칙·약속. AI 가 대화하며 쌓고, 여기서 고친다 */}
      <section className="mt-8">
        <SectionTitle title="장기 노트" aside="AI가 대화 중에 채워요" />
        <div className="rounded-card border border-line bg-background px-5 pt-4 pb-3">
          <textarea
            value={memory}
            maxLength={GOAL_LIMITS.memory}
            onChange={(e) => setMemory(e.target.value)}
            onBlur={saveMemory}
            aria-label="장기 노트"
            className="h-32 w-full resize-none bg-transparent text-body outline-none"
          />
          <p className="text-right text-caption text-muted-foreground">
            {memory.length} / {GOAL_LIMITS.memory}
          </p>
        </div>
      </section>
    </>
  );
}
