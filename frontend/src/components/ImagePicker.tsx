// components/ImagePicker.tsx
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { showToast } from '@/stores/toastStore';
import { validateImageFile } from '@/utils/image';

interface ImagePickerProps {
  /** 현재 선택된 이미지 (data URL 또는 서버 URL) */
  imageUrl?: string;
  onChange: (imageUrl?: string) => void;
  /** 스크린리더용 버튼 설명 */
  label: string;
  /** 있으면 원 오른쪽에 이 글을 두는 가로 배치 (디자인 10 '사진 (선택)') */
  caption?: string;
}

/**
 * 원형 이미지 선택기 (채팅방 사진, 프로필 사진에서 함께 쓴다).
 * 고른 파일은 용량·형식·실제 바이트까지 검사한 뒤 미리보기로 보여준다.
 */
export default function ImagePicker({ imageUrl, onChange, label, caption }: ImagePickerProps) {
  const [error, setError] = useState<string>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePick = async (file: File | undefined) => {
    // 같은 파일을 다시 선택해도 onChange가 뜨도록 input 값을 비워둔다
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (!file) return;

    const validationError = await validateImageFile(file);
    setError(validationError ?? undefined);
    if (validationError) {
      onChange(undefined);
      return;
    }

    // 서버 연동 전이므로 미리보기용 data URL로만 들고 있는다
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.onerror = () => {
      setError('사진을 읽지 못했어요. 다시 시도해주세요.');
      showToast('사진을 불러오지 못했어요', { variant: 'warning' });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={caption ? 'flex flex-col gap-2' : 'flex flex-col items-center gap-2'}>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          aria-label={label}
          className={cn(
            'shrink-0 overflow-hidden rounded-full bg-gray-2',
            caption ? 'h-14 w-14' : 'h-20 w-20',
          )}
        >
          {imageUrl ? (
            <img src={imageUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-muted-foreground">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.9}
                strokeLinecap="round"
                className="h-6 w-6"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          )}
        </button>
        {caption && <span className="text-body text-muted-foreground">{caption}</span>}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="hidden"
        onChange={(e) => void handlePick(e.target.files?.[0])}
      />

      {error && (
        <p role="alert" className="text-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
