// pages/my/components/WeeklyFocusCard.tsx
import { useEffect, useState } from 'react';
import { fetchWeeklyFocus } from '@/api/focus';
import SectionTitle from '@/components/SectionTitle';
import WeeklyFocusChart from '@/pages/my/components/WeeklyFocusChart';
import { getWeekdayIndex, getWeekStart } from '@/utils/date';
import { formatMinutes } from '@/utils/time';

const DAY = 24 * 60 * 60 * 1000;

/** 이번 주 월~일 범위. 예: '10.26 ~ 11.1' */
function formatWeekRange(weekStart: Date) {
  const weekEnd = new Date(weekStart.getTime() + 6 * DAY);
  const md = (date: Date) => `${date.getMonth() + 1}.${date.getDate()}`;
  return `${md(weekStart)} ~ ${md(weekEnd)}`;
}

/** 지난주와 비교한 한마디. 시간 단위로 오는 값을 분으로 바꿔 읽는다 */
function diffSentence(diffHours: number) {
  const minutes = Math.round(Math.abs(diffHours) * 60);
  if (minutes === 0) return '지난주와 같아요';
  return `지난주보다 ${formatMinutes(minutes)} ${diffHours > 0 ? '늘었어요' : '줄었어요'}`;
}

/**
 * 주간 집중 (디자인 08).
 * 섹션 제목 옆에 이번 주 날짜 범위, 카드에 '이번 주 n시간 m분 · 지난주보다 …' 과 요일 막대.
 */
export default function WeeklyFocusCard() {
  const [hours, setHours] = useState<number[]>([]);
  const [diffFromLastWeek, setDiffFromLastWeek] = useState(0);

  useEffect(() => {
    let isStale = false;
    fetchWeeklyFocus(0)
      .then((data) => {
        if (isStale) return;
        setHours(data.hours);
        setDiffFromLastWeek(data.diffFromLastWeek);
      })
      .catch(() => {
        // 못 받아도 카드 틀은 그대로 둔다
      });
    return () => {
      isStale = true;
    };
  }, []);

  const totalMinutes = Math.round(hours.reduce((sum, value) => sum + value, 0) * 60);

  return (
    <section>
      <SectionTitle title="주간 집중" aside={formatWeekRange(getWeekStart(0))} />
      <div className="rounded-card border border-line bg-background p-5">
        <p className="text-body text-muted-foreground">
          이번 주 <span className="font-bold text-foreground">{formatMinutes(totalMinutes)}</span>
          {' · '}
          {diffSentence(diffFromLastWeek)}
        </p>
        <div className="mt-5">
          <WeeklyFocusChart hours={hours} highlightIndex={getWeekdayIndex()} />
        </div>
      </div>
    </section>
  );
}
