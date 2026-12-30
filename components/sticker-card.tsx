import type { ReactNode } from "react";

const GLYPHS = {
  thumb: (
    <path
      fill="#fff"
      d="M2 20h3V10H2zM21 11a2 2 0 0 0-2-2h-5.3l.8-3.8v-.3c0-.4-.2-.8-.4-1L13 3 7.6 8.4c-.4.4-.6.9-.6 1.6v8a2 2 0 0 0 2 2h8c.8 0 1.5-.5 1.8-1.2l2.1-5.1c.1-.2.1-.4.1-.7z"
    />
  ),
  tick: <path d="M4 12.8l5.2 5.2L20.5 6.5" strokeWidth={3.6} />,
  smile: (
    <>
      <circle cx={7.6} cy={8.5} r={1.9} fill="#fff" stroke="none" />
      <circle cx={16.4} cy={8.5} r={1.9} fill="#fff" stroke="none" />
      <path
        d="M4.5 14c1.4 3.4 4.2 5.2 7.5 5.2s6.1-1.8 7.5-5.2"
        strokeWidth={2.8}
      />
    </>
  ),
  heart: (
    <path
      fill="#fff"
      d="M12 21S3 15.4 3 9.2A4.9 4.9 0 0 1 12 6.5 4.9 4.9 0 0 1 21 9.2C21 15.4 12 21 12 21z"
    />
  ),
  phone: (
    <path
      fill="#fff"
      d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"
    />
  ),
  chat: (
    <>
      <path
        fill="#fff"
        d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-6 5v-5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
      />
      <path d="M7 8.2h10M7 12h6.5" stroke="currentColor" strokeWidth={2} />
    </>
  ),
};

export type Glyph = keyof typeof GLYPHS;

export type Shape = "portrait" | "wide" | "strip" | "round" | "label";

const LETTERING = "text-balance font-[Arial,Helvetica,sans-serif] font-bold";

function Symbol({ glyph, plain }: { glyph: Glyph; plain?: boolean }) {
  return (
    <svg viewBox={plain ? "9 9 30 30" : "0 0 48 48"} aria-hidden="true">
      {!plain && <circle cx={24} cy={24} r={24} fill="currentColor" />}
      <g
        transform="translate(9.6 9.6) scale(1.2)"
        fill="none"
        stroke="#fff"
        strokeWidth={0}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {GLYPHS[glyph]}
      </g>
    </svg>
  );
}

/** A sticker in the style of our printed signs, in one of several shapes. */
export default function StickerCard({
  shape,
  glyph,
  colour,
  foot,
  children,
  className = "",
}: {
  shape: Shape;
  glyph: Glyph;
  /** Text and background classes for the sign colour. */
  colour: { text: string; bg: string };
  /** Small print. Labels have none. */
  foot?: string;
  children: ReactNode;
  className?: string;
}) {
  if (shape === "label")
    return (
      <div className={`sign-shadow ${className}`}>
        <div className="rounded-xl bg-white p-1.5">
          <div
            className={`flex items-center gap-3 rounded-lg px-4 py-3 leading-tight text-white ${LETTERING} ${colour.bg}`}
          >
            <div className={`w-9 shrink-0 ${colour.text}`}>
              <Symbol glyph={glyph} plain />
            </div>
            <div>{children}</div>
          </div>
        </div>
      </div>
    );

  if (shape === "round")
    return (
      <div className={`sign-shadow ${className}`}>
        <div className="aspect-square rounded-full bg-white p-2 sm:p-2.5">
          <div
            className={`flex h-full flex-col items-center justify-center rounded-full px-[11%] text-center leading-tight text-white ${LETTERING} ${colour.bg}`}
          >
            <div className={`mb-2 w-[24%] ${colour.text}`}>
              <Symbol glyph={glyph} plain />
            </div>
            {children}
            <p className="mt-2 text-xs">{foot}</p>
          </div>
        </div>
      </div>
    );

  if (shape === "strip")
    return (
      <div className={`sign-shadow ${className}`}>
        <div className="peel rounded-2xl bg-white p-2">
          <div
            className={`flex items-center gap-4 rounded-[0.6rem] border-[5px] border-current px-4 py-4 sm:gap-6 sm:px-6 sm:py-5 ${colour.text}`}
          >
            <div className="w-14 shrink-0 sm:w-20">
              <Symbol glyph={glyph} />
            </div>
            <div className={`leading-tight ${LETTERING}`}>
              {children}
              <p className="mt-1.5 text-xs">{foot}</p>
            </div>
          </div>
        </div>
      </div>
    );

  const wide = shape === "wide";
  return (
    <div className={`sign-shadow ${className}`}>
      <div className="peel rounded-2xl bg-white p-2.5 sm:p-3">
        <div
          className={`flex items-center ${wide ? "gap-3 sm:gap-4" : "flex-col"}`}
        >
          <div
            className={`shrink-0 ${colour.text} ${wide ? "w-[27%] pl-1" : "my-3 w-[52%]"}`}
          >
            <Symbol glyph={glyph} />
          </div>
          <div
            className={`flex w-full items-center justify-center self-stretch rounded-lg px-4 text-center leading-tight text-white ${LETTERING} ${colour.bg} ${wide ? "min-h-32 py-5 sm:min-h-40" : "py-4"}`}
          >
            {children}
          </div>
        </div>
        <p className={`pt-2 text-center text-xs text-ink ${LETTERING}`}>
          {foot}
        </p>
      </div>
    </div>
  );
}
