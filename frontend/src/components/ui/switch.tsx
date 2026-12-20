import { cn } from '@/lib/utils';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  /** 스크린리더용 설명 (라벨이 따로 있을 때 생략 가능) */
  'aria-label'?: string;
}

/** 켜고 끄는 토글 스위치 (48×28). 켜지면 Ink 로 채워진다 */
function Switch({ checked, onChange, disabled, ...props }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-7 w-12 shrink-0 rounded-full transition-colors',
        checked ? 'bg-ink' : 'bg-empty',
        disabled && 'opacity-40',
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          'absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-background shadow-sm transition-transform',
          checked && 'translate-x-5',
        )}
      />
    </button>
  );
}

export { Switch };
