// pages/record/components/PlannerLegend.tsx
import type { ReactNode } from 'react';

/** 범례 칸 하나: 작은 사각형 + 이름 */
function LegendItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 text-caption text-muted-foreground">
      {children}
      {label}
    </span>
  );
}

/**
 * 플래너 칸 범례 (디자인 07): 계획 · ✓ 달성 · ● 실제 기록.
 * 실제 칸은 목표마다 색이 달라서 범례는 무채색으로 모양만 보여준다.
 */
export default function PlannerLegend() {
  return (
    <div className="flex items-center gap-3">
      <LegendItem label="계획">
        <span aria-hidden className="h-5 w-5 rounded-md bg-line" />
      </LegendItem>
      <LegendItem label="달성">
        <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-md bg-off">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3 w-3 text-background"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
      </LegendItem>
      <LegendItem label="실제 기록">
        <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-md bg-gray-2">
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
        </span>
      </LegendItem>
    </div>
  );
}
