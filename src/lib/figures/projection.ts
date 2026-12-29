import type { Vector } from "@/lib/figures/figures";

export type Cubelet = {
  position: Vector;
  tumble: Vector;
  size: number;
};

export type Camera = {
  yaw: number;
  pitch: number;
  scale: number;
  center: number;
};

export type Face = {
  corners: [number, number][];
  rounding: number;
  shade: number;
};

type Matrix = [Vector, Vector, Vector];

const CAMERA_DISTANCE = 15;
const CORNER_ROUNDING = 0.2;
const DEPTH_REACH = 3;

const DARKEST = 18;
const LIGHTEST = 250;

const LIGHT = normalize([-0.5, 0.74, 0.86]);
const HIGHLIGHT = normalize([-0.34, 0.42, 1]);

const FACE_SIGNS = [1, -1] as const;
const CORNER_SIGNS: [number, number][] = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

function dot(a: Vector, b: Vector) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function normalize(vector: Vector): Vector {
  const length = Math.hypot(...vector);
  return [vector[0] / length, vector[1] / length, vector[2] / length];
}

function rotation(pitch: number, yaw: number): Matrix {
  const [sinPitch, cosPitch, sinYaw, cosYaw] = [Math.sin(pitch), Math.cos(pitch), Math.sin(yaw), Math.cos(yaw)];
  return [
    [cosYaw, 0, sinYaw],
    [sinPitch * sinYaw, cosPitch, -sinPitch * cosYaw],
    [-cosPitch * sinYaw, sinPitch, cosPitch * cosYaw],
  ];
}

function apply(matrix: Matrix, vector: Vector): Vector {
  return [dot(matrix[0], vector), dot(matrix[1], vector), dot(matrix[2], vector)];
}

function tumbledAxes([x, y, z]: Vector): Matrix {
  const [sinX, cosX, sinY, cosY, sinZ, cosZ] = [
    Math.sin(x),
    Math.cos(x),
    Math.sin(y),
    Math.cos(y),
    Math.sin(z),
    Math.cos(z),
  ];
  return [
    [cosY * cosZ, cosX * sinZ + sinX * sinY * cosZ, sinX * sinZ - cosX * sinY * cosZ],
    [-cosY * sinZ, cosX * cosZ - sinX * sinY * sinZ, sinX * cosZ + cosX * sinY * sinZ],
    [sinY, -sinX * cosY, cosX * cosY],
  ];
}

function shadeOf(normal: Vector, depth: number) {
  const diffuse = Math.max(0, dot(normal, LIGHT));
  const glint = Math.max(0, dot(normal, HIGHLIGHT)) ** 40;
  const nearness = Math.min(1, Math.max(0, (depth + DEPTH_REACH) / (DEPTH_REACH * 2)));
  return Math.min(1, (0.1 + diffuse * 0.98 + glint * 0.3) * (0.55 + nearness * 0.45));
}

export function shadeToColor(shade: number) {
  const level = Math.round(DARKEST + shade * (LIGHTEST - DARKEST));
  return `rgb(${level},${level},${level})`;
}

export function projectCubelets(cubelets: Cubelet[], camera: Camera): Face[] {
  const view = rotation(camera.pitch, camera.yaw);

  const toScreen = ([x, y, z]: Vector): [number, number] => {
    const perspective = (camera.scale * CAMERA_DISTANCE) / (CAMERA_DISTANCE - z);
    return [camera.center + x * perspective, camera.center - y * perspective];
  };

  return cubelets
    .map((cubelet) => ({ cubelet, center: apply(view, cubelet.position) }))
    .sort((a, b) => a.center[2] - b.center[2])
    .flatMap(({ cubelet, center }) => {
      const axes = tumbledAxes(cubelet.tumble).map((axis) => apply(view, axis));
      const rounding = cubelet.size * CORNER_ROUNDING;
      const half = (cubelet.size - rounding) / 2;

      return axes.flatMap((axis, axisIndex) =>
        FACE_SIGNS.flatMap((sign) => {
          const normal: Vector = [axis[0] * sign, axis[1] * sign, axis[2] * sign];
          const reach = cubelet.size / 2;
          const toCamera: Vector = [
            -center[0] - normal[0] * reach,
            -center[1] - normal[1] * reach,
            CAMERA_DISTANCE - center[2] - normal[2] * reach,
          ];
          if (dot(normal, toCamera) <= 0) return [];

          const across = axes[(axisIndex + 1) % 3];
          const along = axes[(axisIndex + 2) % 3];
          const corners = CORNER_SIGNS.map(([a, b]) =>
            toScreen([
              center[0] + (normal[0] + across[0] * a + along[0] * b) * half,
              center[1] + (normal[1] + across[1] * a + along[1] * b) * half,
              center[2] + (normal[2] + across[2] * a + along[2] * b) * half,
            ]),
          );
          return [{ corners, rounding: rounding * camera.scale, shade: shadeOf(normal, center[2]) }];
        }),
      );
    });
}
