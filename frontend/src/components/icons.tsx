// components/icons.tsx
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * 선 아이콘 공통 틀 (docs/design.md 4): 24 viewBox, 끝 둥글게, 기본 선 굵기 1.9.
 * 크기·색은 className 으로 준다. 뜻은 버튼 이름이 전하므로 스크린리더에는 숨긴다.
 */
function LineIcon({ strokeWidth = 1.9, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

/** ✓ 체크. 채운 원·칸 위에 올라가는 일이 많아 기본 선을 굵게(2.6) 둔다 */
export function CheckIcon({ strokeWidth = 2.6, ...props }: IconProps) {
  return (
    <LineIcon strokeWidth={strokeWidth} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </LineIcon>
  );
}

/** + 추가 */
export function PlusIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M12 5v14M5 12h14" />
    </LineIcon>
  );
}

/** < 뒤로 · 이전 */
export function ChevronLeftIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="m15 18-6-6 6-6" />
    </LineIcon>
  );
}

/** > 들어가기 · 다음 */
export function ChevronRightIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="m9 6 6 6-6 6" />
    </LineIcon>
  );
}
