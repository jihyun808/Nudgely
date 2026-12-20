// pages/chat/components/ChatInputBar.tsx
import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import IconButton from '@/components/IconButton';
import { MESSAGE_MAX_LENGTH } from '@/types/chat';
import { ATTACHMENT_ACCEPT, validateAttachmentFile } from '@/utils/file';

/** 입력창이 늘어날 수 있는 최대 높이(px) */
const MAX_TEXTAREA_HEIGHT = 120;

/** 쓰다 만 메시지를 방별로 보관하는 키 앞머리 */
const DRAFT_KEY = 'nudgely.chatDraft.';

/**
 * 쓰다 만 메시지 읽기/쓰기.
 *
 * 모아보기·목표 설정에 들렀다 오면 입력 바가 언마운트돼 쓰던 글이 사라졌다.
 * sessionStorage 라 탭을 닫으면 정리되고, 방마다 키가 달라 여러 방을 오가도
 * 각자 유지된다. 비공개 모드처럼 저장소가 막힌 환경에서는 조용히 포기한다.
 */
function readDraft(goalId: string): string {
  try {
    return sessionStorage.getItem(DRAFT_KEY + goalId) ?? '';
  } catch {
    return '';
  }
}

function writeDraft(goalId: string, value: string): void {
  try {
    if (value) sessionStorage.setItem(DRAFT_KEY + goalId, value);
    else sessionStorage.removeItem(DRAFT_KEY + goalId);
  } catch {
    // 저장은 못 해도 이번 화면에서는 상태로 유지된다
  }
}

interface ChatInputBarProps {
  /** 쓰다 만 메시지를 방별로 보관하기 위한 키 */
  goalId: string;
  onSend: (content: string) => void;
  onAttach: (file: File) => void;
  /** 전송 중 등으로 입력을 막을 때 */
  disabled?: boolean;
}

/**
 * 채팅방 하단 입력 바.
 * 파일 첨부 버튼 → 메시지 입력 → 보내기 버튼 순서로 배치한다.
 * 첨부는 JPG·PNG·PDF·TXT만 받는다.
 * 컴퓨터에서는 Enter로 전송하고 Shift+Enter로 줄바꿈한다.
 * 폰에서는 Enter가 줄바꿈이고 전송은 보내기 버튼으로만 한다. 폰 키보드에는
 * Shift+Enter 가 없어서, Enter 로 보내면 줄을 바꿀 방법이 없다.
 */
/** 손가락으로 쓰는 기기(폰·태블릿). 키보드가 화면 키보드다 */
const isTouchDevice = () => window.matchMedia('(pointer: coarse)').matches;

export default function ChatInputBar({ goalId, onSend, onAttach, disabled }: ChatInputBarProps) {
  const [content, setContent] = useState(() => readDraft(goalId));
  const [fileError, setFileError] = useState<string>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = content.trim().length > 0 && !disabled;

  const resizeTextarea = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
  };

  // 꺼내 온 글이 여러 줄이면 입력창도 그만큼 늘려 둔다.
  // (방을 옮기면 ChatDetail 이 key 로 이 컴포넌트를 새로 만들므로 처음 한 번이면 된다)
  useEffect(resizeTextarea, []);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    writeDraft(goalId, e.target.value);
    resizeTextarea();
  };

  const handleSend = () => {
    if (!canSend) return;
    onSend(content.trim());
    setContent('');
    writeDraft(goalId, '');
    // 전송 후 한 줄 높이로 되돌린다
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // 한글 입력 조합 중 Enter는 전송하지 않는다
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
    if (isTouchDevice()) return; // 폰에서는 줄바꿈
    e.preventDefault();
    handleSend();
  };

  const handlePickFile = (file: File | undefined) => {
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (!file) return;

    const error = validateAttachmentFile(file);
    setFileError(error ?? undefined);
    if (error) return;

    onAttach(file);
  };

  return (
    // pb: 입력창이 iOS 홈 인디케이터에 걸치지 않게 안전 영역만큼 띄운다
    <footer className="pb-safe shrink-0 border-t border-line bg-background px-5 pt-3">
      {fileError && (
        <p role="alert" className="mb-1.5 px-1 text-caption text-destructive">
          {fileError}
        </p>
      )}

      <div className="flex items-end gap-2">
        <IconButton
          label="파일 첨부"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            className="h-6 w-6"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </IconButton>
        <input
          ref={fileInputRef}
          type="file"
          accept={ATTACHMENT_ACCEPT}
          className="hidden"
          onChange={(e) => handlePickFile(e.target.files?.[0])}
        />

        <textarea
          ref={textareaRef}
          rows={1}
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          maxLength={MESSAGE_MAX_LENGTH}
          // 폰 키보드의 Enter 자리에 '보내기' 대신 줄바꿈 키가 보이게 한다
          enterKeyHint="enter"
          placeholder="메시지를 입력하세요"
          aria-label="메시지 입력"
          className="max-h-30 min-h-11 flex-1 resize-none rounded-3xl bg-gray-2 px-5 py-2.5 text-body placeholder:text-off focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={!canSend}
          aria-label="메시지 보내기"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors active:bg-primary/85 disabled:opacity-40"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
