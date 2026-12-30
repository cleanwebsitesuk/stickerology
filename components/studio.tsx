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

const FITTINGS = ["Inside the window", "Door, wall or counter"];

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
      { label: "Shop name", example: "Your shop name", max: 30 },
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
      { label: "Link to open", example: "www.yourshop.co.uk", max: 200 },
      { label: "Wording", example: "Scan for our menu", max: 30 },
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
const COLOURS = [
  { id: "Black", colour: "bg-[#111]", hex: "#111" },
  { id: "Blue", colour: "bg-blue", hex: "#0a5cab" },
  { id: "Red", colour: "bg-red", hex: "#c21f30" },
  { id: "Green", colour: "bg-green", hex: "#0a7a3c" },
];

const INPUT =
  "mt-2 w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-lg font-normal text-ink outline-none placeholder:text-[#6b7680] focus:border-ink";
const PILL =
  "flex cursor-pointer items-center gap-2.5 rounded-full border-2 px-4 py-2 font-bold text-ink transition-colors";

// Glass with a reflection, inside a white window frame.
const GLASS =
  "border-[10px] border-white bg-[linear-gradient(115deg,#c6dbeb_0_30%,#e4eff7_30%_44%,#cfe1ef_44%_50%,#e4eff7_50%_54%,#d3e3f0_54%)] shadow-[0_0_0_2px_var(--color-line)]";

function Choices<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string; colour?: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <fieldset>
      <legend className="font-bold text-ink">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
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

export default function Studio() {
  const [type, setType] = useState<StickerType>("hours");
  const [typed, setTyped] = useState<Partial<Record<StickerType, string[]>>>(
    {},
  );
  const [qrStyle, setQrStyle] = useState<QrStyle>("wording");
  const [colour, setColour] = useState("Black");
  const [fitting, setFitting] = useState(FITTINGS[0]);

  const { label, fields } = TYPES[type];
  const entries = typed[type] ?? fields.map(() => "");
  // Show the example wording until something has been typed.
  const started = entries.some((entry) => entry.trim());
  const shown = started ? entries : fields.map((f) => f.example);
  const isUsed = (i: number) =>
    type !== "qr" || i === 0 || qrStyle === "wording";

  const hasColour = type === "hours" || (type === "qr" && qrStyle !== "plain");
  const { hex } = COLOURS.find((c) => c.id === colour)!;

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
    hasColour && `Colour: ${colour}`,
    `Where: ${fitting}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <section
        id="design"
        className="mx-auto grid max-w-[80rem] items-center gap-8 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8"
      >
        <div>
          <h2 className="display text-4xl text-ink sm:text-6xl">
            Design your own
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">
            Choose a type, add your wording and send it to us for a price.
          </p>

          <div className="mt-7 max-w-lg space-y-6">
            <Choices
              label="Type"
              options={TYPE_IDS.map((id) => ({ id, ...TYPES[id] }))}
              value={type}
              onChange={setType}
            />
            {type === "qr" && (
              <Choices
                label="Style"
                options={[...QR_STYLES]}
                value={qrStyle}
                onChange={setQrStyle}
              />
            )}
            <div
              className={`grid gap-5 ${type === "hours" ? "sm:grid-cols-3 sm:gap-x-3" : ""}`}
            >
              {fields.map(
                (f, i) =>
                  isUsed(i) && (
                    <label
                      key={`${type} ${f.label}`}
                      className={`block font-bold text-ink ${type === "hours" && i === 0 ? "sm:col-span-3" : ""}`}
                    >
                      {f.label}
                      <input
                        type="text"
                        inputMode={type === "qr" && i === 0 ? "url" : "text"}
                        maxLength={f.max}
                        placeholder={f.example}
                        value={entries[i]}
                        onChange={(e) => edit(i, e.target.value)}
                        className={INPUT}
                      />
                    </label>
                  ),
              )}
            </div>
            {hasColour && (
              <Choices
                label="Colour"
                options={COLOURS.map((c) => ({ ...c, label: c.id }))}
                value={colour}
                onChange={setColour}
              />
            )}
            <Choices
              label="Where will it go?"
              options={FITTINGS.map((id) => ({ id, label: id }))}
              value={fitting}
              onChange={setFitting}
            />
          </div>
        </div>

        <div>
          <div
            className={`flex min-h-[24rem] items-center justify-center rounded-3xl px-6 py-10 sm:min-h-[33rem] ${fitting === FITTINGS[0] ? GLASS : "bg-panel"}`}
          >
            {type === "qr" ? (
              <QrSticker
                style={qrStyle}
                link={entries[0]}
                wording={shown[1]}
                colour={hex}
                className="sign-shadow w-full max-w-[19rem]"
              />
            ) : (
              <SignSvg
                type={type}
                heading={shown[0]}
                message={type === "hours" ? "" : shown[1]}
                hours={type === "hours" ? shown.slice(1) : undefined}
                colour={hex}
                className="sign-shadow w-full max-w-[19rem]"
              />
            )}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-xs leading-snug">
              Made in any colour, with your logo if you like.
            </p>
            <a
              href={whatsappLink(enquiry)}
              target="_blank"
              rel="noopener"
              className="rounded-full bg-ink px-7 py-3.5 text-lg font-bold text-white transition-colors hover:bg-blue"
            >
              Send on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="qr-codes" className="bg-ink text-white">
        <div className="mx-auto max-w-[80rem] px-5 py-16 sm:py-24 lg:px-8">
          <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-2">
            <h2 className="display text-4xl sm:text-6xl">QR code stickers</h2>
            <p className="max-w-lg text-lg leading-relaxed">
              Customers scan the code to open your menu, booking page or
              website, even when you are closed. Choose a style to try it with
              your own link.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-14 sm:grid-cols-3 sm:gap-10 lg:gap-16">
            {QR_STYLES.map((s) => (
              <li
                key={s.id}
                className="last:col-span-2 last:mx-auto last:w-[calc(50%-0.5rem)] sm:last:col-span-1 sm:last:w-full"
              >
                <a
                  href="#design"
                  onClick={() => {
                    setType("qr");
                    setQrStyle(s.id);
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
                  <span className="mt-4 block text-lg font-bold underline-offset-4 group-hover:underline sm:text-xl">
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
