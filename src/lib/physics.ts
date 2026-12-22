/** Tuning and pure maths for the sphere cluster. */
export const PHYSICS = {
  step: 1 / 60,
  /** Pull towards the cluster centre: this stands in for gravity */
  attraction: 1.5,
  linearDamping: 1.35,
  angularDamping: 2.2,
  restitution: 0.72,
  friction: 0.15,
  idleForce: 0.55,
  /** How far the joystick can carry the cluster, in world units */
  reach: { x: 6.5, y: 3.4, z: 6 },
  /** How far below centre the cluster rests, so the headline stays readable */
  restOffset: 0.15,
  /** Extra push while the stick is held, which is what gives the inertia */
  drive: 5,
  /** Higher follows the stick faster; lower settles more slowly */
  follow: 4,
  release: 1.6,
  /** Strength of the turn that keeps logos facing the camera */
  upright: 2.4,
};

/** Frame-rate independent exponential smoothing */
export const damp = (current: number, target: number, rate: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-rate * dt));

/** Dead zone with rescaling, so a worn gamepad stick does not drift */
export const deadzone = (v: number, zone = 0.14) =>
  Math.abs(v) < zone ? 0 : (Math.sign(v) * (Math.abs(v) - zone)) / (1 - zone);
