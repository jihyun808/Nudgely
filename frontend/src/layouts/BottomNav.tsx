// layouts/BottomNav.tsx
import { NavLink, useLocation } from 'react-router-dom';
import type { ComponentType, SVGProps } from 'react';
import { TAB_PATHS } from '@/layouts/tabPaths';
import { cn } from '@/lib/utils';

/**
 * 하단 탭바(바텀시트).
 * 홈 / 채팅 / 집중 / 기록 / 마이 다섯 개의 탭을 오간다.
 * 선택된 탭은 아이콘 + 굵은 라벨이 Ink 이고 칸 위에 민트(primary) 막대가 붙는다.
 * 나머지는 Off 색 (docs/design.md 5.2). 막대는 하나라서 탭을 옮기면 옆으로 미끄러져 간다.
 */

type IconProps = SVGProps<SVGSVGElement>;

const HomeIcon = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V21h14V9.5" />
  </svg>
);

const ChatIcon = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z" />
  </svg>
);

const RecordIcon = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M3 9h18M8 2v4M16 2v4" />
  </svg>
);

const FocusIcon = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const UserIcon = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
  </svg>
);

const TABS: { to: string; label: string; Icon: ComponentType<IconProps> }[] = [
  { to: '/home', label: '홈', Icon: HomeIcon },
  { to: '/chat', label: '채팅', Icon: ChatIcon },
  { to: '/focus', label: '집중', Icon: FocusIcon },
  { to: '/record', label: '기록', Icon: RecordIcon },
  { to: '/my', label: '마이', Icon: UserIcon },
];

export default function BottomNav() {
  const activeIndex = TAB_PATHS.indexOf(useLocation().pathname);

  return (
    // pb: iOS 홈 인디케이터에 탭이 가리지 않도록 안전 영역만큼 아래를 띄운다
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-gray-3 bg-background pb-[env(safe-area-inset-bottom)]">
      <ul className="relative mx-auto flex max-w-md">
        {activeIndex >= 0 && (
          // 칸 하나 폭으로 움직이고, 막대(40×4)는 그 칸 가운데에 둔다
          <span
            aria-hidden
            className="absolute top-0 left-0 transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{
              width: `${100 / TABS.length}%`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          >
            <span className="mx-auto block h-1 w-10 rounded-full bg-primary" />
          </span>
        )}
        {TABS.map(({ to, label, Icon }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              className="flex flex-col items-center gap-1 pt-2.5 pb-2 text-off [&.active]:text-foreground"
            >
              {({ isActive }) => (
                <>
                  {/* 선택된 탭은 선을 조금 굵게 (1.9 → 2.2) */}
                  <Icon className="h-6 w-6" strokeWidth={isActive ? 2.2 : 1.9} />
                  <span className={cn('text-tag', isActive ? 'font-bold' : 'font-medium')}>
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
