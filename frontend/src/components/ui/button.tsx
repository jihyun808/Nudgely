import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/**
 * 버튼 (docs/design.md 5.3). 모두 알약 모양이고 글자는 굵게.
 * 메인 행동은 primary(민트), 취소·종료 같은 보조 행동은 secondary(회색).
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground active:bg-primary/85',
        secondary: 'bg-gray-2 text-foreground active:bg-gray-3',
        destructive: 'bg-destructive text-background active:bg-destructive/90',
        outline: 'border border-input bg-background text-foreground active:bg-gray-1',
        kakao: 'bg-[#FEE500] text-[#191600] active:bg-[#FEE500]/90',
      },
      size: {
        // 메인 버튼 56
        lg: 'h-14 px-6 text-button',
        default: 'h-11 px-5 text-body',
        sm: 'h-10 px-4 text-body',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

interface ButtonProps extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {}

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

// 컴포넌트만 내보낸다 (다른 값을 함께 내보내면 Fast Refresh가 동작하지 않는다)
export { Button };
