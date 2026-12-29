import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { initialsSvg } from "@/lib/figures/svg";

export const shareImageSize = { width: 1200, height: 630 };

const FIGURE_PIXELS = 460;

export function createShareImage(subtitle: string) {
  const initials = `data:image/svg+xml;base64,${Buffer.from(initialsSvg(FIGURE_PIXELS)).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 88,
          background: "#0a0a0a",
          color: "#ededed",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={initials} alt="" width={FIGURE_PIXELS} height={FIGURE_PIXELS} style={{ marginLeft: -52, marginTop: -130, marginBottom: -130 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", fontSize: 68, letterSpacing: "-0.02em" }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 38, color: "#a1a1a1" }}>{subtitle}</div>
        </div>
      </div>
    ),
    shareImageSize,
  );
}
