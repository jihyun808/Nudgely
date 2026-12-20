// pages/chat/components/ChatMessageBubble.tsx
import ChatAvatar from '@/components/ChatAvatar';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/types/chat';
import { formatMessageTime } from '@/utils/date';
import { isImageFile } from '@/utils/file';

interface ChatMessageBubbleProps {
  message: ChatMessage;
  /** 상대(AI) 이름. 말풍선 위에 표시한다 */
  senderName: string;
  senderImageUrl?: string;
  /** 연속 메시지의 첫 번째일 때만 이름·아바타를 보여준다 */
  showSender?: boolean;
  /** 같은 분(分)에 이어진 메시지 중 마지막에만 시각을 보여준다 */
  showTime?: boolean;
  /** 전송 실패한 메시지 재시도 */
  onRetry?: (message: ChatMessage) => void;
  /** 사진을 눌렀을 때 크게 보기 */
  onOpenImage?: (src: string, name: string) => void;
}

/**
 * 파일 첨부 말풍선 내용. 아이콘 가독성 때문에 보낸 쪽과 무관하게 흰 카드로 그린다.
 *
 * 오른쪽 끝에 다운로드 버튼을 둔다(카카오톡과 같은 자리). 아직 올라가는 중이라
 * 서버 url 이 없으면 버튼을 그리지 않는다.
 */
function FileContent({ name, caption, url }: { name: string; caption?: string; url?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-foreground">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M14 3v5h5" />
          <path d="M19 8v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7Z" />
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground">{name}</span>
        {caption && <span className="block truncate text-xs text-muted-foreground">{caption}</span>}
      </span>

      {url && (
        <a
          href={url}
          download={name}
          target="_blank"
          rel="noreferrer"
          aria-label={`${name} 내려받기`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors active:bg-muted-foreground/10"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="h-4 w-4"
          >
            <path d="M12 3v12" />
            <path d="m7 11 5 5 5-5" />
            <path d="M5 21h14" />
          </svg>
        </a>
      )}
    </span>
  );
}

/**
 * 채팅 말풍선.
 * 내 메시지는 오른쪽 + 브랜드 색, 상대(AI) 메시지는 왼쪽 + 흰색.
 * 시각은 카카오톡처럼 말풍선 바깥쪽(내 것은 왼쪽, 상대 것은 오른쪽) 아래에 붙는다.
 */
export default function ChatMessageBubble({
  message,
  senderName,
  senderImageUrl,
  showSender = true,
  showTime = true,
  onRetry,
  onOpenImage,
}: ChatMessageBubbleProps) {
  const { role, content, createdAt, file, status } = message;
  const isMine = role === 'user';
  const isFailed = status === 'failed';
  /** 사진 첨부는 말풍선 대신 썸네일로 보여준다 */
  const imageUrl = file && file.url && isImageFile(file.name) ? file.url : undefined;

  const timeLabel = (
    <span className="shrink-0 pb-0.5 text-[11px] leading-none text-muted-foreground">
      {status === 'sending' ? '전송 중' : showTime ? formatMessageTime(createdAt) : ''}
    </span>
  );

  const bubble = imageUrl ? (
    <button
      type="button"
      onClick={() => onOpenImage?.(imageUrl, file!.name)}
      className={cn(
        'max-w-full overflow-hidden rounded-2xl border border-border bg-background',
        status === 'sending' && 'opacity-60',
      )}
    >
      <img
        src={imageUrl}
        alt={file!.name}
        // 가로는 말풍선 폭에 맞추고, 세로가 너무 길면 잘라 균형을 맞춘다
        className="max-h-72 w-full object-cover"
      />
    </button>
  ) : (
    <div
      // 앱에서는 글자 선택을 전역으로 막아 뒀다. 말풍선은 예외 — 복사할 수 있어야 한다
      data-selectable
      className={cn(
        'max-w-full rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed break-words whitespace-pre-wrap',
        // 파일 카드는 양쪽 모두 흰 배경, 일반 텍스트는 내 것만 브랜드 색
        file || !isMine
          ? 'border border-border bg-background text-foreground'
          : 'bg-primary text-primary-foreground',
        status === 'sending' && 'opacity-60',
        isFailed && 'opacity-60',
      )}
    >
      {file ? <FileContent name={file.name} caption={file.caption} url={file.url} /> : content}
    </div>
  );

  return (
    <div className={cn('flex gap-2', isMine ? 'justify-end' : 'items-start')}>
      {!isMine &&
        (showSender ? (
          <ChatAvatar name={senderName} imageUrl={senderImageUrl} size="sm" className="mt-5" />
        ) : (
          // 연속 메시지는 아바타 자리만 비워 왼쪽 정렬을 유지한다
          <span aria-hidden className="h-8 w-8 shrink-0" />
        ))}

      <div className={cn('flex max-w-[78%] flex-col', isMine ? 'items-end' : 'items-start')}>
        {!isMine && showSender && (
          <span className="mb-1 text-xs text-muted-foreground">{senderName}</span>
        )}
        <div className="flex max-w-full items-end gap-1.5">
          {isMine && timeLabel}
          {bubble}
          {!isMine && timeLabel}
        </div>
        {isFailed && (
          <button
            type="button"
            onClick={() => onRetry?.(message)}
            className="mt-1 text-[11px] text-destructive underline"
          >
            전송 실패 · 다시 시도
          </button>
        )}
      </div>
    </div>
  );
}
