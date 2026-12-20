// pages/home/components/FocusSummary.tsx
import { formatMinutes } from '@/utils/time';

interface FocusSummaryProps {
  /** 오늘 누적 집중 시간(초) */
  focusedSeconds: number;
  /** 오늘 목표 시간(분). 텐미닛 플래너 계획 시간 합계 */
  targetMinutes: number;
  /** 연속 달성일 */
  streakDays: number;
}

/**
 * 오늘의 집중 통계 세 칸 (집중 시간 / 목표 시간 / 연속 달성일, 디자인 01).
 * 연속 달성일은 투두가 체크된 날을 세는 값이라 서버가 계산해 내려준다.
 */
export default function FocusSummary({
  focusedSeconds,
  targetMinutes,
  streakDays,
}: FocusSummaryProps) {
  const stats = [
    { label: '오늘 집중 시간', value: formatMinutes(Math.floor(focusedSeconds / 60)) },
    { label: '오늘 목표 시간', value: targetMinutes > 0 ? formatMinutes(targetMinutes) : '없음' },
    { label: '연속 달성일', value: `${streakDays}일` },
  ];

  return (
    <dl className="grid grid-cols-3 rounded-card border border-line py-5">
      {stats.map(({ label, value }, index) => (
        // 칸 사이 세로 구분선. 카드 위아래 여백 안쪽에서만 그어진다
        <div key={label} className={index > 0 ? 'border-l border-line px-4' : 'px-5'}>
          <dt className="text-caption text-muted-foreground">{label}</dt>
          <dd className="mt-2 truncate text-number font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
