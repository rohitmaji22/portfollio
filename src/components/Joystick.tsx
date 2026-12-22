"use client";
import { useEffect, useRef, useState } from "react";
import { input, readAxis, type DepthMode } from "@/lib/input";

const TRAVEL = 36;

export default function Joystick() {
  const base = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const pointer = useRef<number | null>(null);
  const [mode, setMode] = useState<DepthMode>("height");

  // Mirror keyboard and gamepad input on the knob without React re-renders
  useEffect(() => {
    let frame = 0;
    const axis = { x: 0, y: 0 };
    const draw = () => {
      const a = readAxis(axis);
      if (knob.current) knob.current.style.transform = `translate(${a.x * TRAVEL}px, ${-a.y * TRAVEL}px)`;
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      input.stick.x = input.stick.y = 0;
    };
  }, []);

  const move = (e: React.PointerEvent) => {
    if (pointer.current !== e.pointerId || !base.current) return;
    const rect = base.current.getBoundingClientRect();
    let x = (e.clientX - rect.left - rect.width / 2) / TRAVEL;
    let y = -(e.clientY - rect.top - rect.height / 2) / TRAVEL;
    const length = Math.hypot(x, y);
    if (length > 1) { x /= length; y /= length; }
    input.stick.x = x;
    input.stick.y = y;
  };

  const release = (e: React.PointerEvent) => {
    if (pointer.current !== e.pointerId) return;
    pointer.current = null;
    input.stick.x = input.stick.y = 0;
  };

  const toggle = () => {
    const next: DepthMode = mode === "height" ? "depth" : "height";
    input.mode = next;
    setMode(next);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        ref={base}
        role="application"
        aria-label="Joystick. Drag to steer the spheres, or use the arrow keys."
        className="relative grid size-28 cursor-grab touch-none select-none place-items-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md active:cursor-grabbing"
        onPointerDown={(e) => {
          pointer.current = e.pointerId;
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e);
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
      >
        <div ref={knob} className="size-12 rounded-full bg-gradient-to-b from-white to-slate-400 shadow-lg shadow-black/60" />
      </div>
      <button type="button" onClick={toggle} className="rounded-full px-3 py-1.5 text-xs text-slate-400 hover:text-slate-100 transition-colors">
        Up and down moves: <span className="text-slate-100">{mode === "height" ? "height" : "depth"}</span>
      </button>
    </div>
  );
}
