import QrSticker from "@/components/qr-sticker";

// Same sticker size as the shopfront beside it, lined up on a shared top edge.
const WIDTH = 132;
const TOP = 545;

/** The side of a black cab, with standard stickers on its doors. */
export default function Taxi() {
  return (
    <svg
      viewBox="0 0 1000 750"
      role="img"
      aria-label="A taxi with do not lean, vehicle alarm and QR code stickers on its doors"
      className="block w-full rounded-3xl"
    >
      <defs>
        <linearGradient id="taxi-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dbe7f3" />
          <stop offset="1" stopColor="#c3d3e2" />
        </linearGradient>
        <linearGradient id="taxi-paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a424c" />
          <stop offset="0.12" stopColor="#1a1f25" />
          <stop offset="0.62" stopColor="#15191e" />
          <stop offset="0.68" stopColor="#343c46" />
          <stop offset="0.8" stopColor="#171b20" />
          <stop offset="1" stopColor="#0b0d10" />
        </linearGradient>
        <linearGradient id="taxi-cabin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef4f9" />
          <stop offset="1" stopColor="#a9bccd" />
        </linearGradient>
        <linearGradient id="taxi-lamp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#f5a623" />
        </linearGradient>
        <filter id="taxi-far" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <clipPath id="taxi-glass">
          <path d="M-30 184H270a22 22 0 0 1 22 22V446H-30z" />
          <path d="M346 206a22 22 0 0 1 22-22H800c50 0 74 40 86 110l22 152H346z" />
        </clipPath>
      </defs>

      <rect width="1000" height="750" fill="url(#taxi-sky)" />

      {/* Roof light */}
      <rect x="424" y="112" width="152" height="24" rx="4" fill="#15191e" />
      <rect
        x="404"
        y="48"
        width="192"
        height="70"
        rx="16"
        fill="url(#taxi-lamp)"
        stroke="#15191e"
        strokeWidth="6"
      />
      <text
        x="500"
        y="85"
        dominantBaseline="central"
        textAnchor="middle"
        fontSize="42"
        className="display"
        fill="#15191e"
      >
        TAXI
      </text>

      {/* Body */}
      <path
        d="M-20 132H800c84 0 124 46 144 150l26 150c30 16 50 36 60 70V770H-20z"
        fill="url(#taxi-paint)"
      />

      <g clipPath="url(#taxi-glass)">
        <rect width="1000" height="750" fill="url(#taxi-cabin)" />
        <g filter="url(#taxi-far)" fill="#5d6d7c">
          <rect x="60" y="290" width="130" height="200" rx="34" />
          <rect x="92" y="236" width="66" height="70" rx="20" />
          <rect x="700" y="300" width="190" height="200" rx="40" />
          <rect x="330" y="410" width="600" height="60" />
        </g>
        <path
          d="M120 150h90L60 480h-90zM560 150h110L520 480H410zM720 150h34L604 480h-34z"
          fill="#fff"
          opacity="0.35"
        />
      </g>

      {/* Door gaps, handles and trim */}
      <g fill="none" stroke="#05070a" strokeWidth="5">
        <path d="M319 150V770" />
        <path d="M838 160c50 30 66 90 78 150l22 150c4 60-50 70-50 150" />
      </g>
      <path d="M-20 456H940" stroke="#8b98a5" strokeWidth="5" />
      <g fill="#c9d2da">
        <rect x="196" y="506" width="92" height="20" rx="10" />
        <rect x="350" y="506" width="92" height="20" rx="10" />
      </g>

      {/* Back wheel */}
      <circle cx="850" cy="770" r="150" fill="#05070a" />
      <circle cx="850" cy="780" r="122" fill="#22272d" />
      <circle cx="850" cy="780" r="78" fill="#aab5bf" />

      <g className="sign-shadow">
        {[
          { file: "leanvehicle", x: 108 },
          { file: "vehiclealarm", x: 368 },
        ].map(({ file, x }) => (
          <image
            key={file}
            href={`/signs/${file}.webp`}
            x={x}
            y={TOP}
            width={WIDTH}
            height={WIDTH * 1.36}
          />
        ))}
        <QrSticker
          style="wording"
          wording="Scan to book"
          colour="#fff"
          textColour="#111"
          x={528}
          y={TOP}
          width={WIDTH}
          height={WIDTH}
        />
      </g>
    </svg>
  );
}
