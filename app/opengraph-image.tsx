import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — kuća za odmor na reci Rzav`;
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
          background:
            "linear-gradient(135deg, #12211A 0%, #234232 55%, #4A8FB5 140%)",
          padding: "72px",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#7FB4D3",
          }}
        >
          Kruščica · Reka Rzav · Est. 1952
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 128,
              lineHeight: 1,
              color: "#F8F6F2",
              fontWeight: 600,
            }}
          >
            Mir. Reka. Priroda.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 38,
              color: "rgba(246,243,236,0.85)",
            }}
          >
            Doživite odmor na najčistijoj reci u Srbiji.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            color: "#F8F6F2",
            fontSize: 32,
          }}
        >
          <div style={{ display: "flex" }}>Dedovina na Rzavu 1952</div>
          <div style={{ display: "flex", color: "#7FB4D3", fontSize: 28 }}>
            Privatna plaža · Priroda · Mir
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
