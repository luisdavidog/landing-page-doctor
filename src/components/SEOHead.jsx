import { useEffect } from "react";
import { SEO_METADATA } from "../constants/seo";

export function SEOHead() {
  useEffect(() => {
    document.title = "Dr. Alejandro Rivas | Oftalmólogo Certificado – CDMX y Monterrey";
    SEO_METADATA.forEach(({ name, property, content }) => {
      const el = document.createElement("meta");
      if (name) el.setAttribute("name", name);
      if (property) el.setAttribute("property", property);
      el.setAttribute("content", content);
      document.head.appendChild(el);
    });
  }, []);
  return null;
}
