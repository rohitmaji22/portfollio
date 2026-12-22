"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { input } from "@/lib/input";
import { deadzone } from "@/lib/physics";

/**
 * Polls the Gamepad API once per frame.
 * Left stick / D-pad steer, A (cross) scatters the spheres.
 */
export function useGamepad() {
  const wasPressed = useRef(false);
  useFrame(() => {
    const pads = navigator.getGamepads?.() ?? [];
    const pad = Array.from(pads).find((p) => p?.connected);
    if (!pad) {
      input.pad.x = 0;
      input.pad.y = 0;
      return;
    }
    const dpad = (i: number) => (pad.buttons[i]?.pressed ? 1 : 0);
    input.pad.x = deadzone(pad.axes[0] ?? 0) + dpad(15) - dpad(14);
    input.pad.y = -deadzone(pad.axes[1] ?? 0) + dpad(12) - dpad(13);
    const pressed = pad.buttons[0]?.pressed ?? false;
    if (pressed && !wasPressed.current) input.burst++;
    wasPressed.current = pressed;
  });
}
