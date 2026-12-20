// pages/chat/components/ChatListItemSkeleton.tsx

/**
 * 채팅방 목록 로딩 중 자리를 잡아두는 뼈대 UI.
 * ChatListItem과 같은 높이/여백을 써서 로딩이 끝날 때 레이아웃이 튀지 않게 한다.
 */
export default function ChatListItemSkeleton() {
  return (
    <div className="flex animate-pulse items-center gap-4 px-5 py-4">
      <div className="h-16 w-16 shrink-0 rounded-full bg-gray-2" />
      <div className="flex-1 space-y-2.5">
        <div className="h-4 w-24 rounded bg-gray-2" />
        <div className="h-3.5 w-40 rounded bg-gray-2" />
      </div>
      <div className="h-3 w-10 shrink-0 rounded bg-gray-2" />
    </div>
  );
}
