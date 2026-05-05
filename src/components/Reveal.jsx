import { useReveal } from "../hooks/useReveal";

export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .65s ${delay}ms ease, transform .65s ${delay}ms ease`,
      }}
    >
      {children}
    </div>
  );
}
