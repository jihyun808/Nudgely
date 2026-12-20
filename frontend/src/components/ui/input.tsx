import * as React from 'react';

import { cn } from '@/lib/utils';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // 입력칸: Gray 2 바탕, 테두리 없음, 모서리 12, 높이 44 (docs/design.md 5.8)
        'flex h-11 w-full rounded-xl bg-gray-2 px-4 py-2 text-body transition-colors',
        'placeholder:text-off',
        'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
