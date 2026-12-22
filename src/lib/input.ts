/**
 * Shared, mutable input state. The DOM writes to it and the render loop reads it,
 * so moving the joystick never re-renders React.
 */
export type Axis = { x: number; y: number };
export type DepthMode = "height" | "depth";

export const input = {
  stick: { x: 0, y: 0 } as Axis,
  keys: { x: 0, y: 0 } as Axis,
  pad: { x: 0, y: 0 } as Axis,
  mode: "height" as DepthMode,
  /** Incremented to push every sphere outwards */
  burst: 0,
  /** Sphere key, or a "category:" prefix, to flick, consumed by the scene */
  poke: null as string | null,
  /** 0 at the top of the page, 1 once the hero has scrolled away */
  scroll: 0,
};

/** Sum of all sources, limited to the unit circle. y is positive when pushed up. */
export function readAxis(out: Axis): Axis {
  out.x = input.stick.x + input.keys.x + input.pad.x;
  out.y = input.stick.y + input.keys.y + input.pad.y;
  const length = Math.hypot(out.x, out.y);
  if (length > 1) {
    out.x /= length;
    out.y /= length;
  }
  return out;
}
