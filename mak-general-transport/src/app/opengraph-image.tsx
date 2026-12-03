import { ImageResponse } from "next/og";

export const alt = "M.A.K General Transport, Abu Dhabi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Text-only card (no logo file supplied yet). Swap for the official logo once the owner provides it.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: 80, background: "#101820", color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -2 }}>M.A.K General Transport</div>
        <div style={{ marginTop: 24, fontSize: 40, color: "#4fc98a" }}>Built to Move. Driven by Excellence.</div>
        <div style={{ marginTop: 48, fontSize: 30, color: "#cbd5d0" }}>Light and heavy truck transport in Abu Dhabi</div>
      </div>
    ),
    size,
  );
}
