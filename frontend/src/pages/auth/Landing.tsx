import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';
import { Button } from '@/components/ui/button';
import { isSocialLoginReady, startSocialLogin } from '@/lib/oauth';
import { showToast } from '@/stores/toastStore';
import type { AuthProvider } from '@/types/auth';

export default function Landing() {
  /** 키가 설정돼 있으면 제공자 로그인 페이지로, 없으면 안내만 한다 */
  const handleSocialLogin = (provider: AuthProvider) => {
    if (!isSocialLoginReady(provider)) {
      showToast('소셜 로그인은 준비 중이에요', { variant: 'info' });
      return;
    }
    startSocialLogin(provider);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#a8c5f0] to-[#d9e4f5]">
      {/* 위쪽 그라데이션이 드러나는 영역 */}
      <div className="h-40 shrink-0" aria-hidden />

      {/* 그 아래로 이어지는 둥근 흰색 시트 */}
      <div className="flex-1 rounded-t-[2rem] bg-background px-6 pt-14 pb-10">
        <div className="text-center">
          {/* 흰 바탕에는 그라데이션 로고를 쓴다(민트 단색은 대비가 약하다) */}
          <img src={logo} alt="Nudgely" className="mx-auto mb-8 h-12 w-auto" />
          <h1 className="text-2xl font-bold">이제는 공부도 AI와 함께!</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            밀착형 AI Buddy와
            <br />
            모든 습관을 똑똑하게 관리하세요.
          </p>
        </div>

        <div className="mt-20 flex flex-col gap-3">
          <Button variant="kakao" size="lg" onClick={() => handleSocialLogin('kakao')}>
            카카오로 시작하기
          </Button>
          <Button variant="outline" size="lg" onClick={() => handleSocialLogin('google')}>
            구글로 시작하기
          </Button>
        </div>

        <div className="my-8 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          또는
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="flex items-center justify-center gap-4 text-sm">
          <Link to="/signup">이메일로 회원가입</Link>
          <span className="h-4 w-px bg-border" />
          <Link to="/signin">이메일로 로그인</Link>
        </div>
      </div>
    </div>
  );
}
