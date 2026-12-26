import { ImageResponse } from "next/og";

export const alt =
  "Rifqi Aditya Febrian — Full-Stack Web & Mobile Developer";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F4F3EF",
          color: "#141414",
          padding: "64px 72px",
          border: "12px solid #141414",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #141414",
            paddingBottom: "20px",
            fontSize: "24px",
            fontWeight: 700,
          }}
        >
          <span>{"<Rifqi/>"}</span>
          <span style={{ color: "#C84B31" }}>Jakarta, Indonesia</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#C84B31",
            }}
          >
            Siswa RPL · SMK Negeri 17 Jakarta
          </div>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
            }}
          >
            Rifqi Aditya Febrian
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#4A4A48",
            }}
          >
            Full-Stack Web & Mobile Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #D9D7D0",
            paddingTop: "20px",
            fontSize: "22px",
            color: "#4A4A48",
          }}
        >
          <span>Next.js · TypeScript · Laravel · Kotlin · Jetpack Compose</span>
          <span style={{ color: "#141414", fontWeight: 700 }}>
            rifqi-dev.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
