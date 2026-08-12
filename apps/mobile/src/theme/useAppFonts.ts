import {
  useFonts,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from '@expo-google-fonts/poppins';
import { Nunito_400Regular, Nunito_600SemiBold } from '@expo-google-fonts/nunito';

// Ein Hook, eine Quelle der Wahrheit für die App-Schriften.
// Poppins (geometrisch, runde Punzen) für Headlines und Nunito (weiche Enden) für Fließtext —
// bewusst weicher als die vorherige Barlow-Condensed-Scoreboard-Optik. Beide SIL Open Font
// License, lizenzfrei nutzbar.
export function useAppFonts() {
  const [fontsLoaded] = useFonts({
    HeadlineRegular: Poppins_500Medium,
    HeadlineSemiBold: Poppins_600SemiBold,
    HeadlineBold: Poppins_700Bold,
    HeadlineExtraBold: Poppins_800ExtraBold,
    BodyRegular: Nunito_400Regular,
    BodySemiBold: Nunito_600SemiBold,
  });
  return fontsLoaded;
}
