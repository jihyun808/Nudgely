// components/ActionGlyph.tsx

const PATHS = {
  play: <path d="M8 5.5v13l11-6.5z" />,
  pause: (
    <>
      <rect x="6.5" y="5.5" width="3.5" height="13" rx="1" />
      <rect x="14" y="5.5" width="3.5" height="13" rx="1" />
    </>
  ),
  stop: <rect x="6.5" y="6.5" width="11" height="11" rx="2" />,
} as const;

interface ActionGlyphProps {
  kind: keyof typeof PATHS;
}

/**
 * 메인 버튼 글자 왼쪽의 진한 민트 원 + ▶ / ⏸ / ■ (docs/design.md 5.3).
 * 버튼 안에서만 쓴다. 뜻은 버튼 글자가 전하므로 스크린리더에는 숨긴다.
 */
export default function ActionGlyph({ kind }: ActionGlyphProps) {
  return (
    <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-ink/10">
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        {PATHS[kind]}
      </svg>
    </span>
  );
}
