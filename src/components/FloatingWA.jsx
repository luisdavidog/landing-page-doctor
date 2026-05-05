import { useScrolled } from "../hooks/useScrolled";
import { WhatsappIcon } from "../assets/icons";

export function FloatingWA({ onCTA }) {
  const show = useScrolled(300);
  
  return show ? (
    <button onClick={onCTA} style={{
      position: "fixed", bottom: 24, right: 20, zIndex: 999,
      background: "linear-gradient(135deg,#16a34a,#15803d)",
      color: "white", border: "none", borderRadius: "50%",
      width: 60, height: 60, display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer", boxShadow: "0 6px 24px rgba(22,163,74,.5)",
      animation: "bounce-wa 2s infinite",
    }}>
      <WhatsappIcon />
      <style>{`
        @keyframes bounce-wa {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </button>
  ) : null;
}
