import { createShareImage, shareImageSize } from "@/lib/shareImage";

export const alt = "Santiago Barletta, Frontend Engineer. Web and mobile.";
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return createShareImage("Frontend Engineer, web and mobile");
}
