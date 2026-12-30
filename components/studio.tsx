"use client";

import { useState } from "react";
import QrSticker, { QR_STYLES, type QrStyle } from "@/components/qr-sticker";
import SignSvg, {
  DAYS,
  EXAMPLE_HOURS,
  type SignType,
} from "@/components/sign-svg";
import { whatsappLink } from "@/lib/site";

type StickerType = SignType | "qr";
type Field = { label: string; example: string; max: number };

// Where a sticker can go, each with a matching backdrop for the preview.
const FITTINGS = [
  {
    id: "Inside the window",
    // Glass with a reflection, inside a white window frame.
    backdrop:
      "border-[10px] border-white bg-[linear-gradient(115deg,#c6dbeb_0_30%,#e4eff7_30%_44%,#cfe1ef_44%_50%,#e4eff7_50%_54%,#d3e3f0_54%)] shadow-[0_0_0_2px_var(--color-line)]",
  },
  { id: "Door, wall or counter", backdrop: "bg-panel" },
  {
    id: "On a vehicle",
    // Silver paint with a crease along the door.
    backdrop:
      "bg-[linear-gradient(177deg,#eef1f4,#c5cdd5_66%,#8f9ba6_68%,#b7c1ca_72%,#a3aeb8)]",
  },
];

const wording = (heading: string, message: string): Field[] => [
  { label: "Heading", example: heading, max: 30 },
  { label: "Message", example: message, max: 70 },
];

const TYPES: Record<
  StickerType,
  { label: string; colour: string; fields: Field[] }
> = {
  hours: {
    label: "Opening hours",
    colour: "bg-[#111]",
    fields: [
      { label: "Business name", example: "Your business name", max: 30 },
      ...DAYS.map((label, i) => ({
        label,
        example: EXAMPLE_HOURS[i],
        max: 18,
      })),
    ],
  },
  qr: {
    label: "QR code",
    colour: "bg-[#111]",
    fields: [
      { label: "Link to open", example: "www.yourbusiness.co.uk", max: 200 },
      { label: "Wording", example: "Scan to book", max: 30 },
    ],
  },
  warning: {
    label: "Warning",
    colour: "bg-yellow",
    fields: wording("Caution", "Mind the step"),
  },
  prohibited: {
    label: "Not allowed",
    colour: "bg-red",
    fields: wording("Staff only", "beyond this point"),
  },
  instruction: {
    label: "Instruction",
    colour: "bg-blue",
    fields: wording("Please queue here", "and wait to be served"),
  },
  information: {
    label: "Information",
    colour: "bg-green",
    fields: wording("Deliveries", "Please use the side door"),
  },
};

const TYPE_IDS = Object.keys(TYPES) as StickerType[];

// Colours offered in the preview. We can print any other colour too.
const COLOURS = {
  Black: "#111",
  White: "#fff",
  Blue: "#1468a8",
  Red: "#c01f2e",
  Green: "#0f7f39",
  Yellow: "#f5c800",
  Pink: "#d6287b",
  Purple: "#5b2d8e",
};
type Colour = keyof typeof COLOURS;
type Pair = { background: Colour; text: Colour };

const USUAL_COLOURS: Record<StickerType, Pair> = {
  hours: { background: "White", text: "Black" },
  qr: { background: "Black", text: "White" },
  warning: { background: "Yellow", text: "Black" },
  prohibited: { background: "Red", text: "White" },
  instruction: { background: "Blue", text: "White" },
  information: { background: "Green", text: "White" },
};

const INPUT =
  "mt-2 w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-lg font-normal text-ink outline-none placeholder:text-[#6b7680] focus:border-ink";
const PILL =
  "flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border-2 px-4 py-2 font-bold text-ink transition-colors";

