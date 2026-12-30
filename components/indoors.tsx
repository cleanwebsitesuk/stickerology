// Signs share one size and hang at the same height, as they would on site.
const WIDTH = 168;
const SIGNS = [
  { file: "extinguisher", x: 76 },
  { file: "staffonly", x: 416 },
  { file: "firstaid", x: 756 },
];

/** A staff door between two walls, with standard stickers on all three. */
export default function Indoors() {
  return (
    <svg
      viewBox="0 0 1000 750"
      role="img"
      aria-label="A staff only sticker on a door, with fire extinguisher and first aid stickers on the walls beside it"
      className="block w-full rounded-3xl"
    >
      <defs>
        <linearGradient id="indoors-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6edf3" />
          <stop offset="1" stopColor="#cfdae4" />
        </linearGradient>
        <linearGradient id="indoors-door" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3c6a92" />
          <stop offset="1" stopColor="#2b5277" />
        </linearGradient>
        <linearGradient id="indoors-red" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9364a" />
          <stop offset="0.35" stopColor="#c01f2e" />
          <stop offset="1" stopColor="#8e1420" />
        </linearGradient>
      </defs>

      <rect width="1000" height="750" fill="url(#indoors-wall)" />
      <rect y="668" width="1000" height="26" fill="#f5f8fa" />
      <rect y="694" width="1000" height="56" fill="#8d9aa6" />

      {/* Door, frame and handle */}
      <rect x="302" y="72" width="396" height="622" rx="6" fill="#f5f8fa" />
      <rect x="326" y="96" width="348" height="598" fill="url(#indoors-door)" />
      <rect x="620" y="420" width="30" height="86" rx="8" fill="#dfe6ec" />
      <rect x="566" y="444" width="76" height="16" rx="8" fill="#b4c0ca" />
      <rect x="326" y="622" width="348" height="72" fill="#b4c0ca" />

      {/* Fire extinguisher on its bracket */}
      <path
        d="M168 478c34-8 56 10 54 50v72"
        fill="none"
        stroke="#1b2127"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <rect x="146" y="462" width="28" height="30" rx="5" fill="#1b2127" />
      <path d="M132 462l52-14v14z" fill="#1b2127" />
      <path
        d="M122 526c0-26 18-38 38-38s38 12 38 38v112a10 10 0 0 1-10 10h-56a10 10 0 0 1-10-10z"
        fill="url(#indoors-red)"
      />
      <rect x="122" y="548" width="76" height="46" fill="#f5f8fa" />

      {/* First aid box */}
      <rect x="814" y="482" width="52" height="24" rx="8" fill="#0b5d2a" />
      <rect x="764" y="496" width="152" height="116" rx="12" fill="#0f7f39" />
      <path d="M830 522h20v22h22v20h-22v22h-20v-22h-22v-20h22z" fill="#fff" />

      <g className="sign-shadow">
        {SIGNS.map(({ file, x }) => (
          <image
            key={file}
            href={`/signs/${file}.webp`}
            x={x}
            y={176}
            width={WIDTH}
            height={WIDTH * 1.36}
          />
        ))}
      </g>
    </svg>
  );
}
