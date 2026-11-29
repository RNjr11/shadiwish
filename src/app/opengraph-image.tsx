import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function HomeOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#2a0408",
          backgroundImage:
            "radial-gradient(circle at 50% 45%, #5a0912 0%, #160205 100%)",
          border: "18px solid #d97706",
          padding: "48px",
          color: "#fef3c7",
        }}
      >
        <div
          style={{
            fontSize: "24px",
            letterSpacing: "5px",
            color: "#f59e0b",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          SHADIWISH
        </div>

        <div
          style={{
            fontSize: "64px",
            fontWeight: "900",
            color: "#fffbeb",
            textAlign: "center",
            lineHeight: 1.15,
            marginBottom: "20px",
          }}
        >
          Indian Wedding Wishlist &amp; Shagun Card
        </div>

        <div
          style={{
            fontSize: "28px",
            color: "#fde047",
            textAlign: "center",
            maxWidth: "850px",
          }}
        >
          Direct zero-commission UPI shagun, milestones &amp; blessings wall
        </div>
      </div>
    ),
    { ...size }
  );
}
