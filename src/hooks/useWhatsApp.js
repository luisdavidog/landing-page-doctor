export function useWhatsApp() {
  const handleWA = () => {
    window.open("https://wa.me/5215512345678?text=Hola%20Dr.%20Rivas%2C%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20de%20oftalmolog%C3%ADa.", "_blank");
  };
  
  const handleCall = () => {
    window.open("tel:+5215512345678");
  };

  return { handleWA, handleCall };
}
