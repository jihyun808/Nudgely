// pages/record/components/TenMinutePlanner.tsx
import { useEffect, useMemo, useState } from 'react';
import {
  addPlannerActual,
  deletePlannerActual,
  fetchDailyPlanner,
  updatePlannerActual,
} from '@/api/record';
import { fetchSettings } from '@/api/settings';
import Skeleton from '@/components/Skeleton';
import StepperButton from '@/components/StepperButton';
import { Button } from '@/components/ui/button';
import PlannerLegend from '@/pages/record/components/PlannerLegend';
import PlannerBlockDialog from '@/pages/record/components/PlannerBlockDialog';
import PlannerSummary from '@/pages/record/components/PlannerSummary';
import PlannerTimeline from '@/pages/record/components/PlannerTimeline';
import { summarizePlanner } from '@/pages/record/plannerSummary';
import { PLANNER_BLOCK_MINUTES, type DailyPlanner, type PlannerBlock } from '@/types/planner';
import type { PlannerSettings } from '@/types/settings';
import { formatDateKey } from '@/utils/date';

const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'] as const;

/** 'M월 D일 요일' */
function formatPlannerDate(date: Date) {
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${WEEKDAY_LABELS[date.getDay()]}요일`;
}

/**
 * 텐미닛 플래너 (디자인 07).
 * 날짜 / 달성 요약 / 범례 + 기록 추가 / 10분 칸 표. 날짜를 넘겨 지난 기록도 본다.
 * 계획은 AI가 정해 고정이고, 실제 기록은 칸을 눌러 추가·수정·삭제할 수 있다
 * (집중 타이머가 자동으로 남긴 것도 고칠 수 있다 — 켜 두고 딴짓한 날을 바로잡는 길).
 */
export default function TenMinutePlanner() {
  const [date, setDate] = useState(() => new Date());
  /** 날짜가 미래로 이동했는지 (전환 애니메이션 방향) */
  const [isMovingForward, setIsMovingForward] = useState(true);
  const [planner, setPlanner] = useState<DailyPlanner>();
  /** 표에 그릴 시간 범위. 설정 화면에서 정한다 */
  const [plannerRange, setPlannerRange] = useState<PlannerSettings>({ startHour: 6, endHour: 24 });
  /** 열려 있는 편집 팝업. block 이 없으면 추가 모드 */
  const [target, setTarget] = useState<{ minute: number; block?: PlannerBlock }>();
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const dateKey = useMemo(() => formatDateKey(date), [date]);
  // 아직 오지 않은 날은 볼 수 없다 (오늘이 마지막)
  const isToday = dateKey === formatDateKey(new Date());

  useEffect(() => {
    let isStale = false;
    Promise.all([fetchDailyPlanner(dateKey), fetchSettings()])
      .then(([plannerData, settings]) => {
        if (isStale) return;
        setPlanner(plannerData);
        setPlannerRange(settings.planner);
        setHasError(false);
      })
      .catch(() => {
        if (!isStale) setHasError(true);
      })
      .finally(() => {
        if (!isStale) setIsLoading(false);
      });
    return () => {
      isStale = true;
    };
  }, [dateKey, reloadKey]);

  const moveDate = (offset: number) => {
    setIsMovingForward(offset > 0);
    setIsLoading(true);
    setDate((prev) => {
      const next = new Date(prev);
      next.setDate(next.getDate() + offset);
      return next;
    });
  };

  const summary = planner ? summarizePlanner(planner) : undefined;

  /**
   * 아직 오지 않은 시간은 기록할 수 없다 — '실제' 는 이미 한 일이다.
   * 오늘이면 지금까지, 지난 날짜면 그 날 끝까지 고를 수 있다.
   */
  const now = new Date();
  const maxMinutes = isToday ? now.getHours() * 60 + now.getMinutes() : plannerRange.endHour * 60;

  /** '+ 기록 추가' 를 누르면 지금 시각(지난 날짜면 표 맨 위)부터 적게 한다 */
  const addDefaultMinute = isToday
    ? Math.max(
        plannerRange.startHour * 60,
        Math.floor(maxMinutes / PLANNER_BLOCK_MINUTES) * PLANNER_BLOCK_MINUTES -
          PLANNER_BLOCK_MINUTES,
      )
    : plannerRange.startHour * 60;

  return (
    <div>
      {/* 날짜 + 이동 (디자인 07: 날짜는 왼쪽, 화살표는 오른쪽) */}
      <div className="mt-6 flex items-center justify-between">
        <h2 aria-live="polite" className="text-button font-bold">
          {formatPlannerDate(date)}
        </h2>
        <div className="flex gap-1">
          <StepperButton direction="prev" label="이전 날" onClick={() => moveDate(-1)} />
          <StepperButton
            direction="next"
            label="다음 날"
            disabled={isToday}
            onClick={() => moveDate(1)}
          />
        </div>
      </div>

      {/* key를 바꿔 날짜가 넘어갈 때마다 진입 애니메이션이 실행되게 한다 */}
      <div key={dateKey} className={isMovingForward ? 'panel-enter-right' : 'panel-enter-left'}>
        {isLoading ? (
          <Skeleton className="mt-5 h-64" />
        ) : hasError || !planner || !summary ? (
          <div className="mt-20 flex flex-col items-center gap-3">
            <p className="text-body text-muted-foreground">플래너를 불러오지 못했어요</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setIsLoading(true);
                setHasError(false);
                setReloadKey((key) => key + 1);
              }}
            >
              다시 시도
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-5 border-b border-gray-3 pb-5">
              <PlannerSummary {...summary} />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <PlannerLegend />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setTarget({ minute: addDefaultMinute })}
              >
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
                기록 추가
              </Button>
            </div>

            <div className="mt-4">
              <PlannerTimeline
                planned={planner.planned}
                actual={planner.actual}
                startHour={plannerRange.startHour}
                endHour={plannerRange.endHour}
                onPressSlot={(minute, block) => setTarget({ minute, block })}
              />
            </div>
          </>
        )}
      </div>

      {target && (
        <PlannerBlockDialog
          block={target.block}
          defaultStartMinutes={target.minute}
          startHour={plannerRange.startHour}
          endHour={plannerRange.endHour}
          maxMinutes={maxMinutes}
          onSubmit={async (input) => {
            setPlanner(
              target.block
                ? await updatePlannerActual(dateKey, target.block.id, input)
                : await addPlannerActual(dateKey, input),
            );
            setTarget(undefined);
          }}
          onDelete={
            target.block
              ? async () => {
                  setPlanner(await deletePlannerActual(dateKey, target.block!.id));
                  setTarget(undefined);
                }
              : undefined
          }
          onClose={() => setTarget(undefined)}
        />
      )}
    </div>
  );
}
