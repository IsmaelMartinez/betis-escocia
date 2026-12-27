import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import FestiveEffects from "@/components/layout/FestiveEffects";

const colors = new Set<string>();
const ctx = {
  setTransform: vi.fn(),
  clearRect: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  stroke: vi.fn(),
  fill: vi.fn(() => colors.add(ctx.fillStyle)),
  fillStyle: "",
  strokeStyle: "",
  lineWidth: 1,
  globalAlpha: 1,
};
let nextFrame: FrameRequestCallback | null;

/** Plays the animation for some seconds, at 20 frames a second. */
function play(seconds: number) {
  for (let i = 0; i <= seconds * 20; i++) nextFrame?.(i * 50);
}

beforeEach(() => {
  colors.clear();
  nextFrame = null;
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D & GPUCanvasContext,
  );
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    nextFrame = cb;
    return 7;
  });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("FestiveEffects", () => {
  it("snows without catching taps or being read out", () => {
    render(<FestiveEffects fireworks={false} />);
    play(5);
    const canvas = screen.getByTestId("festive-effects");
    expect(canvas).toHaveClass("pointer-events-none");
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect([...colors]).toEqual(["#cfe1f5"]);
  });

  it("adds coloured bursts for Hogmanay", () => {
    render(<FestiveEffects fireworks />);
    play(5);
    expect(colors.size).toBeGreaterThan(1);
  });

  it("stops the animation when it is removed", () => {
    const { unmount } = render(<FestiveEffects fireworks={false} />);
    unmount();
    expect(cancelAnimationFrame).toHaveBeenCalledWith(7);
  });
});
