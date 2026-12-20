// utils/goalColor.ts

/** 목표 색 가짓수 (docs/design.md 1.2). 서버 GOAL_COLOR_COUNT 와 같다 */
const GOAL_COLOR_COUNT = 8;

/** 범위 밖 번호가 와도 1~8 중 하나로 맞춘다 (예전 데이터·잘못된 값 대비) */
function normalize(color: number) {
  return Number.isInteger(color) && color >= 1 && color <= GOAL_COLOR_COUNT ? color : 1;
}

/** 목표 색 번호 → CSS 색. style 의 color·backgroundColor·borderColor 에 넣는다 */
export function goalColor(color: number) {
  return `var(--color-goal-${normalize(color)})`;
}

/** 같은 목표 색의 연한 바탕 */
export function goalSoftColor(color: number) {
  return `var(--color-goal-${normalize(color)}-soft)`;
}
