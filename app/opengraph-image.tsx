import { ImageResponse } from "next/og";
import { images } from "@/lib/site";

export const alt =
  "Peony Bridal Boutique — wedding dresses, veils and bridal accessories in Ikoyi, Lagos";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#faf5ee",
          color: "#d8a010",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: 690,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 56px",
            borderRight: "4px solid #d8a010",
          }}
        >
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: 1, lineHeight: 1 }}>
            PEONY BRIDAL
          </div>
          <div style={{ fontSize: 46, marginTop: 12, fontWeight: 400 }}>Boutique</div>
          <div style={{ width: 72, height: 2, backgroundColor: "#d8a010", marginTop: 34 }} />
          <div
            style={{
              marginTop: 30,
              fontSize: 27,
              lineHeight: 1.45,
              color: "#3c2d26",
              fontFamily: "Helvetica, Arial, sans-serif",
            }}
          >
            Wedding dresses, veils &amp; bridal accessories
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 25,
              color: "#a3740f",
              fontFamily: "Helvetica, Arial, sans-serif",
            }}
          >
            Ikoyi, Lagos · By appointment
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images.hero}
          alt=""
          width={510}
          height={630}
          style={{ width: 510, height: 630, objectFit: "cover", backgroundColor: "#120d0b" }}
        />
      </div>
    ),
    { ...size },
  );
}
