import { useWindowDimensions, PixelRatio } from 'react-native';

const BASE_WIDTH = 375; // iPhone SE/X as base
const BASE_HEIGHT = 812;
const MAX_WIDTH_MOBILE = 480; // Cap scaling for large mobile screens
const TABLET_BREAKPOINT = 768;
const DESKTOP_BREAKPOINT = 1024;
const MIN_WIDTH = 320; // Minimum scale

export function useResponsive() {
  const { width, height } = useWindowDimensions();
  
  const scaleWidth = (size: number): number => {
    const isDesktop = width >= DESKTOP_BREAKPOINT;
    const isTablet = width >= TABLET_BREAKPOINT && width < DESKTOP_BREAKPOINT;
    
    if (isDesktop) {
      // En escritorio: usar tamaño base directamente, no escalar demasiado
      return size;
    }
    if (isTablet) {
      // En tablet: ajuste moderado
      const ratio = Math.min(1.2, width / 768);
      return Math.round(size * ratio);
    }
    // En móviles: escalado normal
    const effectiveWidth = Math.min(width, MAX_WIDTH_MOBILE);
    const ratio = effectiveWidth / BASE_WIDTH;
    return Math.round(size * ratio);
  };

  const scaleHeight = (size: number): number => {
    const isDesktop = width >= DESKTOP_BREAKPOINT;
    if (isDesktop) {
      return size;
    }
    const ratio = height / BASE_HEIGHT;
    return Math.round(size * ratio);
  };

  const scaleFont = (size: number): number => {
    const isDesktop = width >= DESKTOP_BREAKPOINT;
    const isTablet = width >= TABLET_BREAKPOINT && width < DESKTOP_BREAKPOINT;
    
    if (isDesktop) {
      // En escritorio: usar tamaño de fuente base
      return size;
    }
    if (isTablet) {
      // En tablet: ajuste moderado
      const ratio = Math.min(1.15, width / 768);
      return Math.round(PixelRatio.roundToNearestPixel(size * ratio));
    }
    // En móviles: escalado normal
    const effectiveWidth = Math.min(width, MAX_WIDTH_MOBILE);
    const ratio = effectiveWidth / BASE_WIDTH;
    return Math.round(PixelRatio.roundToNearestPixel(size * ratio));
  };

  const isDesktop = width >= DESKTOP_BREAKPOINT;
  const isTablet = width >= TABLET_BREAKPOINT && width < DESKTOP_BREAKPOINT;
  const isMobile = width < TABLET_BREAKPOINT;

  const getResponsiveValue = <T>(small: T, medium: T, large: T): T => {
    if (width >= DESKTOP_BREAKPOINT) return large;
    if (width >= TABLET_BREAKPOINT) return medium;
    return small;
  };

  return {
    width,
    height,
    scaleWidth,
    scaleHeight,
    scaleFont,
    isDesktop,
    isTablet,
    isMobile,
    getResponsiveValue,
  };
}

export { TABLET_BREAKPOINT, DESKTOP_BREAKPOINT };
