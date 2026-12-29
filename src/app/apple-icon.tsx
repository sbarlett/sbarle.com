import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff",
          borderRadius: 28,
        }}
      >
        <span
          style={{
            color: "#000",
            fontSize: 80,
            fontWeight: 700,
            letterSpacing: -6,
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          SB
        </span>
      </div>
    ),
    { ...size },
  );
}
