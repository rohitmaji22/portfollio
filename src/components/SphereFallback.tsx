/** Shown when WebGL 2 is unavailable or the 3D scene fails to start */
export default function SphereFallback() {
  return (
    <p className="absolute inset-x-0 top-1/2 px-6 text-center text-slate-400">
      The 3D view is not available on this device.
    </p>
  );
}
