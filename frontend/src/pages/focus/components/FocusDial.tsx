// pages/focus/components/FocusDial.tsx

/** SVG 좌표계 크기 */
const SIZE = 200;
const CENTER = SIZE / 2;
/** 링 두께와 반지름. 두께의 절반만큼 안쪽에 두어야 링이 viewBox 밖으로 잘리지 않는다 */
const STROKE = 10;
const RADIUS = CENTER - STROKE;

interface FocusDialProps {
  /** 한 바퀴에 해당하는 시간(분) */
  roundMinutes: number;
  /** 지금까지 흐른 시간(초) */
  elapsedSeconds: number;
  /** 가운데 큰 숫자 */
  centerLabel: string;
  /** 가운데 숫자 아래 보조 문구 ('시작해볼까요?', '집중하는 중') */
  caption?: string;
}

/**
 * 원형 타이머 (디자인 04).
 * Gray 2 트랙 위로 흐른 만큼 12시 방향부터 시계방향으로 민트가 채워진다.
 * 아직 시작 전이면 12시 자리에 민트 점 하나만 찍어 어디서 출발하는지 보여준다.
 */
export default function FocusDial({
  roundMinutes,
  elapsedSeconds,
  centerLabel,
  caption,
}: FocusDialProps) {
  const roundSeconds = roundMinutes * 60;
  // 한 바퀴를 넘으면 다시 0부터 채운다 (스톱워치는 계속 돈다)
  const ratio = (elapsedSeconds % roundSeconds) / roundSeconds;
  const circumference = 2 * Math.PI * RADIUS;

  return (
    <div className="relative mx-auto w-full max-w-[12.5rem]">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full" role="img" aria-label="집중 타이머">
        {/* 12시 방향에서 시작하도록 -90도 회전 */}
        <g transform={`rotate(-90 ${CENTER} ${CENTER})`}>
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="var(--color-gray-2)"
            strokeWidth={STROKE}
          />
          {ratio > 0 && (
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - ratio)}
              className="transition-[stroke-dashoffset] duration-1000 ease-linear"
            />
          )}
        </g>
        {ratio === 0 && (
          <circle cx={CENTER} cy={STROKE} r={STROKE * 0.8} fill="var(--color-primary)" />
        )}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* 다이얼 숫자만 글자 크기 예외 (시안 04: 링 안을 채우는 크기) */}
        <span className="text-[2.5rem] leading-none font-bold tracking-[-0.02em] tabular-nums">
          {centerLabel}
        </span>
        {caption && <span className="mt-2 text-caption text-muted-foreground">{caption}</span>}
      </div>
    </div>
  );
}
