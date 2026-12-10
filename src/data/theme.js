// Colores leídos directo de las capturas del sitio real.
// Cambiar acá actualiza el color en todo el sitio.
export const C = {
  white: "#FFFFFF",
  ink: "#232323",
  body: "#5A5A5A",
  border: "#E7E7E7",

  tealStart: "#12C4B7",
  blueEnd: "#2E86F6",
  purple: "#8B3FE8",
  blue: "#2E9FE6",
  coral: "#F0705F",
  teal: "#14C2B5",

  pink: "#EC4899",
  green: "#22C55E",
  skyIcon: "#38BDF8",
  indigo: "#7C4DFF",

  grayHeader: "#9CA3AF",
  whatsapp: "#25D366",
};

export const WHATSAPP_NUMBER = "56978408983"; // dígitos, para el link wa.me
export const WHATSAPP_NUMBER_DISPLAY = "+56 9 7840 8983"; // formateado, para mostrar en pantalla
export const WHATSAPP_MESSAGE =
  "Hola! Me gustaría más información sobre Guardería Reino Infantil.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;
