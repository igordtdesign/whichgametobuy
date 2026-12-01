import { ImageResponse } from "next/og";

export const alt = "WhichGameToBuy — ache seu próximo jogo conversando";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagem de compartilhamento: espelha o produto (janela de chat + faísca).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0c08",
          backgroundImage:
            "radial-gradient(900px 520px at 15% -12%, rgba(227,179,65,0.16), transparent 60%), radial-gradient(820px 520px at 92% 116%, rgba(147,170,120,0.13), transparent 60%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 1000,
            borderRadius: 28,
            border: "1px solid #353e2c",
            background: "#181e14",
            boxShadow: "0 44px 90px -28px rgba(0,0,0,0.92)",
            overflow: "hidden",
          }}
        >
          {/* Barra da janela */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "20px 26px",
              borderBottom: "1px solid #353e2c",
              background: "rgba(33,40,25,0.5)",
            }}
          >
            <div style={{ width: 15, height: 15, borderRadius: 999, background: "#e8846b" }} />
            <div style={{ width: 15, height: 15, borderRadius: 999, background: "#e3b341" }} />
            <div style={{ width: 15, height: 15, borderRadius: 999, background: "#a8c62c" }} />
            <div
              style={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                color: "#a6b199",
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: 0.5,
              }}
            >
              WhichGameToBuy
            </div>
            <div style={{ width: 45 }} />
          </div>

          {/* Corpo */}
          <div style={{ display: "flex", flexDirection: "column", gap: 30, padding: "70px 76px" }}>
            <svg width="78" height="78" viewBox="0 0 64 64" fill="none">
              <path
                d="M32 6c2 12 9 19 22 21-13 2-20 9-22 21-2-12-9-19-22-21 13-2 20-9 22-21Z"
                fill="#cfe94e"
              />
            </svg>
            <div style={{ display: "flex", fontSize: 78, fontWeight: 800, color: "#f3efe2", letterSpacing: -2 }}>
              WhichGameToBuy<span style={{ color: "#cfe94e" }}>.</span>
            </div>
            <div style={{ display: "flex", fontSize: 36, color: "#a6b199", lineHeight: 1.3, maxWidth: 820 }}>
              Ache seu próximo jogo conversando — recomendações honestas da Steam, com o motivo de cada escolha.
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
