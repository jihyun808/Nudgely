// pages/record/components/PlannerTimeline.tsx
import { PLANNER_BLOCK_MINUTES, type PlannerBlock } from '@/types/planner';
import { goalColor, goalSoftColor } from '@/utils/goalColor';

/** 한 줄이 담는 시간(분) */
const ROW_MINUTES = 60;

/** 한 줄에 들어가는 10분 칸 수 */
const SLOTS_PER_ROW = ROW_MINUTES / PLANNER_BLOCK_MINUTES;

/** 칸 위 머리줄: 10 20 … 60 */
const MINUTE_HEADERS = Array.from({ length: SLOTS_PER_ROW }, (_, i) => (i + 1) * 10);

/** 분 → 'HH:MM' */
function formatTime(minute: number) {
  const hour = String(Math.floor(minute / 60)).padStart(2, '0');
  const rest = String(minute % 60).padStart(2, '0');
  return `${hour}:${rest}`;
}

/** 그 시각(분)을 덮는 블록. 없으면 undefined */
function blockAt(blocks: PlannerBlock[], minute: number) {
  return blocks.find(
    ({ startMinutes, durationMinutes }) =>
      minute >= startMinutes && minute < startMinutes + durationMinutes,
  );
}

/**
 * 10분 칸 하나의 상태 (디자인 5.9).
 * 칸이 채워지는 기준은 요약(plannerSummary.ts)과 같다 — 칸의 시작 시각이 블록에 덮이면 그 블록.
 * 그래야 화면에서 센 칸 수와 '계획 N 블록'이 어긋나지 않는다.
 */
type Slot =
  | { state: 'empty' }
  | { state: 'planned'; color?: number }
  | { state: 'done'; color?: number; actual: PlannerBlock }
  | { state: 'recorded'; color?: number; actual: PlannerBlock };

function slotAt(planned: PlannerBlock[], actual: PlannerBlock[], minute: number): Slot {
  const plan = blockAt(planned, minute);
  const record = blockAt(actual, minute);
  if (plan && record) return { state: 'done', color: plan.goalColor, actual: record };
  if (plan) return { state: 'planned', color: plan.goalColor };
  if (record) return { state: 'recorded', color: record.goalColor, actual: record };
  return { state: 'empty' };
}

/** 목표 없는 기록은 Primary 와 같은 1번 색으로 칠한다 */
const colorOf = (slot: Slot) => ('color' in slot ? (slot.color ?? 1) : 1);

/** 칸 배경: 계획은 목표 색 28%, 달성은 목표 색, 계획 밖 기록은 목표 연한 색, 빈 칸은 Gray 2 */
function slotBackground(slot: Slot) {
  const color = colorOf(slot);
  switch (slot.state) {
    case 'planned':
      return `color-mix(in srgb, ${goalColor(color)} 28%, var(--color-background))`;
    case 'done':
      return goalColor(color);
    case 'recorded':
      return goalSoftColor(color);
    default:
      return 'var(--color-gray-2)';
  }
}

/** 줄 끝 요약: 계획이 있으면 'n/m 달성', 계획 없이 기록만 있으면 'n칸' */
function rowSummary(slots: Slot[]) {
  const planned = slots.filter(({ state }) => state === 'planned' || state === 'done').length;
  if (planned > 0) {
    const done = slots.filter(({ state }) => state === 'done').length;
    return `${done}/${planned} 달성`;
  }
  const recorded = slots.filter(({ state }) => state === 'recorded').length;
  return recorded > 0 ? `${recorded}칸` : '';
}

function SlotMark({ slot }: { slot: Slot }) {
  if (slot.state === 'done') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 text-background"
      >
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    );
  }
  if (slot.state === 'recorded') {
    return (
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: goalColor(colorOf(slot)) }}
      />
    );
  }
  return null;
}

interface PlannerTimelineProps {
  planned: PlannerBlock[];
  actual: PlannerBlock[];
  /** 표에 그릴 시간 범위(시). 설정 화면에서 바꿀 수 있다 */
  startHour: number;
  endHour: number;
  /**
   * 칸을 눌렀을 때. 그 시각에 실제 기록이 있으면 그 기록을, 없으면 undefined 를 준다(추가).
   * 계획은 AI 가 세우므로 누른다고 바뀌지 않는다 — 실제 기록만 고친다.
   */
  onPressSlot: (minute: number, actual: PlannerBlock | undefined) => void;
}

/**
 * 텐미닛 플래너 표 (디자인 07).
 *
 * 세로로 1시간씩 한 줄이고, 한 줄은 10분짜리 칸 6개다. 계획과 실제 기록을 한 칸에 겹쳐
 * 계획 · 달성 · 계획 밖 기록을 색으로 나눈다. 칸이 곧 '블록'이라 요약의 블록 수를 그대로 셀 수 있다.
 */
export default function PlannerTimeline({
  planned,
  actual,
  startHour,
  endHour,
  onPressSlot,
}: PlannerTimelineProps) {
  // 설정한 시간 범위 전체를 1시간 단위로 그린다
  const rows = Array.from({ length: endHour - startHour }, (_, i) => (startHour + i) * ROW_MINUTES);

  return (
    <div>
      {/* 머리줄: 10 20 … 60 (칸과 같은 폭으로 맞춘다) */}
      <div className="flex items-center gap-3 pb-2">
        <span className="w-12 shrink-0" />
        <div className="grid flex-1 grid-cols-6 gap-1.5 text-center text-caption text-muted-foreground">
          {MINUTE_HEADERS.map((minute) => (
            <span key={minute}>{minute}</span>
          ))}
        </div>
        <span className="w-16 shrink-0" />
      </div>

      {rows.map((rowStart) => {
        const slots = Array.from({ length: SLOTS_PER_ROW }, (_, i) =>
          slotAt(planned, actual, rowStart + i * PLANNER_BLOCK_MINUTES),
        );
        return (
          <div key={rowStart} className="flex items-center gap-3 border-t border-gray-3 py-1.5">
            <span className="w-12 shrink-0 text-caption font-bold text-muted-foreground tabular-nums">
              {formatTime(rowStart)}
            </span>
            <div className="grid flex-1 grid-cols-6 gap-1.5">
              {slots.map((slot, i) => {
                const minute = rowStart + i * PLANNER_BLOCK_MINUTES;
                const record = 'actual' in slot ? slot.actual : undefined;
                return (
                  <button
                    key={minute}
                    type="button"
                    onClick={() => onPressSlot(minute, record)}
                    aria-label={
                      record
                        ? `${formatTime(minute)} ${record.title} 수정`
                        : `${formatTime(minute)} 기록 추가`
                    }
                    className="flex h-7 items-center justify-center rounded-xl"
                    style={{ backgroundColor: slotBackground(slot) }}
                  >
                    <SlotMark slot={slot} />
                  </button>
                );
              })}
            </div>
            <span className="w-16 shrink-0 text-right text-caption font-bold text-muted-foreground">
              {rowSummary(slots)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
