import { Reveal } from "../components/Reveal";
import { WhatsappIcon, PhoneIcon } from "../assets/icons";

export function CTASection({ onCTA, onCall }) {
  return (
    <section id="contacto" style={{ padding: "44px 20px", background: "linear-gradient(135deg,#0c4a6e 0%,#0ea5e9 100%)", textAlign: "center" }}>
      <Reveal>
        <div style={{ fontSize: 40, marginBottom: 12 }}>👁️</div>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(22px,6vw,30px)", fontWeight: 800, color: "white", lineHeight: 1.2, marginBottom: 12 }}>
          Tu visión es demasiado<br/>valiosa para esperar
        </h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,.85)", lineHeight: 1.7, marginBottom: 28, maxWidth: 300, margin: "0 auto 28px" }}>
          Agenda hoy y recibe una evaluación visual completa. Primer paso hacia ver mejor.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 320, margin: "0 auto" }}>
          <button onClick={onCTA} style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            background: "linear-gradient(135deg,#16a34a,#15803d)",
            color: "white", border: "none", borderRadius: 50,
            padding: "16px 20px", fontSize: 16, fontWeight: 800, cursor: "pointer",
            boxShadow: "0 6px 24px rgba(0,0,0,.25)",
          }}>
            <WhatsappIcon /> AGENDAR POR WHATSAPP
          </button>
          <button onClick={onCall} style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            background: "rgba(255,255,255,.12)", color: "white",
            border: "2px solid rgba(255,255,255,.4)", borderRadius: 50,
            padding: "13px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer",
          }}>
            <PhoneIcon /> Llamar directamente
          </button>
        </div>
        <div style={{ marginTop: 20, fontSize: 12, color: "rgba(255,255,255,.6)" }}>
          ⏰ Respuesta en menos de 10 minutos · Lun–Sáb 8am–6pm
        </div>
      </Reveal>
    </section>
  );
}
