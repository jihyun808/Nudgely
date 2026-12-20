// components/BackButton.tsx
import { useNavigate } from 'react-router-dom';
import IconButton from '@/components/IconButton';

/** 로그인·회원가입 화면의 뒤로 가기. 상세 헤더와 같은 44px 원형 버튼이다 */
const BackButton = () => {
  const navigate = useNavigate();

  return (
    <IconButton label="뒤로 가기" onClick={() => navigate(-1)}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
    </IconButton>
  );
};

export default BackButton;
