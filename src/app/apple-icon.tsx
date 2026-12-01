import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c0b09",
          borderRadius: 36,
          border: "4px solid rgba(232, 194, 122, 0.35)",
          color: "#e8c27a",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: "-0.06em",
          fontFamily: "Georgia, 'Times New Roman', serif",
        }}
      >
        AO
      </div>
    ),
    { ...size },
  );
}
