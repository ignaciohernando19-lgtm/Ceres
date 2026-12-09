import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// Colores de uso en videos, alineados con la paleta oficial (PALETA, abajo)
export const COLORS = {
  crema: "#F7EBD8",
  pergamino: "#F0D8B3",
  terracota: "#8B4D30",
  marron: "#4A2C1E",
  carbon: "#2A1A12",
};

// Títulos: serif clásica en versalitas. Bajadas: serif itálica.
export const { fontFamily: TITULO } = loadCinzel("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: BAJADA } = loadCormorant("italic", {
  weights: ["500", "600"],
  subsets: ["latin"],
});

// Datos, precios y textos chicos
export const { fontFamily: TEXTO } = loadMontserrat("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

// Paleta oficial (terracota y pergamino medidos sobre el logo original)
export const PALETA = [
  { nombre: "Terracota Ceres", hex: "#8B4D30", uso: "Logo, títulos, color principal" },
  { nombre: "Pergamino", hex: "#F0D8B3", uso: "Fondo principal de la marca" },
  { nombre: "Marrón Horno", hex: "#4A2C1E", uso: "Textos largos, fondos oscuros" },
  { nombre: "Harina", hex: "#F7EBD8", uso: "Fondos claros, aire, papelería" },
  { nombre: "Ladrillo", hex: "#A9502D", uso: "Acentos y llamados a la acción" },
  { nombre: "Romero", hex: "#6E6B3B", uso: "Acento natural: hierbas, laurel" },
] as const;
