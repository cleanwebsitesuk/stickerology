export const BLACK = "#111111";
export const WHITE = "#ffffff";

const SATURATION = 0.88;

/** Hex colour for a hue (0 to 360) and shade, from 0 (black) to 100 (white). */
export function hexOf(hue: number, shade: number) {
  if (shade <= 4) return BLACK;
  if (shade >= 96) return WHITE;
  const l = shade / 100;
  const a = SATURATION * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + hue / 30) % 12;
    const value = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(value * 255)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
}

/** Plain name for the same colour, so an enquiry is easy to read. */
export function nameOf(hue: number, shade: number) {
  if (shade <= 4) return "black";
  if (shade >= 96) return "white";
  if (hue >= 14 && hue < 42 && shade < 36) return "brown";
  const names: [number, string][] = [
    [14, "red"],
    [42, "orange"],
    [68, "yellow"],
    [160, "green"],
    [190, "turquoise"],
    [250, "blue"],
    [290, "purple"],
    [342, "pink"],
    [361, "red"],
  ];
  const name = names.find(([end]) => hue < end)![1];
  return shade < 26 ? `dark ${name}` : shade > 66 ? `light ${name}` : name;
}

/** How bright a hex colour looks, from 0 to 1. */
export function brightness(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Black or white, whichever reads clearly next to the given colour. */
export const readableOn = (hex: string) =>
  brightness(hex) > 0.3 ? BLACK : WHITE;
