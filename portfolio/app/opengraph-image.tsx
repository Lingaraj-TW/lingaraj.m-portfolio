import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Linga Raj M — Senior Technical Writer & AI Documentation Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const CAPABILITIES = [
  "8+ Years Experience",
  "AI Documentation & Agents",
  "REST API / OpenAPI",
  "Docs-as-Code (Hugo · Git)",
  "SaaS Knowledge Bases",
];

export default async function OpenGraphImage() {
  let photoSrc: string | null = null;
  try {
    const buf = await readFile(
      join(process.cwd(), "public/images/profile-photo.jpg"),
    );
    photoSrc = `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    photoSrc = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #09080F 0%, #141026 55%, #1B112E 100%)",
          color: "#F8FAFC",
          position: "relative",
        }}
      >
        {/* Top bar: brand badge + domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(192, 132, 252, 0.35)",
              background: "rgba(147, 51, 234, 0.16)",
              fontSize: "20px",
              fontWeight: 600,
              color: "#E9D5FF",
            }}
          >
            Portfolio · Chennai, India
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#C4B5D4",
              fontWeight: 500,
            }}
          >
            lingaraj-m-portfolio.vercel.app
          </div>
        </div>

        {/* Center hero row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "44px",
            width: "100%",
          }}
        >
          {photoSrc ? (
            <div
              style={{
                display: "flex",
                width: "176px",
                height: "176px",
                borderRadius: "999px",
                padding: "5px",
                background: "linear-gradient(135deg, #9333EA 0%, #EC4899 100%)",
                flexShrink: 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoSrc}
                alt="Linga Raj M"
                width={166}
                height={166}
                style={{
                  width: "166px",
                  height: "166px",
                  borderRadius: "999px",
                  objectFit: "cover",
                }}
              />
            </div>
          ) : null}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: "62px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.08,
                color: "#FFFFFF",
              }}
            >
              Linga Raj M
            </div>
            <div
              style={{
                fontSize: "30px",
                fontWeight: 600,
                color: "#C084FC",
                lineHeight: 1.25,
              }}
            >
              Senior Technical Writer &amp; AI Documentation Engineer
            </div>
            <div
              style={{
                fontSize: "22px",
                color: "#CBD5E1",
                lineHeight: 1.45,
                marginTop: "4px",
              }}
            >
              Designing SaaS documentation ecosystems, OpenAPI references,
              Docs-as-Code portals, and AI-assisted documentation workflows.
            </div>
          </div>
        </div>

        {/* Bottom capability pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          {CAPABILITIES.map((pill) => (
            <div
              key={pill}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: "999px",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                background: "rgba(255, 255, 255, 0.06)",
                fontSize: "19px",
                fontWeight: 500,
                color: "#F1F5F9",
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
