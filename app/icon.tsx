import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#234232",
          color: "#F8F6F2",
          fontSize: 300,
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
