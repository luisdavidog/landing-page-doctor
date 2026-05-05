import { CheckIcon, StarIcon, WhatsappIcon, PhoneIcon } from "../assets/icons";

export function Hero({ onCTA, onCall }) {
  return (
    <section style={{ background: "linear-gradient(160deg, #f0f9ff 0%, #e0f2fe 50%, #f8fafc 100%)", padding: "36px 20px 40px", position: "relative", overflow: "hidden" }}>
      {/* Decorative circles */}
      <div style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: "rgba(14,165,233,.08)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -40, left: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(56,189,248,.1)", pointerEvents: "none" }} />

      {/* Badge */}
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "white", border: "1.5px solid #bae6fd", borderRadius: 24, padding: "5px 14px", fontSize: 12, fontWeight: 600, color: "#0284c7", marginBottom: 20, boxShadow: "0 2px 8px rgba(14,165,233,.12)" }}>
        ✅ Certificado por el Consejo Mexicano de Oftalmología
      </div>

      {/* Doctor silhouette + headline side by side */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 0, marginBottom: 20, position: "relative" }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(26px,7vw,38px)", fontWeight: 900, color: "#0c4a6e", lineHeight: 1.15, marginBottom: 14 }}>
            ¿Problemas de<br/><span style={{ color: "#0ea5e9" }}>visión</span> que afectan<br/>tu vida diaria?
          </h1>
          <p style={{ fontSize: 14, color: "#334155", lineHeight: 1.7, fontWeight: 400, maxWidth: 280, marginBottom: 0 }}>
            En <strong>CDMX y Monterrey</strong>, el Dr. Rivas te ayuda a ver mejor con tecnología de vanguardia y atención personalizada.
          </p>
        </div>
        {/* Doctor illustration */}
        <div style={{ width: 130, flexShrink: 0, position: "relative" }}>
          <div style={{ width: 120, height: 150, background: "linear-gradient(160deg,#bae6fd,#0ea5e9)", borderRadius: "60px 60px 40px 40px", margin: "0 auto", position: "relative", overflow: "hidden", boxShadow: "0 8px 32px rgba(14,165,233,.25)" }}>
            <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
              <ellipse cx="60" cy="52" rx="26" ry="30" fill="rgba(255,255,255,0.92)"/>
              <ellipse cx="60" cy="33" rx="26" ry="15" fill="rgba(180,145,100,0.7)"/>
              <path d="M20 105 Q30 80 55 72 L60 76 L65 72 Q90 80 100 105 L108 160 L12 160 Z" fill="rgba(255,255,255,0.95)"/>
              <path d="M60 76 L48 88 L45 115 L60 108 L75 115 L72 88 Z" fill="rgba(186,230,253,0.7)"/>
              <path d="M45 80 Q38 92 30 112 L40 115 Q46 96 52 84 Z" fill="rgba(255,255,255,0.95)"/>
              <path d="M75 80 Q82 92 90 112 L80 115 Q74 96 68 84 Z" fill="rgba(255,255,255,0.95)"/>
              {/* Stethoscope */}
              <path d="M48 88 Q44 100 50 112 Q57 122 60 120 Q63 122 70 112 Q76 100 72 88" stroke="rgba(14,165,233,0.9)" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <circle cx="60" cy="120" r="6" fill="rgba(14,165,233,0.8)"/>
              {/* Eye chart in hand */}
              <rect x="14" y="106" width="24" height="30" rx="3" fill="white" opacity=".9"/>
              <text x="26" y="118" textAnchor="middle" fontSize="6" fill="#0ea5e9" fontWeight="bold">E</text>
              <text x="26" y="126" textAnchor="middle" fontSize="5" fill="#0c4a6e">F P</text>
              <text x="26" y="132" textAnchor="middle" fontSize="4" fill="#334155">T O Z</text>
            </svg>
          </div>
          <div style={{ background: "white", border: "1.5px solid #bae6fd", borderRadius: 10, padding: "6px 10px", textAlign: "center", marginTop: 8, boxShadow: "0 4px 12px rgba(14,165,233,.12)" }}>
            <div style={{ fontSize: 10, color: "#0284c7", fontWeight: 700 }}>🟢 Acepta pacientes</div>
            <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>Próxima cita: Hoy</div>
          </div>
        </div>
      </div>

      {/* Bullets */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
        {["Especialista Certificado por el Consejo Mexicano de Oftalmología.", "Diagnóstico rápido: cataratas, glaucoma, LASIK y más.", "Atención puntual y personalizada en cada consulta.", "Aceptamos la mayoría de seguros de gastos médicos mayores."].map((t, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            <div style={{ marginTop: 1, flexShrink: 0 }}><CheckIcon /></div>
            <span style={{ fontSize: 14, color: "#1e293b", lineHeight: 1.5 }}>{t}</span>
          </div>
        ))}
      </div>

      {/* Social proof */}
      <div style={{ background: "white", borderRadius: 14, padding: "14px 16px", marginBottom: 24, border: "1px solid #e0f2fe", boxShadow: "0 2px 12px rgba(14,165,233,.08)" }}>
        <div style={{ display: "flex", gap: 2, marginBottom: 4 }}>
          {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
          <span style={{ fontSize: 13, fontWeight: 700, color: "#0c4a6e", marginLeft: 6 }}>4.9 / 5</span>
        </div>
        <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.55, margin: 0, fontStyle: "italic" }}>
          "El <strong>90% de nuestros pacientes</strong> nota una mejora significativa desde la primera semana. No dejes tu salud visual para después."
        </p>
      </div>

      {/* CTAs */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <button onClick={onCTA} style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          background: "linear-gradient(135deg,#16a34a,#15803d)",
          color: "white", border: "none", borderRadius: 50,
          padding: "16px 20px", fontSize: 16, fontWeight: 800, cursor: "pointer",
          boxShadow: "0 6px 24px rgba(22,163,74,.4)", letterSpacing: ".01em",
          animation: "pulse-green 2.5s infinite",
        }}>
          <WhatsappIcon />
          SOLICITAR CITA POR WHATSAPP
        </button>
        <button onClick={onCall} style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          background: "transparent", color: "#0284c7",
          border: "2px solid #0ea5e9", borderRadius: 50,
          padding: "13px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer",
        }}>
          <PhoneIcon />
          O llama directamente
        </button>
      </div>

      <style>{`
        @keyframes pulse-green {
          0%,100% { box-shadow: 0 6px 24px rgba(22,163,74,.4); }
          50% { box-shadow: 0 6px 32px rgba(22,163,74,.65); }
        }
      `}</style>
    </section>
  );
}
