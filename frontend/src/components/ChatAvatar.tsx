// components/ChatAvatar.tsx
import { cn } from '@/lib/utils';
import { goalColor } from '@/utils/goalColor';

const SIZE_CLASS = {
  sm: 'h-8 w-8 text-tag',
  md: 'h-12 w-12 text-caption',
  lg: 'h-16 w-16 text-body',
} as const;

interface ChatAvatarProps {
  /** 아바타에 표시할 이름 (이미지가 없을 때 앞 두 글자를 쓴다) */
  name: string;
  imageUrl?: string;
  /** 목표 색 번호. 있으면 그 색 테두리를 두른다 (채팅 목록·채팅방 헤더) */
  color?: number;
  /** sm: 말풍선 옆, md: 채팅방 헤더, lg: 채팅 목록 */
  size?: keyof typeof SIZE_CLASS;
  className?: string;
}

/**
 * 채팅 목록·채팅방·말풍선에서 함께 쓰는 프로필 아바타 (디자인 02·03).
 * 사진이 없으면 Gray 2 원 안에 이름 앞 두 글자를 Sub 색으로 넣는다.
 */
export default function ChatAvatar({
  name,
  imageUrl,
  color,
  size = 'md',
  className,
}: ChatAvatarProps) {
  const ring = color !== undefined && 'border-[3px]';
  const ringStyle = color !== undefined ? { borderColor: goalColor(color) } : undefined;

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt=""
        style={ringStyle}
        className={cn('shrink-0 rounded-full object-cover', SIZE_CLASS[size], ring, className)}
      />
    );
  }

  return (
    <span
      aria-hidden
      style={ringStyle}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-gray-2 font-bold text-muted-foreground',
        SIZE_CLASS[size],
        ring,
        className,
      )}
    >
      {name.slice(0, 2)}
    </span>
  );
}
