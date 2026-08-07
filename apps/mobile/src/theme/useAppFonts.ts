import {
  useFonts,
  BarlowCondensed_400Regular,
  BarlowCondensed_600SemiBold,
  BarlowCondensed_700Bold,
  BarlowCondensed_800ExtraBold,
} from '@expo-google-fonts/barlow-condensed';
import { Barlow_400Regular, Barlow_600SemiBold } from '@expo-google-fonts/barlow';

// Ein Hook, eine Quelle der Wahrheit für die App-Schriften.
// Barlow Condensed für Headlines/Zahlen (Sportbroadcast-/Scoreboard-Optik),
// Barlow für Fließtext/Labels — beide SIL Open Font License, lizenzfrei nutzbar.
export function useAppFonts() {
  const [fontsLoaded] = useFonts({
    HeadlineRegular: BarlowCondensed_400Regular,
    HeadlineSemiBold: BarlowCondensed_600SemiBold,
    HeadlineBold: BarlowCondensed_700Bold,
    HeadlineExtraBold: BarlowCondensed_800ExtraBold,
    BodyRegular: Barlow_400Regular,
    BodySemiBold: Barlow_600SemiBold,
  });
  return fontsLoaded;
}
