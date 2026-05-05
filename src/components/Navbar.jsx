import { useScrolled } from "../hooks/useScrolled";
import { EyeIcon } from "../assets/icons";

export function Navbar({ onCTA }) {
  const scrolled = useScrolled(10);
  
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 200,
      background: scrolled ? "rgba(255,255,255,0.96)" : "white",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid #e0f2fe",
      padding: "14px 20px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      transition: "box-shadow .3s",
      boxShadow: scrolled ? "0 2px 16px rgba(14,165,233,.1)" : "none",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ background: "linear-gradient(135deg,#0ea5e9,#38bdf8)", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
          <EyeIcon />
        </div>
        <div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 15, fontWeight: 700, color: "#0c4a6e", lineHeight: 1.1 }}>Dr. Alejandro Rivas</div>
          <div style={{ fontSize: 11, color: "#0ea5e9", fontWeight: 600, letterSpacing: ".05em", textTransform: "uppercase" }}>Oftalmólogo Certificado</div>
        </div>
      </div>
      <button onClick={onCTA} style={{
        background: "linear-gradient(135deg,#0ea5e9,#0284c7)",
        color: "white", border: "none", borderRadius: 24,
        padding: "9px 18px", fontSize: 13, fontWeight: 700,
        cursor: "pointer", letterSpacing: ".02em",
        boxShadow: "0 4px 12px rgba(14,165,233,.4)",
      }}>
        Agendar Cita
      </button>
    </nav>
  );
}
