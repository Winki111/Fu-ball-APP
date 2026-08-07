import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';

// Ein Hook, eine Quelle der Wahrheit für den Pixel-Font.
// PressStart2P ist eine waschechte 8-Bit-Arcade-Schrift (SIL Open Font License), lizenzfrei nutzbar.
export function useAppFonts() {
  const [fontsLoaded] = useFonts({
    PixelFont: PressStart2P_400Regular,
  });
  return fontsLoaded;
}
