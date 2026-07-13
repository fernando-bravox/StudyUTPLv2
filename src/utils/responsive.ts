import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const BASE_WIDTH = 375; // iPhone SE/X as base
const BASE_HEIGHT = 812;
const MAX_WIDTH = 480; // Cap scaling for large screens
const MIN_WIDTH = 320; // Minimum scale

function getEffectiveWidth(width: number) {
  if (width > MAX_WIDTH) {
    return MAX_WIDTH;
  }
  if (width < MIN_WIDTH) {
    return MIN_WIDTH;
  }
  return width;
}

export function scaleWidth(size: number): number {
  const effectiveWidth = getEffectiveWidth(SCREEN_WIDTH);
  const ratio = size / BASE_WIDTH;
  return Math.round(effectiveWidth * ratio);
}

export function scaleHeight(size: number): number {
  const ratio = size / BASE_HEIGHT;
  const scaled = SCREEN_HEIGHT * ratio;
  return Math.round(scaled);
}

export function scaleFont(size: number): number {
  const effectiveWidth = getEffectiveWidth(SCREEN_WIDTH);
  const ratio = size / BASE_WIDTH;
  const newSize = effectiveWidth * ratio;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
}

export function isTablet(): boolean {
  const aspectRatio = SCREEN_HEIGHT / SCREEN_WIDTH;
  return SCREEN_WIDTH >= 768 && aspectRatio < 2;
}

export function getResponsiveValue<T>(small: T, medium: T, large: T): T {
  if (SCREEN_WIDTH >= 768) return large;
  if (SCREEN_WIDTH >= 414) return medium;
  return small;
}

export { SCREEN_WIDTH, SCREEN_HEIGHT };
