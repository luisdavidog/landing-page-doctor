import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { FAQ } from "../constants/faq";

export function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section id="preguntas" style={{ padding: "44px 20px", background: "linear-gradient(160deg,#f0f9ff,#e0f2fe)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ display: "inline-block", background: "white", color: "#0284c7", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 20, marginBottom: 10 }}>FAQ</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(22px,6vw,30px)", fontWeight: 800, color: "#0c4a6e", lineHeight: 1.2, margin: 0 }}>
            Preguntas frecuentes
          </h2>
        </div>
      </Reveal>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {FAQ.map((f, i) => (
          <Reveal key={i} delay={i * 50}>
            <div
              style={{ background: "white", borderRadius: 14, border: `1.5px solid ${open === i ? "#0ea5e9" : "#e0f2fe"}`, overflow: "hidden", transition: "border-color .2s", boxShadow: open === i ? "0 4px 16px rgba(14,165,233,.15)" : "none" }}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div style={{ padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", gap: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#0c4a6e", lineHeight: 1.4 }}>{f.q}</span>
                <span style={{ color: "#0ea5e9", fontSize: 20, flexShrink: 0, transform: open === i ? "rotate(45deg)" : "none", transition: "transform .25s" }}>+</span>
              </div>
              {open === i && (
                <div style={{ padding: "0 16px 16px", fontSize: 13.5, color: "#475569", lineHeight: 1.65, borderTop: "1px solid #e0f2fe" }}>
                  <br/>{f.a}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
