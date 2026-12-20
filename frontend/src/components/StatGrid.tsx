// components/StatGrid.tsx

interface StatGridProps {
  /** 보통 세 칸 */
  stats: { label: string; value: string }[];
}

/**
 * 통계 카드 (docs/design.md 5.8, 디자인 01 · 08).
 * 칸을 세로 구분선으로 나누고, 칸마다 Caption Sub 라벨 + Number 값.
 */
export default function StatGrid({ stats }: StatGridProps) {
  return (
    <dl
      className="grid rounded-card border border-line py-5"
      style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}
    >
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
