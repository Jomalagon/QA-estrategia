import { useState } from "react";
import InfographicES from "./components/InfographicES";
import InfographicEN from "./components/InfographicEN";

export default function App() {
  const [lang, setLang] = useState("es");

  return (
    <div style={{ position: "relative" }}>
      {/* Language toggle — fixed, always visible */}
      <div style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        display: "flex",
        borderRadius: 40,
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
        border: "1px solid rgba(255,255,255,0.15)",
      }}>
        <button
          onClick={() => setLang("es")}
          style={{
            padding: "9px 20px",
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "system-ui, sans-serif",
            letterSpacing: 1,
            border: "none",
            cursor: "pointer",
            transition: "all 0.25s",
            background: lang === "es" ? "#00D4AA" : "rgba(10,22,40,0.85)",
            color: lang === "es" ? "#0A1628" : "#8899AA",
            backdropFilter: "blur(12px)",
          }}
        >
          ES
        </button>
        <button
          onClick={() => setLang("en")}
          style={{
            padding: "9px 20px",
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "system-ui, sans-serif",
            letterSpacing: 1,
            border: "none",
            cursor: "pointer",
            transition: "all 0.25s",
            background: lang === "en" ? "#FF6C0E" : "rgba(10,22,40,0.85)",
            color: lang === "en" ? "#FFFFFF" : "#8899AA",
            backdropFilter: "blur(12px)",
          }}
        >
          EN
        </button>
      </div>

      {lang === "es" ? <InfographicES /> : <InfographicEN />}
    </div>
  );
}
