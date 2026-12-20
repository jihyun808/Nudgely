// pages/my/My.tsx
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchDailyFocus, fetchFocusSummary, fetchVerifiedFocus } from '@/api/focus';
import { fetchMyProfile, updateMyProfile } from '@/api/user';
import Skeleton from '@/components/Skeleton';
import ErrorRetry from '@/components/ErrorRetry';
import IconButton from '@/components/IconButton';
import PageHeader from '@/components/PageHeader';
import StatGrid from '@/components/StatGrid';
import { Button } from '@/components/ui/button';
import FocusHeatmap from '@/pages/my/components/FocusHeatmap';
import ProfileEditModal from '@/pages/my/components/ProfileEditModal';
import WeeklyFocusCard from '@/pages/my/components/WeeklyFocusCard';
import { useCachedQuery } from '@/lib/useCachedQuery';
import { useAuthStore } from '@/stores/authStore';
import { showToast } from '@/stores/toastStore';
import type { UpdateProfileInput } from '@/types/user';
import peanut from '@/assets/peanut.png';
import { formatDateKey } from '@/utils/date';

/**
 * 마이 (디자인 08).
 * 헤더(+설정) / 프로필 / 통계 세 칸 / 주간 집중 / 집중 잔디.
 */
interface FocusRecord {
  /** 가입일부터 오늘까지의 날짜별 집중 시간(초). 요약 카드와 히트맵이 함께 쓴다 */
  secondsByDate: Record<string, number>;
  /** 연속 달성일 (서버 계산) */
  streakDays: number;
  /** 카메라로 인증된 집중 횟수 */
  verifiedCount: number;
}

/** 누적 집중: 1시간 미만은 '40분', 넘으면 소수 한 자리 시간 '5.5시간' (디자인 08) */
function formatTotalFocus(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  return minutes < 60 ? `${minutes}분` : `${Number((minutes / 60).toFixed(1))}시간`;
}

/** 아직 못 받았을 때. 잔디는 빈 칸으로, 연속일은 0으로 그린다 */
const EMPTY_FOCUS: FocusRecord = { secondsByDate: {}, streakDays: 0, verifiedCount: 0 };

export default function My() {
  const navigate = useNavigate();
  // 프로필은 전역 상태에 두고 다른 화면과 함께 쓴다
  const profile = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  // 프로필은 스토어에 남아 있다. 있으면 스켈레톤 없이 바로 그리고 뒤에서 갱신한다
  const [isLoading, setIsLoading] = useState(!profile);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const joinedAt = profile?.createdAt;

  // 집중 기록은 한 번만 받아 요약 카드와 히트맵이 나눠 쓴다.
  // 캐시해 두지 않으면 탭을 옮길 때마다 잔디가 빈 칸에서 다시 그려진다
  const loadFocus = useCallback(async (): Promise<FocusRecord> => {
    // 가입일을 모르면 범위를 못 잡는다. 프로필이 도착하면 key 가 바뀌어 다시 받는다
    if (!joinedAt) return EMPTY_FOCUS;
    const [secondsByDate, summary, verified] = await Promise.all([
      fetchDailyFocus(formatDateKey(new Date(joinedAt)), formatDateKey(new Date())),
      fetchFocusSummary(),
      fetchVerifiedFocus(),
    ]);
    return { secondsByDate, streakDays: summary.streakDays, verifiedCount: verified.count };
  }, [joinedAt]);
  const {
    data: { secondsByDate, streakDays, verifiedCount },
  } = useCachedQuery(`my:focus:${joinedAt ?? ''}`, loadFocus, EMPTY_FOCUS);

  useEffect(() => {
    let isStale = false;
    fetchMyProfile()
      .then((data) => {
        if (isStale) return;
        setUser(data);
        setHasError(false);
      })
      .catch(() => {
        // 이미 보여줄 프로필이 있으면 화면을 비우지 않는다. 잠깐 끊긴 것일 수 있다
        if (!isStale && !useAuthStore.getState().user) setHasError(true);
      })
      .finally(() => {
        if (!isStale) setIsLoading(false);
      });
    return () => {
      isStale = true;
    };
  }, [reloadKey, setUser]);

  const handleRetry = () => {
    setIsLoading(true);
    setHasError(false);
    setReloadKey((key) => key + 1);
  };

  const handleSaveProfile = async (input: UpdateProfileInput) => {
    setUser(await updateMyProfile(input));
    showToast('프로필을 저장했어요', { variant: 'success' });
  };

  const joinedLabel = joinedAt
    ? `${new Date(joinedAt).getMonth() + 1}월 ${new Date(joinedAt).getDate()}일부터 함께하는 중`
    : undefined;

  return (
    <div>
      <PageHeader
        title="마이"
        action={
          <IconButton label="설정" onClick={() => navigate('/settings')}>
            {/* 설정 슬라이더 아이콘 (디자인 08) */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              className="h-6 w-6"
            >
              <path d="M4 8h9M17 8h3M4 16h3M11 16h9" />
              <circle cx="15" cy="8" r="2" />
              <circle cx="9" cy="16" r="2" />
            </svg>
          </IconButton>
        }
      />

      {isLoading ? (
        <div className="mt-6 space-y-4">
          <Skeleton className="h-16" />
          <Skeleton className="h-28" />
        </div>
      ) : hasError || !profile ? (
        <ErrorRetry message="프로필을 불러오지 못했어요" onRetry={handleRetry} />
      ) : (
        <>
          {/* 프로필: 사진(없으면 땅콩 캐릭터) · 닉네임 · 함께한 날 · 편집 */}
          <section className="mt-6 flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-2">
              {profile.imageUrl ? (
                <img src={profile.imageUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <img src={peanut} alt="" className="h-12 w-12" />
              )}
            </span>

            <div className="min-w-0 flex-1">
              <p className="truncate text-title font-bold">{profile.nickname}</p>
              {joinedLabel && (
                <p className="mt-0.5 truncate text-body text-muted-foreground">{joinedLabel}</p>
              )}
            </div>

            <Button variant="secondary" size="sm" onClick={() => setIsEditOpen(true)}>
              프로필 편집
            </Button>
          </section>

          <div className="mt-6">
            <StatGrid
              stats={[
                { label: '연속 달성', value: `${streakDays}일` },
                {
                  label: '누적 집중',
                  value: formatTotalFocus(Object.values(secondsByDate).reduce((a, b) => a + b, 0)),
                },
                { label: '인증 완료', value: `${verifiedCount}회` },
              ]}
            />
          </div>

          <div className="mt-8">
            <WeeklyFocusCard />
          </div>

          <div className="mt-8">
            <FocusHeatmap joinedAt={profile.createdAt} secondsByDate={secondsByDate} />
          </div>
        </>
      )}

      {isEditOpen && profile && (
        <ProfileEditModal
          profile={profile}
          onClose={() => setIsEditOpen(false)}
          onSave={handleSaveProfile}
        />
      )}
    </div>
  );
}
