import { useWindowDimensions } from 'react-native';

/** Ab hier gilt das Fenster als "Desktop-Web" — darunter wird einspaltig gestapelt. */
export const WIDE_BREAKPOINT = 900;
export const MID_BREAKPOINT = 640;

/** Inhaltsbreite wie bei einer Landing-Page: zentriert, gedeckelt, nicht randlos. */
export const CONTENT_MAX_WIDTH = 1120;

export function useLayout() {
  const { width } = useWindowDimensions();
  return {
    width,
    isWide: width >= WIDE_BREAKPOINT,
    isMid: width >= MID_BREAKPOINT,
    /** Spaltenzahl für das Modus-Grid. */
    columns: width >= WIDE_BREAKPOINT ? 3 : width >= MID_BREAKPOINT ? 2 : 1,
    gutter: width >= MID_BREAKPOINT ? 24 : 16,
  };
}
