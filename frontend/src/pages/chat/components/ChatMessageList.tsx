// pages/chat/components/ChatMessageList.tsx
import { useMemo, type RefObject } from 'react';
import ChatActionCard from '@/pages/chat/components/ChatActionCard';
import ChatDateDivider from '@/pages/chat/components/ChatDateDivider';
import ChatMessageBubble from '@/pages/chat/components/ChatMessageBubble';
import QuickReplyChips from '@/pages/chat/components/QuickReplyChips';
import type { ChatMessage } from '@/types/chat';
import type { GoalDetail } from '@/types/goal';
import { isSameDay, isSameMinute } from '@/utils/date';

interface ChatMessageListProps {
  messages: ChatMessage[];
  goal: GoalDetail;
  isReplying: boolean;
  isLoadingOlder: boolean;
  listRef: RefObject<HTMLDivElement | null>;
  bottomRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
  onRetry: (message: ChatMessage) => void;
  onOpenImage: (src: string, name: string) => void;
  /** 보기 칩을 눌렀을 때. 그 글자를 그대로 보낸다 */
  onPickReply: (reply: string) => void;
  /** 전송·답 대기 중에는 보기도 누를 수 없다 */
  isInputLocked: boolean;
}

/**
 * 말풍선 목록.
 * 날짜가 바뀌면 구분선을 넣고, 같은 사람이 연달아 보내면 이름·아바타를 첫 줄에만 보여준다.
 * 같은 분(分)에 이어진 메시지는 마지막 줄에만 시각을 적는다.
 */
export default function ChatMessageList({
  messages,
  goal,
  isReplying,
  isLoadingOlder,
  listRef,
  bottomRef,
  onScroll,
  onRetry,
  onOpenImage,
  onPickReply,
  isInputLocked,
}: ChatMessageListProps) {
  const items = useMemo(
    () =>
      messages.map((message, index) => {
        const prev = messages[index - 1];
        const next = messages[index + 1];
        const isNewDay = !prev || !isSameDay(prev.createdAt, message.createdAt);
        return {
          message,
          showDateDivider: isNewDay,
          showSender: isNewDay || prev.role !== message.role,
          showTime:
            !next || next.role !== message.role || !isSameMinute(message.createdAt, next.createdAt),
        };
      }),
    [messages],
  );

  return (
    <div
      ref={listRef}
      onScroll={onScroll}
      className="scroll-touch flex-1 space-y-2 overflow-y-auto bg-background px-5 py-3"
    >
      {isLoadingOlder && (
        <p className="py-2 text-center text-caption text-muted-foreground">
          이전 대화를 불러오는 중...
        </p>
      )}

      {items.length === 0 && !isReplying && (
        <p className="mt-20 text-center text-body text-muted-foreground">
          첫 메시지를 보내 대화를 시작해보세요
        </p>
      )}

      {items.map(({ message, showDateDivider, showSender, showTime }) => (
        <div key={message.id} className="space-y-2">
          {showDateDivider && <ChatDateDivider date={message.createdAt} />}
          <ChatMessageBubble
            message={message}
            senderName={goal.name}
            senderImageUrl={goal.imageUrl}
            showSender={showSender}
            showTime={showTime}
            onRetry={onRetry}
            onOpenImage={onOpenImage}
          />
          {/* AI 가 이 답에서 실제로 바꾼 것. 말풍선과 같은 줄(아바타 자리만큼 띄움) */}
          {message.actions?.map((action, index) => (
            <div key={`${action.kind}-${index}`} className="pl-10">
              <ChatActionCard action={action} goalColor={goal.color} />
            </div>
          ))}
          {message.quickReplies && (
            <QuickReplyChips
              replies={message.quickReplies}
              picked={message.pickedReply}
              onPick={onPickReply}
              disabled={isInputLocked}
            />
          )}
        </div>
      ))}

      {isReplying && (
        <p className="pl-10 text-caption text-muted-foreground" aria-live="polite">
          {goal.name}님이 입력 중...
        </p>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
