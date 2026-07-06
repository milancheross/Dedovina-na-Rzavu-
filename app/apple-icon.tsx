import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2F4739",
          color: "#F6F3EC",
          fontSize: 110,
          fontFamily: "serif",
          fontWeight: 600,
        }}
      >
        D
      </div>
    ),
    { ...size },
  );
}
