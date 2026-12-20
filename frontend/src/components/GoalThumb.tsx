// components/GoalThumb.tsx

interface GoalThumbProps {
  /** 사진이 없을 때 앞 두 글자를 쓴다 */
  name: string;
  imageUrl?: string;
}

/**
 * 목표 사진 칸: Gray 2 · 모서리 12 · 40px (디자인 01 목표 카드, 04 집중할 목표).
 * 사진이 없으면 채팅방 이름 앞 두 글자를 Sub 색으로.
 */
export default function GoalThumb({ name, imageUrl }: GoalThumbProps) {
  return (
    <span
      aria-hidden
      className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-2 text-caption font-bold text-muted-foreground"
    >
      {imageUrl ? (
        <img src={imageUrl} alt="" className="h-full w-full object-cover" />
      ) : (
        name.slice(0, 2)
      )}
    </span>
  );
}
