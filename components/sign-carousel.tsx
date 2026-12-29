"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type SignGroup = {
  label: string;
  signs: { file: string; alt: string }[];
};

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-6 w-6 ${flip ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path d="M8 4l8 8-8 8" />
    </svg>
  );
}

export default function SignCarousel({ groups }: { groups: SignGroup[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState<"start" | "end" | null>("start");

  const slides = groups.flatMap((group, groupIndex) =>
    group.signs.map((sign) => ({ ...sign, groupIndex })),
  );

  // Distance to scroll so that a slide sits at the left edge of the track.
  function offsetOf(index: number) {
    const items = track.current!.children;
    const first = items[0] as HTMLElement;
    return (items[index] as HTMLElement).offsetLeft - first.offsetLeft;
  }

  function onScroll() {
    const el = track.current;
    if (!el) return;
    const half = (el.children[0] as HTMLElement).offsetWidth / 2;
    let index = 0;
    while (index < slides.length - 1 && offsetOf(index + 1) <= el.scrollLeft + half)
      index++;
    setActive(slides[index].groupIndex);
    const max = el.scrollWidth - el.clientWidth;
    setEdge(el.scrollLeft < 4 ? "start" : el.scrollLeft > max - 4 ? "end" : null);
  }

  function goToGroup(groupIndex: number) {
    track.current?.scrollTo({
      left: offsetOf(slides.findIndex((s) => s.groupIndex === groupIndex)),
    });
  }

  function page(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const step = offsetOf(1);
    const visible = Math.max(1, Math.floor(el.clientWidth / step));
    el.scrollBy({ left: direction * step * visible });
  }

  const arrow =
    "flex h-12 w-12 items-center justify-center rounded-md bg-white text-ink hover:bg-panel disabled:opacity-35";

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex items-end justify-between gap-6 px-5 sm:px-8">
        <div
          role="group"
          aria-label="Choose a type of sign"
          className="flex flex-wrap gap-x-6 gap-y-1"
        >
          {groups.map((group, i) => (
            <button
              key={group.label}
              type="button"
              aria-pressed={active === i}
              onClick={() => goToGroup(i)}
              className={`cursor-pointer border-b-4 pb-1 pt-2 text-lg font-bold text-white ${
                active === i
                  ? "border-[#f2c500]"
                  : "border-transparent hover:border-white/50"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            aria-label="Previous signs"
            disabled={edge === "start"}
            onClick={() => page(-1)}
            className={arrow}
          >
            <Arrow flip />
          </button>
          <button
            type="button"
            aria-label="Next signs"
            disabled={edge === "end"}
            onClick={() => page(1)}
            className={arrow}
          >
            <Arrow />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Signs"
        className="relative mt-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-6 pt-1 [scrollbar-color:#ffffff80_transparent] [scrollbar-width:thin] motion-safe:scroll-smooth sm:scroll-pl-8 sm:gap-6 sm:px-8"
      >
        {slides.map((sign, i) => (
          <li
            key={sign.file}
            className="w-[58vw] max-w-56 shrink-0 snap-start sm:w-56"
          >
            <Image
              src={`/signs/${sign.file}.webp`}
              alt={sign.alt}
              width={720}
              height={979}
              sizes="224px"
              loading={i < 6 ? "eager" : "lazy"}
              draggable={false}
              className="h-auto w-full"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
