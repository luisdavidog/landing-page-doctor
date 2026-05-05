import { EyeIcon } from "../assets/icons";

export function Footer() {
  return (
    <footer style={{ background: "#0c4a6e", padding: "28px 20px", textAlign: "center" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 12 }}>
        <div style={{ background: "rgba(255,255,255,.15)", borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", color: "#bae6fd" }}>
          <EyeIcon />
        </div>
        <div style={{ fontFamily: "'Playfair Display',serif", color: "white", fontWeight: 700, fontSize: 15 }}>Dr. Alejandro Rivas</div>
      </div>
      <div style={{ fontSize: 12, color: "rgba(186,230,253,.7)", lineHeight: 1.8 }}>
        Oftalmólogo Certificado · CMO · CDMX & Monterrey<br/>
        📞 (55) 1234-5678 · ✉️ contacto@drojos.mx<br/>
        <br/>
        <span style={{ fontSize: 11, color: "rgba(186,230,253,.4)" }}>
          © 2026 Dr. Alejandro Rivas · Ejemplo de portafolio · Todos los derechos reservados
        </span>
      </div>
    </footer>
  );
}
