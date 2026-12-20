// pages/verify/Verify.tsx
import { useEffect, useState } from 'react';
import ActionGlyph from '@/components/ActionGlyph';
import FixedBottomAction from '@/components/FixedBottomAction';
import Modal from '@/components/Modal';
import { Button } from '@/components/ui/button';
import FocusGoalPicker from '@/pages/focus/components/FocusGoalPicker';
import ConsentModal from '@/pages/verify/components/ConsentModal';
import { useCameraVerify } from '@/pages/verify/useCameraVerify';
import { formatClock } from '@/utils/time';

/** 동의 창에서 '다시 보지 않기' 를 골랐는지 */
const SKIP_CONSENT_KEY = 'nudgely.verify.skipConsent';

function readSkipConsent(): boolean {
  try {
    return localStorage.getItem(SKIP_CONSENT_KEY) === '1';
  } catch {
    // 사파리 비공개 모드 등 저장소를 막아둔 환경
    return false;
  }
}

function storeSkipConsent(): void {
  try {
    localStorage.setItem(SKIP_CONSENT_KEY, '1');
  } catch {
    // 못 적으면 다음에 한 번 더 물어볼 뿐이다
  }
}

interface CameraVerifyProps {
  /** 카메라가 켜져 있는지 알린다. 켜진 동안 집중 탭이 타이머로 못 넘어가게 잠근다 */
  onLiveChange?: (isLive: boolean) => void;
}

/** 카메라 집중 인증 (디자인 05). 집중 탭 안에서 '카메라' 를 고르면 보인다 */
export default function CameraVerify({ onLiveChange }: CameraVerifyProps) {
  const [goalId, setGoalId] = useState<string>();
  const [isConsentOpen, setIsConsentOpen] = useState(false);
  const {
    videoRef,
    phase,
    seconds,
    isScored,
    isCalibrating,
    notice,
    wasInterrupted,
    dismissInterrupted,
    session,
    error,
    start,
    stop,
  } = useCameraVerify(goalId);

  const isLive = phase === 'running' || phase === 'preparing';

  useEffect(() => {
    onLiveChange?.(isLive);
  }, [isLive, onLiveChange]);

  return (
    <div>
      <FocusGoalPicker value={goalId} onChange={setGoalId} disabled={isLive} className="mt-6" />

      {error && (
        <p role="alert" className="mt-3 text-center text-caption text-destructive">
          {error}
        </p>
      )}

      {/* 카메라 카드: 꺼져 있을 때는 짙은 그라데이션, 켜지면 영상이 덮는다 */}
      <div className="relative mt-4 overflow-hidden rounded-card bg-gradient-to-b from-sub to-ink">
        <video
          ref={videoRef}
          muted
          playsInline
          // 거울처럼 보여야 자기 모습으로 읽힌다
          className="aspect-[4/5] w-full scale-x-[-1] object-cover"
        />

        {phase === 'running' && (
          <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-alert" />
            <span className="text-caption font-bold text-background">인증 중</span>
          </div>
        )}

        {phase === 'running' && (isCalibrating || notice) && (
          <div className="absolute top-4 right-4 rounded-full bg-ink/70 px-3 py-1.5 text-caption font-bold text-background backdrop-blur-sm">
            {isCalibrating ? '자세를 익히는 중' : notice}
          </div>
        )}

        {!isLive && (
          <div className="absolute inset-0 flex items-center justify-center text-body text-background/70">
            시작하면 카메라가 켜져요
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-5 pt-10 pb-5">
          {/* 카메라 위 타이머만 글자 크기 예외 (시안 05) */}
          <p className="text-[2.5rem] leading-none font-bold tracking-[-0.02em] text-background tabular-nums">
            {formatClock(seconds)}
          </p>

          {phase === 'running' && (
            <div className="mt-3 flex gap-5 text-caption text-background/70">
              <span>
                집중 점수{' '}
                <span className="font-bold text-background">
                  {session && isScored ? `${session.focusScore}%` : '—'}
                </span>
              </span>
              <span>
                자리 비움{' '}
                <span className="font-bold text-background">{session?.awayCount ?? 0}회</span>
              </span>
            </div>
          )}
        </div>
      </div>

      <FixedBottomAction>
        {phase === 'running' ? (
          <Button size="lg" className="w-full" onClick={() => void stop()}>
            <ActionGlyph kind="stop" />
            집중 끝내기
          </Button>
        ) : (
          <Button
            size="lg"
            className="w-full"
            disabled={phase === 'preparing'}
            onClick={() => (readSkipConsent() ? void start() : setIsConsentOpen(true))}
          >
            {phase !== 'preparing' && <ActionGlyph kind="play" />}
            {phase === 'preparing' ? '카메라 켜는 중...' : '집중 시작하기'}
          </Button>
        )}
      </FixedBottomAction>

      {wasInterrupted && (
        <Modal title="기록이 멈췄어요" onClose={dismissInterrupted}>
          <p className="mt-2 text-body text-muted-foreground">
            기록 중 10초 이상 앱을 종료해서 기록이 중단됐어요.
          </p>
          <Button className="mt-5 w-full" onClick={dismissInterrupted}>
            알겠어요
          </Button>
        </Modal>
      )}

      {isConsentOpen && (
        <ConsentModal
          onClose={() => setIsConsentOpen(false)}
          onAgree={(skipNext) => {
            if (skipNext) storeSkipConsent();
            setIsConsentOpen(false);
            void start();
          }}
        />
      )}
    </div>
  );
}
