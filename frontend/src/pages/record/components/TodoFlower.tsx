// pages/record/components/TodoFlower.tsx
import { goalColor } from '@/utils/goalColor';

/** 꽃잎이 놓이는 자리 (좌상 → 우상 → 좌하 → 우하). 칠하는 순서이기도 하다 */
const PETAL_POSITIONS = ['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'];

interface TodoFlowerProps {
  /** 그날 완료한 항목들의 목표 색 번호 (항목 하나가 꽃잎 하나) */
  colors: number[];
}

/**
 * 하루의 완료 표시 (디자인 06).
 * 꽃잎 네 장이 늘 있고, 완료한 항목 수만큼 앞에서부터 그 목표 색으로 칠한다.
 * 나머지는 Empty 회색이라 아무것도 안 한 날도 빈 꽃으로 보인다. 다섯 개 이상 한 날도 네 장까지.
 */
export default function TodoFlower({ colors }: TodoFlowerProps) {
  return (
    <span aria-hidden className="relative block h-7 w-7">
      {PETAL_POSITIONS.map((position, index) => {
        const color = colors[index];
        return (
          <span
            key={position}
            className={`absolute h-4.5 w-4.5 rounded-full ${position} ${color ? 'petal-pop' : ''}`}
            style={{
              backgroundColor: color ? goalColor(color) : 'var(--color-empty)',
              // 꽃잎이 차례로 피어나게 살짝씩 늦춘다
              animationDelay: color ? `${index * 45}ms` : undefined,
            }}
          />
        );
      })}
    </span>
  );
}
