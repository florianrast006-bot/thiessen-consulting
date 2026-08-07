import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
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
          background: "#FAF6EE",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 148,
            height: 148,
            borderRadius: "50%",
            border: "6px solid #1F3D2E",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "serif",
            fontSize: 56,
            color: "#1F3D2E",
            letterSpacing: 2,
          }}
        >
          TC
        </div>
      </div>
    ),
    { ...size },
  );
}
