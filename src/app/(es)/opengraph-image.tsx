import { createShareImage, shareImageSize } from "@/lib/shareImage";

export const alt = "Santiago Barletta, Frontend Engineer. Web y mobile.";
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return createShareImage("Frontend Engineer, web y mobile");
}
