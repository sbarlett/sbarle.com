import { glassesFigure, snitchFigure } from "@/lib/figures/potter";

export type Vector = [number, number, number];

export type FigureName = "initials" | "mate" | "racket" | "dumbbell" | "glasses" | "snitch";

export type Figure = {
  name: FigureName;
  cubeletSize: number;
  tilt: number;
  stiffness?: number;
  sizeOf?: (index: number) => number;
  isFlying?: boolean;
  place: (index: number, seconds: number) => Vector;
};

export const CUBELET_COUNT = 64;

const INITIALS_PITCH = 0.53;
const INITIALS_SHIFT = 0.45;
const INITIALS = [
  ".XXXX.XXXX.",
  "X.....X...X",
  ".XXX..XXXX.",
  "....X.X...X",
  "XXXX..XXXX.",
];

const RACKET_PITCH = 0.46;
const RACKET_TILT = -0.42;
const RACKET = [
  "..XXX..",
  ".XXXXX.",
  "XX.X.XX",
  "XXXXXXX",
  "XX.X.XX",
  "XXXXXXX",
  ".XXXXX.",
  "..X.X..",
  "..XXX..",
  "...X...",
  "...X...",
  "...X...",
  "...X...",
];
const RACKET_SHIFT = -0.55;
const BALL_BOUNCES_PER_SECOND = 0.9;
const BALL_SIDE = 1.75;
const BALL_FLOOR = -2.1;
const BALL_HEIGHT = 1.5;
const BALL_PITCH = 0.3;

const DUMBBELL_PITCH = 0.62;
const DUMBBELL_TILT = 0.38;

const range = (length: number) => Array.from({ length }, (_, index) => index);
const centered = (step: number, length: number) => step - (length - 1) / 2;

function pixelPoints(rows: string[], pitch: number): Vector[] {
  return rows.flatMap((row, rowIndex) =>
    [...row].flatMap((pixel, column): Vector[] =>
      pixel === "X" ? [[centered(column, row.length) * pitch, -centered(rowIndex, rows.length) * pitch, 0]] : [],
    ),
  );
}

function ring(count: number, radius: number, height: number, offset = 0): Vector[] {
  return range(count).map((index) => {
    const angle = ((index + offset) / count) * Math.PI * 2;
    return [Math.cos(angle) * radius, height, Math.sin(angle) * radius];
  });
}

function plate(x: number, side: number, hasCorners: boolean): Vector[] {
  const edge = (side - 1) / 2;
  return range(side ** 2).flatMap((index): Vector[] => {
    const y = centered(index % side, side);
    const z = centered(Math.floor(index / side), side);
    const isCorner = Math.abs(y) === edge && Math.abs(z) === edge;
    return isCorner && !hasCorners ? [] : [[x * DUMBBELL_PITCH, y * DUMBBELL_PITCH, z * DUMBBELL_PITCH]];
  });
}

function lean([x, y, z]: Vector, angle: number): Vector {
  return [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle), z];
}

const shiftDepth = (points: Vector[], depth: number) => points.map(([x, y, z]): Vector => [x, y, z + depth]);

const initialsFront = pixelPoints(INITIALS, INITIALS_PITCH).map(([x, y, z]): Vector => [x + INITIALS_SHIFT, y, z]);
const initials = [
  ...shiftDepth(initialsFront, INITIALS_PITCH / 2),
  ...shiftDepth(initialsFront, -INITIALS_PITCH / 2),
];

const mate = [
  ...ring(6, 0.72, -2.1),
  ...ring(10, 1.24, -1.56, 0.5),
  ...ring(12, 1.5, -0.98),
  ...ring(11, 1.32, -0.4, 0.5),
  ...ring(8, 0.92, 0.12),
  ...ring(9, 1.12, 0.66, 0.5),
  ...range(6).map((step): Vector => [0.35 + step * 0.24, 1.02 + step * 0.36, 0]),
  ...range(2).map((step): Vector => [1.98 + step * 0.42, 2.92, 0]),
];

const racketFace = pixelPoints(RACKET, RACKET_PITCH);
const racketHandle = racketFace.slice(-7);
const racket = [
  ...shiftDepth(racketFace, -RACKET_PITCH / 2),
  ...shiftDepth(racketHandle, RACKET_PITCH / 2),
]
  .map((point) => lean(point, RACKET_TILT))
  .map(([x, y, z]): Vector => [x + RACKET_SHIFT, y, z]);

const ball: Vector[] = [
  [0, 0, 0],
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];

const dumbbell = [
  ...range(4).map((step): Vector => [centered(step, 4) * DUMBBELL_PITCH, 0, 0]),
  ...plate(-2.5, 5, false),
  ...plate(2.5, 5, false),
  ...plate(-3.5, 3, true),
  ...plate(3.5, 3, true),
].map((point) => lean(point, DUMBBELL_TILT));

const placeOn = (points: Vector[]) => (index: number) => points[index % points.length];

function placeInRacket(index: number, seconds: number): Vector {
  if (index < racket.length) return racket[index];
  const [x, y, z] = ball[(index - racket.length) % ball.length];
  const bounce = Math.abs(Math.sin(seconds * Math.PI * BALL_BOUNCES_PER_SECOND));
  return [
    BALL_SIDE + x * BALL_PITCH,
    BALL_FLOOR + bounce * BALL_HEIGHT + y * BALL_PITCH,
    z * BALL_PITCH,
  ];
}

export const figures: Figure[] = [
  { name: "initials", cubeletSize: 0.46, tilt: 0, place: placeOn(initials) },
  { name: "mate", cubeletSize: 0.5, tilt: 0, place: placeOn(mate) },
  { name: "racket", cubeletSize: 0.41, tilt: RACKET_TILT, place: placeInRacket },
  { name: "dumbbell", cubeletSize: 0.54, tilt: DUMBBELL_TILT, place: placeOn(dumbbell) },
  glassesFigure,
  snitchFigure,
];
