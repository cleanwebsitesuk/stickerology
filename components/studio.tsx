"use client";

import { useState } from "react";
import SignSvg, {
  DAYS,
  USUAL_HOURS,
  type SignType,
} from "@/components/sign-svg";
import { whatsappLink } from "@/lib/site";

type Draft = { heading: string; message: string; link: string };

const TYPES: { id: SignType; label: string; colour: string }[] = [
  { id: "hours", label: "Opening hours", colour: "bg-ink" },
  { id: "qr", label: "QR code", colour: "bg-ink" },
  { id: "warning", label: "Warning", colour: "bg-yellow" },
  { id: "prohibited", label: "Not allowed", colour: "bg-red" },
  { id: "instruction", label: "Instruction", colour: "bg-blue" },
  { id: "information", label: "Information", colour: "bg-green" },
];

const FITTINGS = ["Inside the window", "Door, wall or counter"];

const START: Record<SignType, Draft> = {
  hours: { heading: "Your shop name", message: "", link: "" },
  warning: { heading: "Caution", message: "Mind the step", link: "" },
  prohibited: {
    heading: "Staff only",
    message: "beyond this point",
    link: "",
  },
  instruction: {
    heading: "Please queue here",
    message: "and wait to be served",
    link: "",
  },
  information: {
    heading: "Deliveries",
    message: "Please use the side door",
    link: "",
  },
  qr: {
    heading: "Scan me",
    message: "to visit our website",
    link: "https://www.stickerology.com",
  },
};

const QR_EXAMPLES = [
  { heading: "Our menu", message: "Scan to view" },
  { heading: "Leave a review", message: "Scan to start" },
  { heading: "Book online", message: "Scan to start" },
];

const FIELD =
  "mt-2 w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-lg font-normal text-ink outline-none focus:border-ink";

const PILL =
  "flex cursor-pointer items-center gap-2.5 rounded-full border-2 px-4 py-2 font-bold text-ink transition-colors";
const PILL_ON = "border-ink bg-panel";
const PILL_OFF = "border-line hover:border-ink";

// Glass with a reflection, inside a white window frame.
const GLASS =
  "border-[10px] border-white bg-[linear-gradient(115deg,#c6dbeb_0_30%,#e4eff7_30%_44%,#cfe1ef_44%_50%,#e4eff7_50%_54%,#d3e3f0_54%)] shadow-[0_0_0_2px_var(--color-line)]";

export default function Studio() {
  const [type, setType] = useState<SignType>("hours");
  const [fitting, setFitting] = useState(FITTINGS[0]);
  const [hours, setHours] = useState(USUAL_HOURS);
  const [drafts, setDrafts] = useState(START);
  const draft = drafts[type];
  const current = TYPES.find((t) => t.id === type)!;

  function edit(field: keyof Draft, value: string) {
    setDrafts({ ...drafts, [type]: { ...draft, [field]: value } });
  }

  const enquiry = [
    "Hello, I would like a sticker made.",
    `Type: ${current.label}`,
    `Where: ${fitting}`,
    `${type === "hours" ? "Shop name" : "Heading"}: ${draft.heading}`,
    ...(type === "hours"
      ? DAYS.map((day, i) => `${day}: ${hours[i]}`)
      : [`Message: ${draft.message}`]),
    type === "qr" ? `Link: ${draft.link}` : "",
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

          <div
            role="group"
            aria-label="Type of sticker"
            className="mt-7 flex flex-wrap gap-2"
          >
            {TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={type === t.id}
                onClick={() => setType(t.id)}
                className={`${PILL} ${type === t.id ? PILL_ON : PILL_OFF}`}
              >
                <span className={`h-4 w-4 rounded-full ${t.colour}`} />
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-6 max-w-lg space-y-5">
            {type === "qr" && (
              <label className="block font-bold text-ink">
                Link to open
                <input
                  type="url"
                  maxLength={200}
                  value={draft.link}
                  onChange={(e) => edit("link", e.target.value)}
                  className={FIELD}
                />
              </label>
            )}
            <label className="block font-bold text-ink">
              {type === "hours" ? "Shop name" : "Heading"}
              <input
                type="text"
                maxLength={30}
                value={draft.heading}
                onChange={(e) => edit("heading", e.target.value)}
                className={FIELD}
              />
            </label>
            {type === "hours" ? (
              <div className="grid gap-5 sm:grid-cols-3 sm:gap-3">
                {DAYS.map((day, i) => (
                  <label key={day} className="block font-bold text-ink">
                    {day}
                    <input
                      type="text"
                      maxLength={18}
                      value={hours[i]}
                      onChange={(e) =>
                        setHours(
                          hours.map((h, j) => (j === i ? e.target.value : h)),
                        )
                      }
                      className={FIELD}
                    />
                  </label>
                ))}
              </div>
            ) : (
              <label className="block font-bold text-ink">
                Message
                <input
                  type="text"
                  maxLength={70}
                  value={draft.message}
                  onChange={(e) => edit("message", e.target.value)}
                  className={FIELD}
                />
              </label>
            )}
            <div>
              <p id="fitting" className="font-bold text-ink">
                Where will it go?
              </p>
              <div
                role="group"
                aria-labelledby="fitting"
                className="mt-2 flex flex-wrap gap-2"
              >
                {FITTINGS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={fitting === f}
                    onClick={() => setFitting(f)}
                    className={`${PILL} ${fitting === f ? PILL_ON : PILL_OFF}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div
            className={`flex items-center justify-center rounded-3xl px-6 py-10 sm:py-14 ${fitting === FITTINGS[0] ? GLASS : "bg-panel"}`}
          >
            <SignSvg
              type={type}
              {...draft}
              hours={hours}
              className="sign-shadow w-full max-w-[19rem]"
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-xs leading-snug">
              We can add your logo, colours and symbols.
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

      <section id="qr-codes" className="overflow-hidden bg-ink text-white">
        <div className="mx-auto grid max-w-[80rem] items-center gap-14 px-5 py-16 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:px-8">
          <div>
            <h2 className="display text-4xl sm:text-6xl">QR code stickers</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              Put one in your window so people can open your menu, booking page
              or reviews from the street, even when you are closed.
            </p>
            <a
              href="#design"
              onClick={() => setType("qr")}
              className="mt-7 inline-block rounded-full bg-white px-7 py-3.5 text-lg font-bold text-ink transition-colors hover:bg-panel"
            >
              Create a QR code sticker
            </a>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {QR_EXAMPLES.map((example) => (
              <SignSvg
                key={example.heading}
                type="qr"
                {...example}
                className="sign-shadow w-full"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
