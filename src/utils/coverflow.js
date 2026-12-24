// The math behind the project coverflow. `d` is how many covers away from the center (left is negative).

/** How far the side covers turn toward the center, in degrees. */
export const COVER_ANGLE = 58;

const round = (n) => Math.round(n * 100) / 100 || 0; // "|| 0" turns -0 into 0

export function coverPlacement(d) {
  const near = Math.min(Math.abs(d), 1); // 0 at the center, 1 from the first side cover on
  const far = Math.max(Math.abs(d) - 1, 0);
  const side = Math.sign(d);
  return {
    x: round(side * (near * 80 + far * 30)), // percent of the card width
    z: round(-near * 190), // px, so side covers sit further back
    angle: round(-side * near * COVER_ANGLE),
    zIndex: 100 - Math.round(Math.abs(d) * 10),
    shade: round(Math.min(near * 0.4 + far * 0.12, 0.8)),
  };
}

export const middleOf = (count) => Math.max(0, Math.floor((count - 1) / 2));

/** Puts the first item in the middle, the second to its right, the third to its left, and so on. */
export const firstInTheMiddle = (items) =>
  items.reduce((row, item, i) => (i % 2 ? [...row, item] : [item, ...row]), []);

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

/** Keeps a swipe between the first and last cover. Past the end it gives only a little, like a soft stop. */
export function softStop(position, last) {
  const inside = clamp(position, 0, last);
  return inside + clamp((position - inside) * 0.3, -0.25, 0.25);
}

/** How many covers a swipe of `dx` px moves. A tiny move is a tap, not a swipe. */
export function dragSteps(dx, spacing) {
  if (Math.abs(dx) < 30) return 0;
  return Math.round(-dx / spacing) || -Math.sign(dx);
}
