"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { RANGE } from "@/lib/range";

const NAV = [
  { href: "#windows", label: "Window stickers" },
  { href: "#design", label: "Design your own" },
  { href: "#qr-codes", label: "QR codes" },
  { href: "#sizes", label: "Sizes" },
];

const SLIDES = RANGE.flatMap((group, groupIndex) =>
  group.signs.map((sign) => ({ ...sign, groupIndex })),
);

// Lines the track up with the page content, while signs run off the right edge.
const GUTTER = "max(1.25rem, calc(50% - 38rem))";

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-6 w-6 ${flip ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.75}
    >
      <path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" />
    </svg>
  );
}

export default function Showcase() {
  const track = useRef<HTMLUListElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState<"start" | "end" | null>("start");

  // Keep the active tab in view on phones without moving the page itself.
  useEffect(() => {
    const bar = tabs.current;
    const tab = bar?.children[active] as HTMLElement | undefined;
    if (bar && tab) {
      bar.scrollTo({
        left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2,
      });
    }
  }, [active]);

  function offsetOf(index: number) {
    const items = track.current!.children;
    return (
      (items[index] as HTMLElement).offsetLeft -
      (items[0] as HTMLElement).offsetLeft
    );
  }

  function onScroll() {
    const el = track.current;
    if (!el) return;
    const half = (el.children[0] as HTMLElement).offsetWidth / 2;
    let index = 0;
    while (
      index < SLIDES.length - 1 &&
      offsetOf(index + 1) <= el.scrollLeft + half
    )
      index++;
    setActive(SLIDES[index].groupIndex);
    const max = el.scrollWidth - el.clientWidth;
    setEdge(
      el.scrollLeft < 4 ? "start" : el.scrollLeft > max - 4 ? "end" : null,
    );
  }

  function goToGroup(groupIndex: number) {
    track.current?.scrollTo({
      left: offsetOf(SLIDES.findIndex((s) => s.groupIndex === groupIndex)),
    });
  }

  function page(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const step = offsetOf(1);
    const visible = Math.max(1, Math.floor((el.clientWidth * 0.8) / step));
    el.scrollBy({ left: direction * step * visible });
  }

  const arrow =
    "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ink text-white transition disabled:cursor-default disabled:opacity-25";

  return (
    <div
      className={`overflow-hidden text-ink transition-colors duration-500 ${RANGE[active].tint}`}
    >
      <header className="mx-auto flex max-w-[80rem] items-center justify-between px-5 py-4 lg:px-8">
        <span className="display -rotate-2 rounded-xl border-[3px] border-white bg-ink px-3 pb-2 pt-1.5 text-2xl text-white shadow-[0_2px_8px_rgb(15_34_56/0.35)] sm:text-[1.7rem]">
          Stickerology
        </span>
        <nav
          aria-label="Main"
          className="flex items-center gap-8 font-semibold"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden py-2 decoration-2 underline-offset-[6px] hover:underline md:block"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-ink px-5 py-2.5 font-bold text-white transition-colors hover:bg-blue"
          >
            Contact us
          </a>
        </nav>
      </header>

      <div className="mx-auto grid max-w-[80rem] items-end gap-x-12 gap-y-4 px-5 pt-5 sm:pt-8 lg:grid-cols-[2.1fr_1fr] lg:px-8">
        <h1 className="display text-[clamp(2.5rem,6.4vw,5.25rem)] lg:text-[clamp(3rem,5.1vw,4.6rem)]">
          Window&nbsp;stickers and signs for&nbsp;shops, taxis and&nbsp;more
        </h1>
        <div className="lg:pb-2">
          <p className="max-w-md text-lg font-medium leading-snug sm:text-xl">
            Choose a ready-made design, or have one made with your own wording
            and logo.
          </p>
          <a
            href="#design"
            className="mt-5 hidden rounded-full bg-blue px-7 py-3.5 text-lg font-bold text-white transition-colors hover:bg-ink lg:inline-block"
          >
            Design your own
          </a>
        </div>
      </div>

      <section aria-label="Examples of our signs" className="mt-6 sm:mt-9">
        <div className="mx-auto flex max-w-[80rem] items-center justify-between gap-6 lg:px-8">
          <div
            ref={tabs}
            role="group"
            aria-label="Choose a type of sign"
            className="no-scrollbar relative flex gap-1 overflow-x-auto px-5 py-1.5 motion-safe:scroll-smooth lg:-ml-4 lg:px-0"
          >
            {RANGE.map((group, i) => (
              <button
                key={group.label}
                type="button"
                aria-pressed={active === i}
                onClick={() => goToGroup(i)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-lg font-bold -outline-offset-2 transition-colors ${
                  active === i ? "bg-ink text-white" : "hover:bg-ink/10"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
          <div className="hidden shrink-0 gap-2 pr-5 md:flex lg:pr-0">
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
          style={{ paddingInline: GUTTER, scrollPaddingInline: GUTTER }}
          className="no-scrollbar relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-14 pt-5 -outline-offset-4 motion-safe:scroll-smooth sm:gap-7 sm:pb-16"
        >
          {SLIDES.map((sign, i) => (
            <li
              key={sign.file}
              style={{ animationDelay: `${Math.min(i, 6) * 70}ms` }}
              className="stick w-[62vw] max-w-[17rem] shrink-0 snap-start sm:w-[17rem]"
            >
              <div className="sign-shadow transition-transform duration-300 motion-safe:hover:-translate-y-1.5">
                <div className="peel peel-hover">
                  <Image
                    src={`/signs/${sign.file}.webp`}
                    alt={sign.alt}
                    width={720}
                    height={979}
                    sizes="272px"
                    loading={i < 6 ? "eager" : "lazy"}
                    draggable={false}
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
