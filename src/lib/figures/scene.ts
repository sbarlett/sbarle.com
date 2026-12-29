import { CUBELET_COUNT, type Figure, type Vector } from "@/lib/figures/figures";
import { createFlight, type Point } from "@/lib/figures/flight";
import { projectCubelets, shadeToColor, type Camera, type Cubelet } from "@/lib/figures/projection";

export type FigureScene = {
  showNext: () => Figure;
  loosen: (isLoose: boolean) => void;
  grab: () => void;
  drag: (deltaX: number, deltaY: number) => void;
  release: () => void;
  destroy: () => void;
};

type MovingCubelet = Cubelet & {
  velocity: Vector;
  tumbleVelocity: Vector;
  waitsUntil: number;
  figureIndex: number;
};

const REST_PITCH = 0.16;
const STILL_YAW = 0.3;
const SWAY = 0.42;
const SWAY_RATE = 0.9;
const RETURN_RATE = 2.6;
const MAX_PITCH = 1.25;

const PULL = 78;
const PULL_DAMPING = 11.5;
const TUMBLE_PULL = 46;
const TUMBLE_DAMPING = 8.5;
const RESIZE_RATE = 9;
const LOOSE_SPREAD = 1.17;
const STIFFENS_AFTER = 0.6;
const STIFFENS_IN = 0.5;
const TAKES_OFF_AFTER = 0.9;

const BURST = 13;
const BURST_TUMBLE = 15;
const MAX_WAIT = 0.2;
const ENTRANCE_SPREAD = 1.75;

const DRAG_YAW = 0.011;
const DRAG_PITCH = 0.008;
const MAX_STEP = 1 / 40;
const MIN_FRAME_MS = 14;
const UNIT_SHARE = 0.092;

const AXES = [0, 1, 2] as const;

const between = (min: number, max: number) => min + Math.random() * (max - min);
const approach = (value: number, target: number, amount: number) => value + (target - value) * amount;

function createCubelets(home: Figure, isStill: boolean): MovingCubelet[] {
  return Array.from({ length: CUBELET_COUNT }, (_, index) => {
    const position = home.place(index, 0);
    const spread = isStill ? 1 : ENTRANCE_SPREAD * between(0.7, 1.3);
    return {
      position: [position[0] * spread, position[1] * spread, position[2] * spread],
      tumble: isStill ? [0, 0, home.tilt] : [between(-3, 3), between(-3, 3), between(-3, 3)],
      size: isStill ? home.cubeletSize : 0,
      velocity: [0, 0, 0],
      tumbleVelocity: [0, 0, 0],
      waitsUntil: 0,
      figureIndex: 0,
    };
  });
}

