"use client";

import { useState } from "react";
import SignSvg, { type SignType } from "@/components/sign-svg";
import { messageLink } from "@/lib/contact";

type Draft = { heading: string; message: string; link: string };

const TYPES: { id: SignType; label: string; colour: string }[] = [
  { id: "warning", label: "Warning", colour: "bg-yellow" },
  { id: "prohibited", label: "Not allowed", colour: "bg-red" },
  { id: "instruction", label: "Instruction", colour: "bg-blue" },
  { id: "information", label: "Information", colour: "bg-green" },
  { id: "qr", label: "QR code", colour: "bg-ink" },
];

const START: Record<SignType, Draft> = {
  warning: { heading: "Caution", message: "Low beam", link: "" },
  prohibited: {
    heading: "No parking",
    message: "Access needed at all times",
    link: "",
  },
  instruction: {
    heading: "Please ring the bell",
    message: "and wait for assistance",
    link: "",
  },
  information: {
    heading: "Deliveries",
    message: "Please leave parcels in the porch",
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

export default function Studio() {
  const [type, setType] = useState<SignType>("warning");
  const [drafts, setDrafts] = useState(START);
  const draft = drafts[type];
  const current = TYPES.find((t) => t.id === type)!;

  function edit(field: keyof Draft, value: string) {
    setDrafts({ ...drafts, [type]: { ...draft, [field]: value } });
  }

  const enquiry = [
    "Hello, I would like a sign made.",
    `Type: ${current.label}`,
    `Heading: ${draft.heading}`,
    `Message: ${draft.message}`,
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
            Design your own sign
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">
            Choose a type and enter your wording to see how it will look.
          </p>

          <div
            role="group"
            aria-label="Type of sign"
            className="mt-7 flex flex-wrap gap-2"
          >
            {TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={type === t.id}
                onClick={() => setType(t.id)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-full border-2 px-4 py-2 font-bold text-ink transition-colors ${
                  type === t.id
                    ? "border-ink bg-panel"
                    : "border-line hover:border-ink"
                }`}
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
              Heading
              <input
                type="text"
                maxLength={30}
                value={draft.heading}
                onChange={(e) => edit("heading", e.target.value)}
                className={FIELD}
              />
            </label>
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
          </div>
        </div>

        <div>
          <div
            className="flex items-center justify-center rounded-3xl bg-panel px-6 py-10 sm:py-14"
          >
            <SignSvg
              type={type}
              {...draft}
              className="sign-shadow w-full max-w-[19rem]"
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-xs leading-snug">
              This is a simple preview. We can make almost any design, except photorealistic images.
            </p>
            <a
              href={messageLink(enquiry)}
              className="rounded-full bg-ink px-7 py-3.5 text-lg font-bold text-white transition-colors hover:bg-blue"
            >
              Enquire about this sign
            </a>
          </div>
        </div>
      </section>

      <section id="qr-codes" className="overflow-hidden bg-ink text-white">
        <div className="mx-auto grid max-w-[80rem] items-center gap-14 px-5 py-16 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:px-8">
          <div>
            <h2 className="display text-4xl sm:text-6xl">QR code stickers</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              Customers scan the sticker to open your website, menu, booking
              page or reviews. Each one is printed with your link and your
              wording.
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
