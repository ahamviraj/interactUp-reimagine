import { ImageResponse } from "next/og";

export const alt = "InteractUp — National Youth NGO & Campus Directory";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F6",
          padding: "56px 64px",
          border: "12px solid #0F172A",
          fontFamily: "sans-serif",
          color: "#0F172A",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                backgroundColor: "#6D28D9",
                border: "3px solid #0F172A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "26px",
                fontWeight: 900,
              }}
            >
              IU
            </div>
            <div style={{ fontSize: "30px", fontWeight: 900, letterSpacing: "-0.03em" }}>
              INTERACTUP
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#10B981",
              color: "#0F172A",
              border: "3px solid #0F172A",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "18px",
              fontWeight: 800,
              textTransform: "uppercase",
            }}
          >
            45+ Campuses • 5,000+ Builders
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            Where Student Builders Find Their Voice, Squad &amp; Stage.
          </div>
          <div
            style={{
              fontSize: "26px",
              fontWeight: 500,
              color: "#475569",
              lineHeight: 1.35,
            }}
          >
            30s Speak Booths • Peer Casing Circles • Delhi University Immersion • Startup Launchpad • Member Workplace
          </div>
        </div>

        {/* Bottom Color-Blocked Strip */}
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <div
            style={{
              backgroundColor: "#6D28D9",
              color: "#FFFFFF",
              border: "3px solid #0F172A",
              borderRadius: "12px",
              padding: "12px 22px",
              fontSize: "18px",
              fontWeight: 800,
            }}
          >
            SPEAK STREAK ARENA
          </div>
          <div
            style={{
              backgroundColor: "#F97316",
              color: "#0F172A",
              border: "3px solid #0F172A",
              borderRadius: "12px",
              padding: "12px 22px",
              fontSize: "18px",
              fontWeight: 800,
            }}
          >
            DU IMMERSION
          </div>
          <div
            style={{
              backgroundColor: "#0F172A",
              color: "#FAF9F6",
              border: "3px solid #0F172A",
              borderRadius: "12px",
              padding: "12px 22px",
              fontSize: "18px",
              fontWeight: 800,
            }}
          >
            interactup-reimagine-six.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
