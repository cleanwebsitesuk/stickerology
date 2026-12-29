"use client";

import Image from "next/image";
import { useState } from "react";

const SIZES = [
  [72, 100],
  [106, 145],
  [150, 204],
  [200, 272],
  [250, 340],
  [300, 407],
];

// The stage represents an area 580 mm wide, so everything on it is to scale.
const toScale = (mm: number) => `${(mm / 580) * 100}%`;

export default function SizeGuide() {
  const [selected, setSelected] = useState(3);
  const [w, h] = SIZES[selected];

  return (
    <section
      id="sizes"
      className="mx-auto grid max-w-[80rem] items-center gap-10 px-5 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8"
    >
      <div className="order-last aspect-[580/460] rounded-3xl bg-panel lg:order-first">
        <div className="flex h-full items-end justify-center gap-[4%] pb-[4%]">
          <div
            style={{ width: toScale(210) }}
            className="flex aspect-[210/297] shrink-0 items-center justify-center rounded-sm border-2 border-dashed border-ink/35 text-center text-sm font-semibold sm:text-base"
          >
            A4 paper
          </div>
          <Image
            src="/signs/children.webp"
            alt={`Example sign at ${w} by ${h} millimetres, next to a sheet of A4 paper`}
            width={720}
            height={979}
            sizes="(min-width: 1024px) 340px, 50vw"
            style={{ width: toScale(w) }}
            className="sign-shadow h-auto shrink-0 transition-[width] duration-300"
          />
        </div>
      </div>

      <div>
        <h2 className="display text-4xl text-ink sm:text-6xl">Six sizes</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          Most designs come in every size below. Select one to compare it with a
          sheet of A4 paper.
        </p>
        <div
          role="group"
          aria-label="Sign size in millimetres"
          className="mt-6 grid max-w-md grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {SIZES.map(([sw, sh], i) => (
            <button
              key={sw}
              type="button"
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
              className={`cursor-pointer rounded-xl border-2 px-2 py-3 font-bold tabular-nums transition-colors ${
                selected === i
                  ? "border-ink bg-ink text-white"
                  : "border-line text-ink hover:border-ink"
              }`}
            >
              {sw} × {sh} mm
            </button>
          ))}
        </div>
        <dl className="mt-8 max-w-md space-y-4 text-lg leading-relaxed">
          <div>
            <dt className="font-bold text-ink">Standard</dt>
            <dd>Goes on the front of a wall, door or panel.</dd>
          </div>
          <div>
            <dt className="font-bold text-ink">Inside glass</dt>
            <dd>Goes on the inside of a window and is read from outside.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
