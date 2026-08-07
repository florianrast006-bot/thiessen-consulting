import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: "50%",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 52,
            height: 52,
            borderRadius: "50%",
            border: "2.5px solid #1F3D2E",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "serif",
            fontSize: 20,
            color: "#1F3D2E",
            letterSpacing: 1,
          }}
        >
          TC
        </div>
      </div>
    ),
    { ...size },
  );
}
