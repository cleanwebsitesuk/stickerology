import { brightness } from "@/lib/colour";

export type SignType =
  "hours" | "warning" | "prohibited" | "instruction" | "information";

export const DAYS = ["Mon to Fri", "Saturday", "Sunday"];
export const EXAMPLE_HOURS = ["9am to 5:30pm", "10am to 4pm", "Closed"];

const WIDTH = 168;
const HEIGHT = 80;

// Approximate Arial Bold widths, in ems. Slightly generous so text never spills.
export function widthOf(text: string) {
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

function OpeningHours({
  name,
  hours,
  background,
  colour,
}: {
  name: string;
  hours: string[];
  background: string;
  colour: string;
}) {
  const timeSize = Math.min(13, ...hours.map((h) => 86 / widthOf(h || " ")));
  const nameSize = Math.min(27, 160 / widthOf(name || " "));
  return (
    <>
      <rect width={200} height={272} rx={9} fill={background} />
      <rect
        x={7}
        y={7}
        width={186}
        height={250}
        rx={6}
        fill="none"
        stroke={colour}
        strokeWidth={4}
      />
      <text x={100} y={58} textAnchor="middle" fontSize={nameSize}>
        {name}
      </text>
      <path d="M20 80h160" stroke={colour} strokeWidth={2.5} />
      <text x={100} y={112} textAnchor="middle" fontSize={19}>
        Opening hours
      </text>
      {DAYS.map((day, i) => {
        const time = hours[i].trim();
        const y = 152 + i * 36;
        return (
          <g key={day}>
            <text x={20} y={y} fontSize={13}>
              {day}
            </text>
            <text x={180} y={y} textAnchor="end" fontSize={timeSize}>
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
  fill,
  mark,
}: {
  type: Exclude<SignType, "hours">;
  /** Colour of the symbol's shape, and of the mark drawn on it. */
  fill: string;
  mark: string;
}) {
  switch (type) {
    case "warning":
      return (
        <>
          <path
            d="M100 19L181 156H19Z"
            fill={fill}
            stroke={mark}
            strokeWidth={13}
            strokeLinejoin="round"
          />
          <path d="M91 65h18l-4 50h-10z" fill={mark} />
          <circle cx={100} cy={132} r={8.5} fill={mark} />
        </>
      );
    case "prohibited":
      return (
        <g fill="none" stroke={fill} strokeWidth={16}>
          <circle cx={100} cy={87} r={67} />
          <path d="M53 40l94 94" />
        </g>
      );
    case "instruction":
      return (
        <>
          <circle cx={100} cy={87} r={75} fill={fill} />
          <path d="M87 36h26l-5 66H92z" fill={mark} />
          <circle cx={100} cy={126} r={12} fill={mark} />
        </>
      );
    case "information":
      return (
        <>
          <rect x={10} y={10} width={180} height={152} rx={5} fill={fill} />
          <circle cx={100} cy={48} r={13} fill={mark} />
          <path d="M80 72h32v52h12v14H78v-14h12V86H80z" fill={mark} />
        </>
      );
  }
}

type SignProps = {
  type: SignType;
  heading: string;
  message?: string;
  /** Opening times, in the order of DAYS. */
  hours?: string[];
  background: string;
  /** Colour of the text. */
  colour: string;
};

export default function SignSvg({
  type,
  heading,
  message = "",
  hours = EXAMPLE_HOURS,
  background,
  colour,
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
  // With a very pale colour the symbol and panel outline take the text colour,
  // as pale shapes would disappear on the white sticker. A warning triangle is outlined already.
  const invert = brightness(background) > 0.72;
  const font = {
    textAnchor: "middle" as const,
    fontFamily: "Arial, Helvetica, sans-serif",
    fontWeight: 700,
  };
  return (
    <svg
      viewBox="0 0 200 272"
      role="img"
      aria-label={`${type === "hours" ? "Opening hours sticker" : "Sign"}: ${wording || "no wording yet"}`}
      {...svgProps}
    >
      {type === "hours" ? (
        <g fontFamily={font.fontFamily} fontWeight={700} fill={colour}>
          <OpeningHours
            name={heading.trim()}
            hours={hours}
            background={background}
            colour={colour}
          />
        </g>
      ) : (
        <>
          <rect width={200} height={272} rx={9} fill="#fff" />
          <SignSymbol
            type={type}
            fill={invert && type !== "warning" ? colour : background}
            mark={invert && type !== "warning" ? background : colour}
          />
          <rect
            x={10}
            y={170}
            width={180}
            height={88}
            rx={5}
            fill={background}
            stroke={invert ? colour : "none"}
            strokeWidth={4}
          />
          {layout(heading, message).map((line, i) => (
            <text
              key={i}
              {...font}
              x={100}
              y={line.y}
              fontSize={line.size}
              fill={colour}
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
        fill={type === "hours" ? colour : "#121416"}
      >
        www.stickerology.com
      </text>
    </svg>
  );
}
