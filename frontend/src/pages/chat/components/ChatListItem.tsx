// pages/chat/components/ChatListItem.tsx
import ChatAvatar from '@/components/ChatAvatar';
import type { Goal } from '@/types/goal';
import { formatChatTime } from '@/utils/date';

interface ChatListItemProps {
  goal: Goal;
  onClick?: (goal: Goal) => void;
}

/**
 * 채팅 목록의 한 줄 (목표 하나 = 채팅방 하나, 디자인 02).
 * 목표 색 테두리 아바타 + 이름/최근 메시지 + 최근 시각/안 읽은 개수(Ink 배지).
 */
export default function ChatListItem({ goal, onClick }: ChatListItemProps) {
  const { name, imageUrl, color, lastMessage, lastMessageAt, unreadCount } = goal;
  const hasUnread = unreadCount > 0;

  return (
    <button
      type="button"
      onClick={() => onClick?.(goal)}
      className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors active:bg-gray-1"
    >
      <ChatAvatar name={name} imageUrl={imageUrl} color={color} size="lg" />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-button font-bold">{name}</p>
          <span className="shrink-0 text-caption text-muted-foreground">
            {formatChatTime(lastMessageAt)}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="truncate text-body text-muted-foreground">{lastMessage}</p>
          {hasUnread && (
            <span className="flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-ink px-1.5 text-tag font-bold text-background">
              {unreadCount > 99 ? '99+' : unreadCount}
              <span className="sr-only">개의 새 메시지</span>
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
