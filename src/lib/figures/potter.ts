import type { Figure, Vector } from "@/lib/figures/figures";

const TURN = Math.PI * 2;
const range = (length: number) => Array.from({ length }, (_, index) => index);

const BALL_COUNT = 28;
const BALL_RADIUS = 0.5;
const BALL_CUBELET = 0.36;
const FEATHER_CUBELET = 0.19;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const snitchBall = range(BALL_COUNT).map((index): Vector => {
  const y = 1 - (2 * (index + 0.5)) / BALL_COUNT;
  const radius = Math.sqrt(1 - y * y);
  const angle = index * GOLDEN_ANGLE;
  return [Math.cos(angle) * radius * BALL_RADIUS, y * BALL_RADIUS, Math.sin(angle) * radius * BALL_RADIUS];
});
const FEATHERS = [9, 6, 3];
const snitchWing = FEATHERS.flatMap((length, feather) =>
  range(length).map((step): Vector => {
    const progress = step / (FEATHERS[0] - 1);
    return [
      0.8 + step * 0.28 + feather * 0.06,
      0.25 - feather * 0.24 + Math.sin(progress * Math.PI * 0.72) * 0.75 - feather * progress * 0.3,
      0,
    ];
  }),
);

function placeInSnitch(index: number, seconds: number): Vector {
  if (index < snitchBall.length) return snitchBall[index];
  const wingIndex = index - snitchBall.length;
  const side = wingIndex % 2 ? 1 : -1;
  const [x, y] = snitchWing[Math.floor(wingIndex / 2) % snitchWing.length];
  const flap = Math.sin(seconds * 19) * 0.5 + 0.18;
  const reach = x - 0.6;
  return [
    side * (0.6 + reach * Math.cos(flap) - y * Math.sin(flap) * 0.3),
    y * Math.cos(flap) + reach * Math.sin(flap),
    -reach * 0.2,
  ];
}

const sizeInSnitch = (index: number) => (index < snitchBall.length ? BALL_CUBELET : FEATHER_CUBELET);

const LENS = 16;
const lens = (side: number) =>
  range(LENS).map((index): Vector => {
    const angle = (index / LENS) * TURN;
    return [side * 1.42 + Math.cos(angle) * 1.05, -0.75 + Math.sin(angle) * 1.05, 0];
  });
const glasses: Vector[] = [
  ...lens(1),
  ...lens(-1),
  [0, -0.6, 0],
  ...[1, -1].flatMap((side) => range(5).map((step): Vector => [side * 2.55, -0.55, -0.35 - step * 0.36])),
];
const bolt: Vector[] = [
  [0.62, 2.62],
  [0.36, 2.33],
  [0.1, 2.04],
  [-0.16, 1.75],
  [0.16, 1.7],
  [0.48, 1.65],
  [0.22, 1.36],
  [-0.04, 1.07],
  [-0.3, 0.78],
  [-0.56, 0.49],
].flatMap(([x, y]): Vector[] => [
  [x, y, 0.17],
  [x, y, -0.17],
]);

function placeInGlasses(index: number, seconds: number): Vector {
  if (index < glasses.length) return glasses[index];
  const [x, y, z] = bolt[(index - glasses.length) % bolt.length];
  const beat = seconds % 2.2;
  const strike = Math.exp(-((beat - 0.25) ** 2) / 0.006) + 0.7 * Math.exp(-((beat - 0.55) ** 2) / 0.006);
  const jitter = strike * 0.22 * Math.sin(index * 2.7 + seconds * 60);
  return [x + jitter, y + strike * 0.12, z + strike * 1.1];
}

export const glassesFigure: Figure = { name: "glasses", cubeletSize: 0.36, tilt: 0, place: placeInGlasses };

export const snitchFigure: Figure = {
  name: "snitch",
  cubeletSize: FEATHER_CUBELET,
  sizeOf: sizeInSnitch,
  tilt: 0,
  stiffness: 9,
  isFlying: true,
  place: placeInSnitch,
};
