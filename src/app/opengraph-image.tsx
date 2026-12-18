import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f1f2ef",
          color: "#1c1d1a",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div style={{ width: 22, height: 22, background: "#1c1d1a" }} />
          {site.name.toUpperCase()}
        </div>
        <div style={{ fontSize: 76, lineHeight: 1, letterSpacing: "-0.04em", maxWidth: 1000 }}>{site.intro.headline}</div>
        <div style={{ fontSize: 26, color: "#6a6d67" }}>{`${site.role} — ${site.location}`}</div>
      </div>
    ),
    size,
  );
}
