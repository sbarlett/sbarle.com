export type Point = { x: number; y: number };

const CRUISE_SPEED = 250;
const ESCAPE_SPEED = 760;
const TIRED_SPEED = 90;
const SCARE_DISTANCE = 170;
const CATCH_DISTANCE = 58;
const MARGIN = 64;
const STEER_RATE = 4.5;
const ESCAPE_STEER_RATE = 13;
const RETURN_PULL = 60;
const RETURN_DAMPING = 14;
const TIRES_AFTER = 1.2;
const RESTS_FOR = 1.6;
const RECOVERY_RATE = 0.3;
const LEAN_PER_SPEED = 0.035;

export function createFlight(canvas: HTMLCanvasElement, onCatch: (point: Point) => void) {
  const stage = canvas.parentElement ?? canvas;
  const offset: Point = { x: 0, y: 0 };
  const velocity: Point = { x: 0, y: 0 };
  let cursor: Point | undefined;
  let waypoint: Point | undefined;
  let isFlying = false;
  let effort = 0;
  let rest = 0;

  function home(): Point {
    const box = stage.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  }

  function pickWaypoint(): Point {
    return {
      x: MARGIN + Math.random() * (window.innerWidth - MARGIN * 2),
      y: MARGIN + Math.random() * (window.innerHeight - MARGIN * 2),
    };
  }

  function wander(position: Point, step: number) {
    if (!waypoint || Math.hypot(waypoint.x - position.x, waypoint.y - position.y) < 50) waypoint = pickWaypoint();
    const distance = cursor ? Math.hypot(position.x - cursor.x, position.y - cursor.y) : Infinity;
    const isScared = distance < SCARE_DISTANCE;

    rest = Math.max(0, rest - step);
    effort = isScared ? effort + step : Math.max(0, effort - step * RECOVERY_RATE);
    if (effort > TIRES_AFTER) [effort, rest] = [0, RESTS_FOR];

    const isEscaping = isScared && cursor !== undefined;
    const speed = rest > 0 ? TIRED_SPEED : isEscaping ? ESCAPE_SPEED : CRUISE_SPEED;
    const aim: Point = isEscaping
      ? {
          x: position.x - cursor!.x + (window.innerWidth / 2 - position.x) * 0.25,
          y: position.y - cursor!.y + (window.innerHeight / 2 - position.y) * 0.25,
        }
      : { x: waypoint.x - position.x, y: waypoint.y - position.y };
    const length = Math.hypot(aim.x, aim.y) || 1;
    const turn = 1 - Math.exp(-(isEscaping ? ESCAPE_STEER_RATE : STEER_RATE) * step);
    velocity.x += ((aim.x / length) * speed - velocity.x) * turn;
    velocity.y += ((aim.y / length) * speed - velocity.y) * turn;
    if (isEscaping) waypoint = undefined;
  }

  function comeBack(step: number) {
    velocity.x += (-offset.x * RETURN_PULL - velocity.x * RETURN_DAMPING) * step;
    velocity.y += (-offset.y * RETURN_PULL - velocity.y * RETURN_DAMPING) * step;
  }

  const clamp = (value: number, max: number) => Math.min(max - MARGIN, Math.max(MARGIN, value));

  function move(step: number) {
    const base = home();
    if (isFlying) wander({ x: base.x + offset.x, y: base.y + offset.y }, step);
    else comeBack(step);
    offset.x += velocity.x * step;
    offset.y += velocity.y * step;
    if (isFlying) {
      offset.x = clamp(base.x + offset.x, window.innerWidth) - base.x;
      offset.y = clamp(base.y + offset.y, window.innerHeight) - base.y;
    }
    const lean = isFlying ? velocity.x * LEAN_PER_SPEED : 0;
    canvas.style.transform = `translate(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px) rotate(${lean.toFixed(1)}deg)`;
  }

  const follow = (event: PointerEvent) => {
    cursor = event.pointerType === "mouse" ? { x: event.clientX, y: event.clientY } : undefined;
  };

  const tryCatch = (event: PointerEvent) => {
    if (!isFlying || (event.target as Element).closest("a, button")) return;
    const base = home();
    const position = { x: base.x + offset.x, y: base.y + offset.y };
    if (Math.hypot(event.clientX - position.x, event.clientY - position.y) > CATCH_DISTANCE) return;
    onCatch(position);
  };

  window.addEventListener("pointermove", follow);
  window.addEventListener("pointerdown", tryCatch);

  return {
    move,
    setFlying(next: boolean) {
      isFlying = next;
      waypoint = undefined;
      effort = 0;
      rest = 0;
      canvas.style.zIndex = next ? "10" : "";
    },
    isFlying: () => isFlying,
    isAway: () => isFlying || Math.hypot(offset.x, offset.y) > 1,
    destroy() {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", tryCatch);
    },
  };
}
