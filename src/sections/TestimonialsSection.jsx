import { Reveal } from "../components/Reveal";
import { StarIcon } from "../assets/icons";
import { TESTIMONIALS } from "../constants/testimonials";

export function TestimonialsSection() {
  return (
    <section id="testimonios" style={{ padding: "44px 20px", background: "white" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ display: "inline-block", background: "#fef9c3", color: "#92400e", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 20, marginBottom: 10 }}>Testimonios Reales</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(22px,6vw,30px)", fontWeight: 800, color: "#0c4a6e", lineHeight: 1.2, margin: 0 }}>
            Lo que dicen<br/>nuestros pacientes
          </h2>
        </div>
      </Reveal>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={i * 80}>
            <div style={{ background: "linear-gradient(145deg,#f0f9ff,#fafafa)", border: "1.5px solid #bae6fd", borderRadius: 16, padding: "18px 16px" }}>
              <div style={{ display: "flex", gap: 3, marginBottom: 10 }}>
                {[...Array(t.stars)].map((_, j) => <StarIcon key={j} />)}
              </div>
              <p style={{ fontSize: 13.5, color: "#1e293b", lineHeight: 1.65, fontStyle: "italic", marginBottom: 12, margin: "0 0 12px" }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#0ea5e9,#0284c7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 14 }}>
                  {t.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#0c4a6e" }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>{t.city} · Paciente verificado ✅</div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
