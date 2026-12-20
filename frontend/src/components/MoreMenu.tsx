// components/MoreMenu.tsx
import { useEffect, useRef, useState } from 'react';
import IconButton from '@/components/IconButton';

interface MoreMenuItem {
  label: string;
  onSelect: () => void;
}

interface MoreMenuProps {
  items: MoreMenuItem[];
  /** 스크린리더용 버튼 이름 */
  label?: string;
}

/**
 * 헤더 오른쪽 ⋮ 버튼 + 아래로 펼쳐지는 메뉴 (디자인 03 채팅방 헤더).
 * 바깥을 누르거나 ESC 를 누르면 닫힌다. 항목을 고르면 닫고 그 동작을 한다.
 */
export default function MoreMenu({ items, label = '더보기' }: MoreMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <IconButton
        label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
          <circle cx="12" cy="5.5" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="12" cy="18.5" r="1.8" />
        </svg>
      </IconButton>

      {isOpen && (
        <ul
          role="menu"
          className="absolute top-full right-0 z-30 mt-2 min-w-36 overflow-hidden rounded-xl border border-line bg-background py-1 shadow-lg"
        >
          {items.map((item) => (
            <li key={item.label} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setIsOpen(false);
                  item.onSelect();
                }}
                className="w-full px-4 py-3 text-left text-body font-medium transition-colors active:bg-gray-1"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
