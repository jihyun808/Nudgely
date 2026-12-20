// pages/focus/components/FocusControls.tsx
import ActionGlyph from '@/components/ActionGlyph';
import FixedBottomAction from '@/components/FixedBottomAction';
import { Button } from '@/components/ui/button';

interface FocusControlsProps {
  isRunning: boolean;
  /** 0보다 크면 '종료'로 기록을 남길 수 있다 */
  elapsedSeconds: number;
  onStart: () => void;
  onPause: () => void;
  onFinish: () => void;
}

/**
 * 타이머 조작 버튼. 탭바 위에 고정된다 (디자인 04).
 * 시작 전: ▶ 집중 시작하기 / 도는 중: 종료 + ⏸ 일시정지 / 멈춤: 종료 + ▶ 이어서 하기.
 * 종료는 좁은 보조 버튼, 지금 할 수 있는 다음 동작이 넓은 메인 버튼이다.
 */
export default function FocusControls({
  isRunning,
  elapsedSeconds,
  onStart,
  onPause,
  onFinish,
}: FocusControlsProps) {
  const hasStarted = elapsedSeconds > 0;

  return (
    <FixedBottomAction>
      {hasStarted && (
        <Button variant="secondary" size="lg" className="w-28 shrink-0" onClick={onFinish}>
          종료
        </Button>
      )}
      {isRunning ? (
        <Button size="lg" className="flex-1" onClick={onPause}>
          <ActionGlyph kind="pause" />
          일시정지
        </Button>
      ) : (
        <Button size="lg" className="flex-1" onClick={onStart}>
          <ActionGlyph kind="play" />
          {hasStarted ? '이어서 하기' : '집중 시작하기'}
        </Button>
      )}
    </FixedBottomAction>
  );
}
