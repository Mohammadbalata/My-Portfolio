import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          background:
            "linear-gradient(135deg, #3a5cf2 0%, #8b5cf6 100%)",
          color: "white",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: -1,
          borderRadius: 7,
        }}
      >
        M
      </div>
    ),
    { ...size },
  );
}
