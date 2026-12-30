import qrcode from "qrcode-generator";

export type SignType =
  "hours" | "warning" | "prohibited" | "instruction" | "information" | "qr";

// Without this, links containing accented letters produce unreadable codes.
qrcode.stringToBytes = (text) => [...new TextEncoder().encode(text)];

export const DAYS = ["Mon to Fri", "Saturday", "Sunday"];
export const USUAL_HOURS = ["9am to 5:30pm", "10am to 4pm", "Closed"];

const PANEL: Record<
  Exclude<SignType, "hours">,
  { fill: string; text: string }
> = {
  warning: { fill: "#f5c800", text: "#111" },
  prohibited: { fill: "#c01f2e", text: "#fff" },
  instruction: { fill: "#1468a8", text: "#fff" },
  information: { fill: "#0f7f39", text: "#fff" },
  qr: { fill: "#121416", text: "#fff" },
};

const WIDTH = 168;
const HEIGHT = 80;

// Approximate Arial Bold widths, in ems. Slightly generous so text never spills.
function widthOf(text: string) {
  let w = 0;
  for (const c of text) {
    if (/[ iIljtf.,:;'|!()\-]/.test(c)) w += 0.36;
    else if (/[mwMW@%]/.test(c)) w += 0.95;
    else if (/[A-Z&]/.test(c)) w += 0.74;
    else w += 0.61;
  }
  return w;
}

function wrap(text: string, size: number) {
  const lines: string[] = [];
  for (const word of text.trim().split(/\s+/).filter(Boolean)) {
    const last = lines[lines.length - 1];
    if (last !== undefined && widthOf(`${last} ${word}`) * size <= WIDTH)
      lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

/** Finds the largest text size at which the wording fits the coloured panel. */
function layout(heading: string, message: string) {
  for (let size = 30; ; size -= 0.5) {
    const small = size * 0.74;
    const lines = [
      ...wrap(heading, size).map((text) => ({ text, size })),
      ...wrap(message, small).map((text) => ({ text, size: small })),
    ];
    const height = lines.reduce((sum, l) => sum + l.size * 1.16, 0);
    const fits =
      height <= HEIGHT && lines.every((l) => widthOf(l.text) * l.size <= WIDTH);
    if (fits || size <= 3) {
      let y = 214 - height / 2;
      return lines.map((l) => {
        y += l.size * 1.16;
        return { ...l, y: y - l.size * 0.3 };
      });
    }
  }
}

function QrSymbol({ link }: { link: string }) {
  const qr = qrcode(0, "M");
  qr.addData(link.trim() || "https://www.stickerology.com");
  qr.make();
  const n = qr.getModuleCount();
  let d = "";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  return (
    <svg x={29} y={14} width={142} height={142} viewBox={`0 0 ${n} ${n}`}>
      <path d={d} fill="#121416" shapeRendering="crispEdges" />
    </svg>
  );
}

function OpeningHours({ name, hours }: { name: string; hours: string[] }) {
  const timeSize = Math.min(13, ...hours.map((h) => 92 / widthOf(h || " ")));
  const nameSize = Math.min(27, WIDTH / widthOf(name || " "));
  return (
    <>
      <rect width={200} height={272} rx={9} fill="#0f2238" />
      <text x={100} y={58} textAnchor="middle" fontSize={nameSize}>
        {name}
      </text>
      <path d="M16 80h168" stroke="#fff" strokeWidth={2} />
      <text x={100} y={112} textAnchor="middle" fontSize={19}>
        Opening hours
      </text>
      {DAYS.map((day, i) => {
        const time = hours[i].trim();
        const y = 152 + i * 36;
        return (
          <g key={day}>
            <text x={16} y={y} fontSize={13}>
              {day}
            </text>
            <text
              x={184}
              y={y}
              textAnchor="end"
              fontSize={timeSize}
            >
              {time}
            </text>
          </g>
        );
      })}
    </>
  );
}

function SignSymbol({
  type,
  link,
}: {
  type: Exclude<SignType, "hours">;
  link: string;
}) {
  switch (type) {
    case "warning":
      return (
        <>
          <path
            d="M100 19L181 156H19Z"
            fill="#f5c800"
            stroke="#111"
            strokeWidth={13}
            strokeLinejoin="round"
          />
          <path d="M91 65h18l-4 50h-10z" fill="#111" />
          <circle cx={100} cy={132} r={8.5} fill="#111" />
        </>
      );
    case "prohibited":
      return (
        <g fill="none" stroke="#c01f2e" strokeWidth={16}>
          <circle cx={100} cy={87} r={67} />
          <path d="M53 40l94 94" />
        </g>
      );
    case "instruction":
      return (
        <>
          <circle cx={100} cy={87} r={75} fill="#1468a8" />
          <path d="M87 36h26l-5 66H92z" fill="#fff" />
          <circle cx={100} cy={126} r={12} fill="#fff" />
        </>
      );
    case "information":
      return (
        <>
          <rect x={10} y={10} width={180} height={152} rx={5} fill="#0f7f39" />
          <circle cx={100} cy={48} r={13} fill="#fff" />
          <path d="M80 72h32v52h12v14H78v-14h12V86H80z" fill="#fff" />
        </>
      );
    case "qr":
      return <QrSymbol link={link} />;
  }
}

export type SignProps = {
  type: SignType;
  heading: string;
  message?: string;
  /** Where a QR code leads. */
  link?: string;
  /** Opening times, in the order of DAYS. */
  hours?: string[];
};

const KIND: Partial<Record<SignType, string>> = {
  hours: "Opening hours sticker",
  qr: "QR code sticker",
};

export default function SignSvg({
  type,
  heading,
  message = "",
  link = "",
  hours = USUAL_HOURS,
  ...svgProps
}: SignProps & {
  className?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}) {
  const wording = [
    heading,
    ...(type === "hours" ? DAYS.map((d, i) => `${d} ${hours[i]}`) : [message]),
  ]
    .filter(Boolean)
    .join(". ");
  const font = {
    textAnchor: "middle" as const,
    fontFamily: "Arial, Helvetica, sans-serif",
    fontWeight: 700,
  };
  return (
    <svg
      viewBox="0 0 200 272"
      role="img"
      aria-label={`${KIND[type] ?? "Sign"}: ${wording || "no wording yet"}`}
      {...svgProps}
    >
      {type === "hours" ? (
        <g fontFamily={font.fontFamily} fontWeight={700} fill="#fff">
          <OpeningHours name={heading.trim()} hours={hours} />
        </g>
      ) : (
        <>
          <rect width={200} height={272} rx={9} fill="#fff" />
          <SignSymbol type={type} link={link} />
          <rect
            x={10}
            y={170}
            width={180}
            height={88}
            rx={5}
            fill={PANEL[type].fill}
          />
          {layout(heading, message).map((line, i) => (
            <text
              key={i}
              {...font}
              x={100}
              y={line.y}
              fontSize={line.size}
              fill={PANEL[type].text}
            >
              {line.text}
            </text>
          ))}
        </>
      )}
      <text
        {...font}
        x={100}
        y={267}
        fontSize={5.5}
        fill={type === "hours" ? "#fff" : "#121416"}
      >
        www.stickerology.com
      </text>
    </svg>
  );
}
