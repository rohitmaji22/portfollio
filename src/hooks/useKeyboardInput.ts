"use client";
import { useEffect, type RefObject } from "react";
import { input } from "@/lib/input";

const KEYS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1],
  KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, 1], KeyS: [0, -1],
};

/** Arrow keys / WASD steer while the hero is on screen. Elsewhere they scroll as usual. */
export function useKeyboardInput(active: RefObject<boolean>) {
  useEffect(() => {
    const held = new Set<string>();
    const sync = () => {
      input.keys.x = 0;
      input.keys.y = 0;
      held.forEach((code) => {
        input.keys.x += KEYS[code][0];
        input.keys.y += KEYS[code][1];
      });
    };
    const down = (e: KeyboardEvent) => {
      if (!active.current || !KEYS[e.code] || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement).closest("input, textarea, select")) return;
      e.preventDefault();
      held.add(e.code);
      sync();
    };
    const up = (e: KeyboardEvent) => {
      if (held.delete(e.code)) sync();
    };
    const clear = () => {
      held.clear();
      sync();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
      clear();
    };
  }, [active]);
}