function Choices<T extends string>({
  label,
  options,
  value,
  onChange,
  oneLine = false,
}: {
  label: string;
  options: { id: T; label: string; colour?: string }[];
  value: T;
  onChange: (id: T) => void;
  /** On small screens, keep the options on one line that scrolls sideways. */
  oneLine?: boolean;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-bold text-ink">{label}</legend>
      <div
        className={`mt-2 flex gap-2 ${oneLine ? "no-scrollbar -mx-5 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0" : "flex-wrap"}`}
      >
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`${PILL} ${
              value === o.id
                ? "border-ink bg-panel"
                : "border-line hover:border-ink"
            }`}
          >
            {o.colour && (
              <span className={`h-4 w-4 rounded-full ${o.colour}`} />
            )}
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Swatches({
  label,
  value,
  onChange,
  options = Object.keys(COLOURS) as Colour[],
}: {
  label: string;
  value: Colour;
  onChange: (colour: Colour) => void;
  options?: Colour[];
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-bold text-ink">
        {label}: <span className="font-normal">{value.toLowerCase()}</span>
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={c}
            aria-pressed={value === c}
            onClick={() => onChange(c)}
            style={{ backgroundColor: COLOURS[c] }}
            className={`h-9 w-9 cursor-pointer rounded-full border-2 outline-offset-2 ${
              value === c
                ? "border-white ring-[3px] ring-ink"
                : "border-line hover:border-ink"
            }`}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default function Studio() {
  const [type, setType] = useState<StickerType>("hours");
  const [typed, setTyped] = useState<Partial<Record<StickerType, string[]>>>(
    {},
  );
  const [qrStyle, setQrStyle] = useState<QrStyle>("wording");
  const [position, setPosition] = useState("Below the code");
  const [picked, setPicked] = useState<Partial<Record<string, Pair>>>({});
  const [fitting, setFitting] = useState(FITTINGS[0].id);
  // Small screens only: the wording and other options start folded away.
  const [open, setOpen] = useState(false);

  const { label, fields } = TYPES[type];
  const entries = typed[type] ?? fields.map(() => "");
  // Show the example wording until something has been typed.
  const started = entries.some((entry) => entry.trim());
  const shown = started ? entries : fields.map((f) => f.example);
  const isUsed = (i: number) =>
    type !== "qr" || i === 0 || qrStyle === "wording";

  const isBorder = type === "qr" && qrStyle === "border";
  const isWording = type === "qr" && qrStyle === "wording";
  // Each kind of sticker remembers its own colours.
  const look = isBorder ? "border" : type;
  const colours = picked[look] ?? USUAL_COLOURS[type];

  function paint(part: keyof Pair, colour: Colour) {
    const next = { ...colours, [part]: colour };
    // Swap the two rather than let the wording vanish into the background.
    if (next.background === next.text)
      next[part === "text" ? "background" : "text"] = colours[part];
    setPicked({ ...picked, [look]: next });
  }

  function edit(index: number, value: string) {
    setTyped({
      ...typed,
      [type]: entries.map((entry, i) => (i === index ? value : entry)),
    });
  }

  const enquiry = [
    "Hello, I would like a sticker made.",
    `Type: ${label}`,
    type === "qr" && `Style: ${QR_STYLES.find((s) => s.id === qrStyle)!.label}`,
    ...fields.map(
      (f, i) =>
        isUsed(i) && entries[i].trim() && `${f.label}: ${entries[i].trim()}`,
    ),
    isWording && `Wording goes: ${position}`,
    isBorder && `Border: ${colours.background}`,
    !isBorder &&
      (type !== "qr" || isWording) &&
      `Background: ${colours.background}\nText: ${colours.text}`,
    `Where: ${fitting}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <section
        id="design"
        className="mx-auto flex max-w-[80rem] flex-col gap-5 px-5 py-14 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24"
      >
        {/* The two columns dissolve on small screens so the preview can sit
            between the type and the options. */}
        <div className="contents lg:block">
          <div className="order-1 min-w-0">
            <h2 className="display text-4xl text-ink sm:text-6xl">
              Design your own
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              Choose a type, add your wording and send it to us for a price.
            </p>

            <div className="mt-5 max-w-lg lg:mt-7">
              <Choices
                oneLine
                label="Type"
                options={TYPE_IDS.map((id) => ({ id, ...TYPES[id] }))}
                value={type}
                onChange={setType}
              />
            </div>
          </div>

          <div className="order-3 max-w-lg lg:mt-6">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="options"
              onClick={() => setOpen(!open)}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl border-2 border-ink px-4 py-3 text-lg font-bold text-ink lg:hidden"
            >
              {open ? "Hide options" : "Change wording and colours"}
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={`h-6 w-6 transition-transform ${open ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.75}
              >
                <path d="M5 9l7 7 7-7" />
              </svg>
            </button>
            <div
              id="options"
              className={`space-y-6 pt-5 lg:block lg:pt-0 ${open ? "" : "hidden"}`}
            >
              {type === "qr" && (
                <Choices
                  label="Style"
                  options={[...QR_STYLES]}
                  value={qrStyle}
                  onChange={setQrStyle}
                />
              )}
              <div
                className={`grid ${type === "hours" ? "gap-2.5 lg:grid-cols-3 lg:gap-x-3 lg:gap-y-5" : "gap-5"}`}
              >
                {fields.map(
                  (f, i) =>
                    isUsed(i) && (
                      <label
                        key={`${type} ${f.label}`}
                        className={`font-bold text-ink ${type === "hours" ? "flex items-center lg:block" : "block"} ${type === "hours" && i === 0 ? "lg:col-span-3" : ""}`}
                      >
                        <span
                          className={
                            type === "hours" ? "mt-2 w-32 shrink-0 lg:mt-0" : ""
                          }
                        >
                          {f.label}
                        </span>
                        <input
                          type="text"
                          inputMode={type === "qr" && i === 0 ? "url" : "text"}
                          maxLength={f.max}
                          placeholder={f.example}
                          value={entries[i]}
                          onChange={(e) => edit(i, e.target.value)}
                          className={`${INPUT} ${type === "hours" ? "lg:px-2.5 lg:text-base xl:px-4 xl:text-lg" : ""}`}
                        />
                      </label>
                    ),
                )}
              </div>
              {isWording && (
                <Choices
                  oneLine
                  label="Where does the wording go?"
                  options={["Below the code", "Above the code"].map((id) => ({
                    id,
                    label: id,
                  }))}
                  value={position}
                  onChange={setPosition}
                />
              )}
              {isBorder && (
                <Swatches
                  label="Border"
                  options={(Object.keys(COLOURS) as Colour[]).filter(
                    (c) => c !== "White",
                  )}
                  value={colours.background}
                  onChange={(c) => paint("background", c)}
                />
              )}
              {(type !== "qr" || isWording) && (
                <div className="grid gap-6 xl:grid-cols-2 xl:gap-4">
                  <Swatches
                    label="Background"
                    value={colours.background}
                    onChange={(c) => paint("background", c)}
                  />
                  <Swatches
                    label="Text"
                    value={colours.text}
                    onChange={(c) => paint("text", c)}
                  />
                </div>
              )}
              <Choices
                oneLine
                label="Where will it go?"
                options={FITTINGS.map(({ id }) => ({ id, label: id }))}
                value={fitting}
                onChange={setFitting}
              />
            </div>
          </div>
        </div>

        <div className="contents lg:block">
          <div
            className={`order-2 flex min-h-[18rem] items-center justify-center rounded-3xl px-6 py-5 lg:min-h-[33rem] lg:py-10 ${FITTINGS.find((f) => f.id === fitting)!.backdrop}`}
          >
            {type === "qr" ? (
              <QrSticker
                style={qrStyle}
                link={entries[0]}
                wording={shown[1]}
                colour={COLOURS[colours.background]}
                textColour={COLOURS[colours.text]}
                above={position === "Above the code"}
                className="sign-shadow w-full max-w-[11rem] lg:max-w-[19rem]"
              />
            ) : (
              <SignSvg
                type={type}
                heading={shown[0]}
                message={type === "hours" ? "" : shown[1]}
                hours={type === "hours" ? shown.slice(1) : undefined}
                background={COLOURS[colours.background]}
                colour={COLOURS[colours.text]}
                className="sign-shadow w-full max-w-[11rem] lg:max-w-[19rem]"
              />
            )}
          </div>
          <div className="order-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 lg:mt-5">
            <p className="max-w-xs leading-snug">
              Made in any size, shape or colour, with your logo if you like.
            </p>
            <a
              href={whatsappLink(enquiry)}
              target="_blank"
              rel="noopener"
              className="w-full rounded-full bg-ink px-7 py-3.5 text-center text-lg font-bold text-white transition-colors hover:bg-blue sm:w-auto"
            >
              Send on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="qr-codes" className="bg-[#dbe7f3] text-ink">
        <div className="mx-auto max-w-[80rem] px-5 py-16 sm:py-24 lg:px-8">
          <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-2">
            <h2 className="display text-4xl sm:text-6xl">QR code stickers</h2>
            <p className="max-w-lg text-lg leading-relaxed">
              Customers scan the code to open your menu, booking page or
              website, even when you are closed. Choose a style to try it with
              your own link.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-3 sm:mt-14 sm:gap-10 lg:gap-16">
            {QR_STYLES.map((s) => (
              <li key={s.id}>
                <a
                  href="#design"
                  onClick={() => {
                    setType("qr");
                    setQrStyle(s.id);
                    setOpen(true);
                  }}
                  className="group block text-center"
                >
                  <span className="sign-shadow block transition-transform duration-300 motion-safe:group-hover:-translate-y-1.5">
                    <span className="peel peel-hover block">
                      <QrSticker
                        style={s.id}
                        wording="Scan to visit us"
                        className="w-full"
                      />
                    </span>
                  </span>
                  <span className="mt-3 block text-balance text-sm font-bold leading-tight underline-offset-4 group-hover:underline sm:mt-4 sm:text-xl">
                    {s.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
