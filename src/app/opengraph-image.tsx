import { ImageResponse } from "next/og";

export const alt =
  "Churchmead Church of England School — Secondary School & Sixth Form in Datchet, Berkshire";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F1C2E",
          color: "#FAF8F4",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top crest colour rule */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "44px", height: "6px", backgroundColor: "#A62639" }} />
          <div style={{ width: "44px", height: "6px", backgroundColor: "#1F6F54" }} />
          <div style={{ width: "44px", height: "6px", backgroundColor: "#C4932B" }} />
          <span
            style={{
              marginLeft: "12px",
              fontSize: "18px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#C4932B",
              fontFamily: "sans-serif",
              fontWeight: 700,
            }}
          >
            Datchet, Berkshire · SL3 9JQ
          </span>
        </div>

        {/* Main editorial title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#FAF8F4",
            }}
          >
            Churchmead Church of England School
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#E7E1D6",
              fontFamily: "sans-serif",
              fontWeight: 400,
            }}
          >
            Secondary School &amp; Sixth Form · Life in all its fullness (John 10:10)
          </div>
        </div>

        {/* Bottom verified civic footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(250, 248, 244, 0.22)",
            paddingTop: "24px",
            fontFamily: "sans-serif",
            fontSize: "20px",
            color: "#FAF8F4",
          }}
        >
          <span>Courage · Compassion · Commitment</span>
          <span style={{ color: "#C4932B", fontWeight: 700 }}>
            01753 211330 · churchmead.org
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
