import QrSticker from "@/components/qr-sticker";

// Every sticker is the same width and lines up on a shared top edge.
const WIDTH = 132;
const HEIGHT = WIDTH * 1.36;
const TOP = 296;

const STICKERS = [
  { file: "windowalarm", x: 88 },
  { file: "loiter", x: 262 },
  { file: "patrol", x: 436 },
  { file: "dogparking", x: 752 },
];

// Shelves of goods inside the shop, blurred so the stickers stand out.
const GOODS = [
  "#c98f5a",
  "#7d9a78",
  "#e3c58d",
  "#a9604a",
  "#6d8ba6",
  "#d9b48a",
];

/** A shop window and door seen from the street, with stickers on the glass. */
export default function Shopfront() {
  return (
    <svg
      viewBox="0 0 1000 750"
      role="img"
      aria-label="A shop seen from the street, with window alarm, no loitering and security stickers in the window, and dog parking and QR code stickers on the door"
      className="block w-full rounded-3xl"
    >
      <defs>
        <linearGradient id="room" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7ead2" />
          <stop offset="1" stopColor="#cdb393" />
        </linearGradient>
        <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#bcd3e6" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="lamp">
          <stop offset="0" stopColor="#fffdf4" />
          <stop offset="0.35" stopColor="#ffedbd" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffe7ad" stopOpacity="0" />
        </radialGradient>
        <filter id="far" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <clipPath id="glass">
          <rect x="52" y="172" width="552" height="452" rx="4" />
          <rect x="692" y="172" width="252" height="492" rx="4" />
        </clipPath>
      </defs>

      {/* Painted front, name board and pavement */}
      <rect width="1000" height="750" fill="#0f2238" />
      <rect y="126" width="1000" height="8" fill="#24405f" />
      <text
        x="500"
        y="67"
        dominantBaseline="central"
        textAnchor="middle"
        fontSize="50"
        className="display"
        fill="#fff"
      >
        Your shop
      </text>
      <rect y="712" width="1000" height="38" fill="#b8c2cb" />

      {/* Frames */}
      <rect x="36" y="156" width="584" height="484" rx="8" fill="#24405f" />
      <rect x="672" y="152" width="292" height="560" rx="8" fill="#24405f" />

      <g clipPath="url(#glass)">
        <rect width="1000" height="750" fill="url(#room)" />
        <g filter="url(#far)">
          {[330, 470, 610].map((shelf, row) => (
            <g key={shelf}>
              {Array.from({ length: 22 }, (_, i) => (
                <rect
                  key={i}
                  x={20 + i * 45}
                  y={shelf - 52 - ((i * 7 + row * 5) % 4) * 9}
                  width={30 + ((i + row) % 3) * 5}
                  height={90}
                  fill={GOODS[(i * 5 + row * 2) % GOODS.length]}
                />
              ))}
              <rect y={shelf} width="1000" height="16" fill="#8a6a4c" />
            </g>
          ))}
        </g>
        {[150, 328, 506, 818].map((x) => (
          <circle key={x} cx={x} cy="218" r="62" fill="url(#lamp)" />
        ))}
        <rect width="1000" height="750" fill="url(#shine)" />
        <path
          d="M250 150h120L90 680H-30zM410 150h36L166 680h-36zM880 150h70L670 700h-70z"
          fill="#fff"
          opacity="0.16"
        />
      </g>

      <rect x="678" y="400" width="8" height="104" rx="4" fill="#e6ebf0" />

      <g className="sign-shadow">
        {STICKERS.map(({ file, x }) => (
          <image
            key={file}
            href={`/signs/${file}.webp`}
            x={x}
            y={TOP}
            width={WIDTH}
            height={HEIGHT}
          />
        ))}
        <QrSticker
          style="wording"
          link="https://www.stickerology.com/#windows"
          wording="Scan for our menu"
          x={752}
          y={TOP + HEIGHT + 26}
          width={WIDTH}
          height={WIDTH}
        />
      </g>
    </svg>
  );
}
