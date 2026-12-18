import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";

const cinzel = loadCinzel("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const plusJakartaSans = loadPlusJakartaSans("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONTS = {
  display: cinzel.fontFamily,
  body: plusJakartaSans.fontFamily,
} as const;
