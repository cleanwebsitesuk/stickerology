import qrcode from "qrcode-generator";
import { widthOf } from "@/components/sign-svg";

// Without this, links containing accented letters produce unreadable codes.
qrcode.stringToBytes = (text) => [...new TextEncoder().encode(text)];

export const QR_STYLES = [
  { id: "plain", label: "Just the code" },
  { id: "border", label: "With a border" },
  { id: "wording", label: "With your wording" },
] as const;

export type QrStyle = (typeof QR_STYLES)[number]["id"];

// White area behind the code, as [x, y, size]. The margin left around the
// code inside it is what lets phones pick it out, so keep it generous.
const WHITE: Record<QrStyle, [number, number, number]> = {
  plain: [0, 0, 200],
  border: [14, 14, 172],
  wording: [25, 13, 150],
};

/** Phones only open a scanned address that starts with https:// or similar. */
function fullAddress(link: string) {
  const address = link.trim() || "www.stickerology.com";
  return /^[a-z]+:/i.test(address) ? address : `https://${address}`;
}

export default function QrSticker({
  style,
  link = "",
  wording = "",
  colour = "#111",
  textColour = "#fff",
  above = false,
  ...svgProps
}: {
  style: QrStyle;
  link?: string;
  wording?: string;
  /** Colour around the code. */
  colour?: string;
  textColour?: string;
  /** Puts the wording above the code instead of below it. */
  above?: boolean;
  className?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}) {
  const qr = qrcode(0, "M");
  qr.addData(fullAddress(link));
  qr.make();
  const n = qr.getModuleCount();
  let d = "";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;

  const [x, top, size] = WHITE[style];
  const y = style === "wording" && above ? 200 - top - size : top;
  const margin = size * 0.11;
  const text = style === "wording" ? wording.trim() : "";

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`QR code sticker${text ? `: ${text}` : ""}`}
      {...svgProps}
    >
      <rect
        width={200}
        height={200}
        rx={11}
        fill={style === "plain" ? "#fff" : colour}
      />
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx={style === "plain" ? 11 : 6}
        fill="#fff"
      />
      <svg
        x={x + margin}
        y={y + margin}
        width={size - margin * 2}
        height={size - margin * 2}
        viewBox={`0 0 ${n} ${n}`}
      >
        <path d={d} fill="#0b0f14" shapeRendering="crispEdges" />
      </svg>
      {text && (
        <text
          x={100}
          y={above ? 18 : 182}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight={700}
          fontSize={Math.min(19, 178 / widthOf(text))}
          fill={textColour}
        >
          {text}
        </text>
      )}
    </svg>
  );
}
