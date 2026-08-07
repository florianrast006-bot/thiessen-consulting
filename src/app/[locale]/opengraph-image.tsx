import { ImageResponse } from "next/og";
import { isLocale, getDictionary, defaultLocale } from "@/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Thiessen Consulting — technische Beratung für Holztechnik und Qualifizierung";

export default async function OpengraphImage({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const dict = getDictionary(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#122419",
          color: "#FAF6EE",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 84,
            height: 84,
            borderRadius: "50%",
            border: "2px solid rgba(250,246,238,0.5)",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            letterSpacing: 2,
          }}
        >
          TC
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 30, letterSpacing: 6, textTransform: "uppercase", opacity: 0.7 }}>
          Thiessen Consulting
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 54, fontWeight: 500, maxWidth: 950, lineHeight: 1.2 }}>
          {dict.home.hero.title}
        </div>
      </div>
    ),
    { ...size },
  );
}