export function createFigureScene(
  canvas: HTMLCanvasElement,
  figures: Figure[],
  onCatch: (point: Point) => void,
): FigureScene {
  const context = canvas.getContext("2d");
  const stillness = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cubelets = createCubelets(figures[0], stillness.matches);

  const flight = createFlight(canvas, onCatch);

  let figureIndex = 0;
  let changedAt = 0;
  let yaw = STILL_YAW;
  let pitch = REST_PITCH;
  let spin = 0;
  let seconds = 0;
  let frame = 0;
  let lastTime: number | undefined;
  let isHeld = false;
  let spread = 1;
  let isVisible = true;

  function moveCubelets(step: number) {
    for (const [index, cubelet] of cubelets.entries()) {
      if (seconds >= cubelet.waitsUntil) cubelet.figureIndex = figureIndex;
      const figure = figures[cubelet.figureIndex];
      const target = figure.place(index, seconds);
      const rest = [0, 0, figure.tilt];
      const settled = Math.min(1, Math.max(0, (seconds - changedAt - STIFFENS_AFTER) / STIFFENS_IN));
      const stiffness = 1 + ((figure.stiffness ?? 1) - 1) * settled;
      for (const axis of AXES) {
        cubelet.velocity[axis] +=
          ((target[axis] * spread - cubelet.position[axis]) * PULL * stiffness -
            cubelet.velocity[axis] * PULL_DAMPING * Math.sqrt(stiffness)) *
          step;
        cubelet.position[axis] += cubelet.velocity[axis] * step;
        cubelet.tumbleVelocity[axis] +=
          ((rest[axis] - cubelet.tumble[axis]) * TUMBLE_PULL - cubelet.tumbleVelocity[axis] * TUMBLE_DAMPING) * step;
        cubelet.tumble[axis] += cubelet.tumbleVelocity[axis] * step;
      }
      cubelet.size = approach(cubelet.size, figure.sizeOf?.(index) ?? figure.cubeletSize, 1 - Math.exp(-RESIZE_RATE * step));
    }
  }

  function moveCamera(step: number) {
    if (isHeld) return;
    const ease = 1 - Math.exp(-RETURN_RATE * step);
    const front = Math.round(yaw / (Math.PI * 2)) * Math.PI * 2 + Math.sin(seconds * SWAY_RATE) * SWAY;
    spin = approach(spin, 0, ease);
    yaw = approach(yaw + spin * step, front, ease);
    pitch = approach(pitch, REST_PITCH, ease);
  }

  function draw() {
    if (!context) return;
    const pixels = Math.round(canvas.clientWidth * window.devicePixelRatio);
    if (canvas.width !== pixels) {
      canvas.width = pixels;
      canvas.height = pixels;
    }
    const camera: Camera = { yaw, pitch, scale: pixels * UNIT_SHARE, center: pixels / 2 };
    context.clearRect(0, 0, pixels, pixels);
    context.lineJoin = "round";
    for (const { corners, rounding, shade } of projectCubelets(cubelets, camera)) {
      const color = shadeToColor(shade);
      context.beginPath();
      for (const [x, y] of corners) context.lineTo(x, y);
      context.closePath();
      context.fillStyle = color;
      context.strokeStyle = color;
      context.lineWidth = rounding;
      context.fill();
      context.stroke();
    }
  }

  function tick(time: number) {
    frame = requestAnimationFrame(tick);
    if (lastTime !== undefined && time - lastTime < MIN_FRAME_MS) return;
    const elapsed = Math.min((time - (lastTime ?? time)) / 1000, 0.1);
    lastTime = time;
    for (let left = elapsed; left > 0; left -= MAX_STEP) {
      const step = Math.min(left, MAX_STEP);
      seconds += step;
      moveCubelets(step);
      moveCamera(step);
      if (figures[figureIndex].isFlying && !flight.isFlying() && seconds - changedAt > TAKES_OFF_AFTER) flight.setFlying(true);
      flight.move(step);
    }
    draw();
  }

  function settle() {
    for (const [index, cubelet] of cubelets.entries()) {
      const figure = figures[figureIndex];
      cubelet.position = [...figure.place(index, seconds)];
      cubelet.velocity = [0, 0, 0];
      cubelet.tumble = [0, 0, figure.tilt];
      cubelet.tumbleVelocity = [0, 0, 0];
      cubelet.size = figure.sizeOf?.(index) ?? figure.cubeletSize;
      cubelet.figureIndex = figureIndex;
    }
    [yaw, pitch] = [STILL_YAW, REST_PITCH];
    draw();
  }

  function burst() {
    for (const cubelet of cubelets) {
      const distance = Math.hypot(...cubelet.position) || 1;
      const force = BURST * between(0.6, 1.25);
      for (const axis of AXES) {
        cubelet.velocity[axis] += (cubelet.position[axis] / distance) * force + between(-2, 2);
        cubelet.tumbleVelocity[axis] += between(-BURST_TUMBLE, BURST_TUMBLE);
      }
      cubelet.waitsUntil = seconds + between(0, MAX_WAIT);
    }
  }

  function start() {
    cancelAnimationFrame(frame);
    lastTime = undefined;
    if (stillness.matches) settle();
    else if (isVisible || flight.isAway()) frame = requestAnimationFrame(tick);
  }

  const visibility = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    start();
  });

  visibility.observe(canvas.parentElement ?? canvas);
  stillness.addEventListener("change", start);

  return {
    showNext() {
      figureIndex = (figureIndex + 1) % figures.length;
      changedAt = seconds;
      flight.setFlying(false);
      if (stillness.matches) settle();
      else burst();
      return figures[figureIndex];
    },
    loosen(isLoose) {
      spread = isLoose ? LOOSE_SPREAD : 1;
    },
    grab() {
      isHeld = true;
      spin = 0;
    },
    drag(deltaX, deltaY) {
      yaw += deltaX * DRAG_YAW;
      pitch = Math.min(MAX_PITCH, Math.max(-MAX_PITCH, pitch + deltaY * DRAG_PITCH));
      spin = approach(spin, deltaX * DRAG_YAW * 60, 0.35);
      if (stillness.matches) draw();
    },
    release() {
      isHeld = false;
    },
    destroy() {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      flight.destroy();
      stillness.removeEventListener("change", start);
    },
  };
}
