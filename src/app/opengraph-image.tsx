import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Susmita Dey — Full-Stack Developer & Designer";
export const size = { width: 1200, height: 630 };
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
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #09090b 0%, #1e1b4b 55%, #312e81 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.04em" }}>
            susmita.
          </div>
          <div
            style={{
              fontSize: 20,
              padding: "10px 20px",
              borderRadius: 999,
              background: "rgba(139, 92, 246, 0.25)",
              border: "1px solid rgba(167, 139, 250, 0.5)",
              color: "#e9d5ff",
            }}
          >
            Available for Work &amp; Freelance
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            Susmita Dey
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#cbd5e1",
              maxWidth: 900,
              lineHeight: 1.3,
            }}
          >
            Full-Stack Developer, Mobile App Builder, UI/UX Designer &amp; Agentic AI Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 16,
            fontSize: 20,
            color: "#c4b5fd",
          }}
        >
          <span>Next.js</span>
          <span>•</span>
          <span>React Native</span>
          <span>•</span>
          <span>UI/UX</span>
          <span>•</span>
          <span>Agentic AI</span>
          <span>•</span>
          <span>susmitadey.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
