import { CUBELET_COUNT, figures, type Vector } from "@/lib/figures/figures";
import { projectCubelets, shadeToColor } from "@/lib/figures/projection";

const YAW = 0.36;
const PITCH = 0.24;
const UNIT_SHARE = 0.145;

export function initialsSvg(pixels: number) {
  const initials = figures[0];
  const cubelets = Array.from({ length: CUBELET_COUNT }, (_, index) => ({
    position: initials.place(index, 0),
    tumble: [0, 0, initials.tilt] as Vector,
    size: initials.cubeletSize,
  }));
  const camera = { yaw: YAW, pitch: PITCH, scale: pixels * UNIT_SHARE, center: pixels / 2 };
  const faces = projectCubelets(cubelets, camera).map(({ corners, rounding, shade }) => {
    const points = corners.map((corner) => corner.map((value) => value.toFixed(1)).join(",")).join(" ");
    const color = shadeToColor(shade);
    return `<polygon points="${points}" fill="${color}" stroke="${color}" stroke-width="${rounding.toFixed(1)}"/>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${pixels} ${pixels}" width="${pixels}" height="${pixels}" stroke-linejoin="round">${faces.join("")}</svg>`;
}
