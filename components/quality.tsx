import type { ReactNode } from "react";

const QUALITIES: {
  title: string;
  text: string;
  colour: string;
  icon: ReactNode;
}[] = [
  {
    title: "Weather resistant",
    text: "Made to stand up to the weather and last outside.",
    colour: "bg-blue",
    icon: (
      <>
        <path
          d="M7 15.5a3.7 3.7 0 0 1 .4-7.4 5 5 0 0 1 9.5 1.1 3.2 3.2 0 0 1 .1 6.3z"
          fill="#fff"
        />
        <path d="M8.5 18.5l-1 2.5M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5" />
      </>
    ),
  },
  {
    title: "Very durable",
    text: "Tough enough for busy doors, counters and vehicles.",
    colour: "bg-red",
    icon: (
      <>
        <path
          d="M12 3l7.5 2.8v5.7c0 4.6-3 7.9-7.5 9.5-4.5-1.6-7.5-4.9-7.5-9.5V5.8z"
          fill="#fff"
        />
        <path d="M8.5 12l2.6 2.6 4.6-5" className="stroke-red" />
      </>
    ),
  },
  {
    title: "Resin printed",
    text: "Not solvent based, so they are a safer choice around people.",
    colour: "bg-green",
    icon: (
      <>
        <path
          d="M12 3s6.5 6.7 6.5 11.3a6.5 6.5 0 0 1-13 0C5.5 9.7 12 3 12 3z"
          fill="#fff"
        />
        <path d="M9.2 14.2l2.1 2.1 3.7-4" className="stroke-green" />
      </>
    ),
  },
];

/** What the stickers are made to do, each marked with a round sticker. */
export default function Quality() {
  return (
    <section
      aria-labelledby="quality"
      className="mt-14 bg-ink text-white sm:mt-24"
    >
      <div className="mx-auto max-w-[80rem] px-5 py-12 sm:py-20 lg:px-8">
        <h2 id="quality" className="display text-4xl sm:text-6xl">
          World-class stickers, made&nbsp;to&nbsp;last
        </h2>
        <ul className="mt-8 grid gap-7 sm:mt-12 md:grid-cols-3 lg:gap-12">
          {QUALITIES.map(({ title, text, colour, icon }, i) => (
            <li key={title} className="flex items-center gap-5 md:items-start">
              <span
                className={`sign-shadow block w-20 shrink-0 rounded-full border-[5px] border-white p-3.5 lg:w-24 lg:p-4 ${colour} ${i % 2 ? "rotate-6" : "-rotate-6"}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke="#fff"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icon}
                </svg>
              </span>
              <div className="md:pt-1">
                <h3 className="text-xl font-bold lg:text-2xl">{title}</h3>
                <p className="mt-1 text-lg leading-snug">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
