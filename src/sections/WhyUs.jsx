import { Reveal } from "../components/Reveal";

export function WhyUs() {
  const points = [
    { icon: "🔬", title: "Tecnología OCT de Vanguardia", desc: "Tomografía de coherencia óptica para diagnóstico preciso sin incomodidad." },
    { icon: "⚡", title: "Consulta el Mismo Día", desc: "Agenda y recibe atención rápida. Sin largas esperas. Tu tiempo vale." },
    { icon: "💬", title: "Orientación en tu Idioma", desc: "Explicamos todo claramente. Sin tecnicismos, con paciencia y respeto." },
    { icon: "📍", title: "CDMX y Monterrey", desc: "Dos sedes estratégicas para que tengas acceso cerca de donde vives." },
  ];
  return (
    <section style={{ padding: "44px 20px", background: "linear-gradient(160deg,#f0f9ff,#e0f2fe)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ display: "inline-block", background: "white", color: "#0284c7", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 20, marginBottom: 10 }}>¿Por qué elegirnos?</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(22px,6vw,30px)", fontWeight: 800, color: "#0c4a6e", lineHeight: 1.2, margin: 0 }}>
            La diferencia está en<br/>los detalles
          </h2>
        </div>
      </Reveal>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {points.map((p, i) => (
          <Reveal key={i} delay={i * 70}>
            <div style={{ background: "white", borderRadius: 16, padding: "18px 16px", display: "flex", gap: 14, alignItems: "flex-start", border: "1px solid #e0f2fe", boxShadow: "0 2px 10px rgba(14,165,233,.07)" }}>
              <div style={{ fontSize: 26, flexShrink: 0 }}>{p.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0c4a6e", marginBottom: 4 }}>{p.title}</div>
                <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.55 }}>{p.desc}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
