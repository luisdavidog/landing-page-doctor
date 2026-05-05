import { Reveal } from "../components/Reveal";
import { SERVICES } from "../constants/services";

export function Services() {
  return (
    <section id="servicios" style={{ padding: "44px 20px", background: "white" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ display: "inline-block", background: "#e0f2fe", color: "#0284c7", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 20, marginBottom: 10 }}>Nuestros Tratamientos</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(22px,6vw,30px)", fontWeight: 800, color: "#0c4a6e", lineHeight: 1.2, margin: 0 }}>
            Atención oftalmológica<br/>integral y especializada
          </h2>
        </div>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {SERVICES.map((s, i) => (
          <Reveal key={i} delay={i * 60}>
            <div style={{
              background: "linear-gradient(145deg,#f0f9ff,#e0f2fe)",
              border: "1.5px solid #bae6fd", borderRadius: 16,
              padding: "18px 14px", textAlign: "center",
              transition: "transform .2s, box-shadow .2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(14,165,233,.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0c4a6e", marginBottom: 6, lineHeight: 1.3 }}>{s.title}</div>
              <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.55 }}>{s.desc}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
