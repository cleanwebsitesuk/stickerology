import SignSvg from "@/components/sign-svg";

/** A shop window and door seen from the street, with stickers on the glass. */
export default function Shopfront() {
  return (
    <svg
      viewBox="0 0 1000 760"
      role="img"
      aria-label="A shop seen from the street, with stickers on its window and door showing a QR code, a window alarm warning, a door warning and dog parking"
      className="block w-full rounded-3xl"
    >
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9d2e6" />
          <stop offset="1" stopColor="#e2eef7" />
        </linearGradient>
        <clipPath id="panes">
          <path d="M60 170h530v430H60zM676 170h258v500H676z" />
        </clipPath>
      </defs>

      <rect width="1000" height="760" fill="#0a5cab" />
      <rect y="700" width="1000" height="60" fill="#c9d3dc" />

      {/* Name board */}
      <rect x="24" y="24" width="952" height="104" rx="6" fill="#0f2238" />
      <text
        x="500"
        y="94"
        textAnchor="middle"
        fontSize="52"
        className="display"
        fill="#fff"
      >
        Your shop
      </text>

      {/* Glass, lamps and shelves behind it, then reflections */}
      <rect x="40" y="150" width="570" height="470" fill="#fff" />
      <rect x="650" y="150" width="310" height="550" fill="#fff" />
      <g clipPath="url(#panes)">
        <rect width="1000" height="760" fill="url(#glass)" />
        <g fill="#7f9fb9">
          <path d="M178 170h4v60h-4zM323 170h4v40h-4zM468 170h4v60h-4z" />
          <path d="M150 262a30 32 0 0 1 60 0zM295 242a30 32 0 0 1 60 0zM440 262a30 32 0 0 1 60 0z" />
          <path d="M60 560h530v12H60z" />
        </g>
        <path
          d="M150 160h90L-60 620h-90zM270 160h30L0 620h-30zM850 160h70L620 700h-70z"
          fill="#fff"
          opacity="0.35"
        />
      </g>
      <rect x="650" y="395" width="14" height="110" rx="7" fill="#0f2238" />

      {/* Stickers */}
      <g className="sign-shadow">
        <image
          href="/signs/dooropens.webp"
          x={722}
          y={208}
          width={168}
          height={228}
        />
        <image
          href="/signs/dogparking.webp"
          x={749}
          y={480}
          width={114}
          height={155}
        />
        <SignSvg
          x={92}
          y={314}
          width={168}
          height={228}
          type="qr"
          heading="Leave a review"
          message="Scan to start"
        />
        <image
          href="/signs/windowalarm.webp"
          x={446}
          y={386}
          width={114}
          height={155}
        />
      </g>
    </svg>
  );
}
