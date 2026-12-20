// components/BackButton.tsx
import { useNavigate } from 'react-router-dom';
import IconButton from '@/components/IconButton';
import { ChevronLeftIcon } from '@/components/icons';

/** 로그인·회원가입 화면의 뒤로 가기. 상세 헤더와 같은 44px 원형 버튼이다 */
const BackButton = () => {
  const navigate = useNavigate();

  return (
    <IconButton label="뒤로 가기" onClick={() => navigate(-1)}>
      <ChevronLeftIcon className="h-6 w-6" />
    </IconButton>
  );
};

export default BackButton;
