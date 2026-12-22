import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — Handmade Gifts, Resin Art & Bouquets`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image (lavender theme). Replace with a branded photo once assets are available. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #4a2f73 0%, #7a56b8 55%, #b89de6 100%)",
          color: "#ffffff",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 10, textTransform: "uppercase" }}>{siteConfig.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -2 }}>Gifts made by hand,</div>
          <div style={{ fontSize: 88, lineHeight: 1.1, letterSpacing: -2, fontStyle: "italic" }}>just for you.</div>
        </div>
        <div style={{ fontSize: 24, color: "#ece3fa" }}>Resin · Candles · Sketches · Bouquets · Hampers · Festive</div>
      </div>
    ),
    size,
  );
}
