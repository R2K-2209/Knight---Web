import { ImageResponse } from "next/og";

export const alt = "Knight Browser — Child-Safe Browser With Built-In Protection";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PILLS = [
  "Windows",
  "iOS",
  "Android",
  "SafeSearch Locked",
  "Zero Trackers",
  "Free",
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#07090d",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(56, 249, 255, 0.16), transparent 45%), radial-gradient(circle at 15% 85%, rgba(176, 248, 55, 0.14), transparent 45%)",
          padding: "56px 64px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          border: "1px solid #1e293b",
        }}
      >
        {/* Top bar */}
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
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#0f172a",
                border: "2px solid #b0f837",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#b0f837",
                fontSize: "22px",
                fontWeight: 800,
              }}
            >
              K
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: "#ffffff",
                }}
              >
                KNIGHT BROWSER
              </span>
              <span
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.14em",
                  color: "#38f9ff",
                }}
              >
                EXTENSION-FREE · BUILT-IN CORE
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "rgba(176, 248, 55, 0.12)",
              border: "1px solid rgba(176, 248, 55, 0.45)",
              color: "#b0f837",
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            SAFESEARCH ON
          </div>
        </div>

        {/* Center obsidian hero card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            padding: "40px 44px",
            borderRadius: "20px",
            backgroundColor: "rgba(15, 20, 29, 0.9)",
            border: "1px solid rgba(148, 163, 184, 0.22)",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 900,
              letterSpacing: "0.04em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            BROWSE WITHOUT FEAR
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 600,
              color: "#cbd5e1",
              lineHeight: 1.3,
            }}
          >
            Child-Safe Browser With Built-In Protection
          </div>
        </div>

        {/* Bottom pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "center",
          }}
        >
          {PILLS.map((pill) => (
            <div
              key={pill}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 18px",
                borderRadius: "999px",
                backgroundColor: "#111827",
                border: "1px solid #334155",
                color: "#e2e8f0",
                fontSize: "16px",
                fontWeight: 600,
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
