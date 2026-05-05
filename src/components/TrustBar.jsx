export function TrustBar() {
  const items = [
    { icon: "🏅", label: "CMO Certificado" },
    { icon: "🏥", label: "2 Sedes en México" },
    { icon: "👁️", label: "+6,000 Pacientes" },
    { icon: "💳", label: "Seguros Médicos" },
  ];
  return (
    <div style={{ background: "#0c4a6e", padding: "18px 20px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>{it.icon}</span>
            <span style={{ fontSize: 13, color: "#bae6fd", fontWeight: 600 }}>{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
