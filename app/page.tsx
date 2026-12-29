import Image from "next/image";
import {
  EBAY_MESSAGE_URL,
  EBAY_SHOP_URL,
  EMAIL,
  PHONE,
} from "@/lib/site";

type Sign = { file: string; alt: string };

const HERO_SIGNS: Sign[] = [
  { file: "servedwait", alt: "Please wait here to be served" },
  { file: "stairs", alt: "Caution, steep stairs" },
  { file: "pedestrians", alt: "Pedestrians must use this route" },
  { file: "mph20", alt: "20 mph speed limit" },
  { file: "bicycle", alt: "Bicycle parking" },
  { file: "ice", alt: "Caution, ice on path" },
  { file: "seatbelts", alt: "Seatbelts must be worn" },
];

const RANGE: { title: string; text: string; signs: Sign[] }[] = [
  {
    title: "Site and workplace safety",
    text: "Protective equipment, work in progress, fire equipment, first aid and emergency assembly points.",
    signs: [
      { file: "workprogress", alt: "Caution, work in progress" },
      { file: "respirators", alt: "Respirators must be worn in this area" },
      { file: "scaffold", alt: "Keep off scaffolding" },
      { file: "firstaid", alt: "First aid box" },
      { file: "extinguisher", alt: "Fire extinguisher" },
      { file: "assembly", alt: "Emergency assembly point" },
    ],
  },
  {
    title: "Kitchens and food hygiene",
    text: "Hand washing, food preparation and storage areas, and allergen notices.",
    signs: [
      { file: "washhands", alt: "Wash your hands before commencing work" },
      { file: "rawmeat", alt: "Raw meat only" },
      { file: "cooked", alt: "Cooked meat only" },
      { file: "vegetables", alt: "Vegetables only" },
      { file: "nuts", alt: "Allergy alert, nuts in this area" },
      { file: "glutenfree", alt: "Gluten-free fryer" },
    ],
  },
  {
    title: "Security and access",
    text: "CCTV and alarm notices, visitor instructions and restricted areas.",
    signs: [
      { file: "cctv", alt: "Entry implies consent to CCTV recording" },
      { file: "staffonly", alt: "Stop, staff only" },
      { file: "reception", alt: "Visitors must report to reception" },
      { file: "unaccompanied", alt: "No unaccompanied visitors" },
      { file: "windowalarm", alt: "Warning, this window is alarmed" },
      { file: "patrol", alt: "Security guards on patrol" },
    ],
  },
  {
    title: "Parking and vehicles",
    text: "Speed limits, electric vehicle bays, private roads and access restrictions.",
    signs: [
      { file: "mph5", alt: "5 mph site speed limit" },
      { file: "ev", alt: "Reserved for electric vehicles" },
      { file: "children", alt: "Slow down, children and pets at play" },
      { file: "evpoint", alt: "EV charging point" },
      { file: "hgv", alt: "No access for HGVs" },
      { file: "turning", alt: "Private road, no turning beyond this point" },
    ],
  },
  {
    title: "Animals and property",
    text: "Dogs, horses and livestock, footpaths, fences and gates.",
    signs: [
      { file: "dogs", alt: "Caution, dogs" },
      { file: "footpath", alt: "Public footpath ahead" },
      { file: "horses", alt: "Horses, pass slow and wide" },
      { file: "sheep", alt: "Warning, sheep and lambs" },
      { file: "fence", alt: "Do not climb the fence" },
      { file: "hedgehogs", alt: "Caution, hedgehogs crossing" },
    ],
  },
];

// Width and height in millimetres, largest first so smaller sizes draw on top.
const SIZES = [
  [300, 407],
  [250, 340],
  [200, 272],
  [150, 204],
  [106, 145],
  [72, 100],
];

const WRAP = "mx-auto max-w-6xl px-5 sm:px-8";
const H2 =
  "text-3xl font-extrabold leading-tight tracking-tight text-ink text-balance sm:text-4xl";
const PRIMARY =
  "inline-block rounded-md bg-mandatory px-6 pb-3 pt-3.5 text-lg font-bold text-white hover:bg-mandatory-dark";
const SECONDARY =
  "inline-block rounded-md border-2 border-ink px-6 pb-2.5 pt-3 text-lg font-bold text-ink hover:bg-ink hover:text-white";
const ON_BLUE =
  "inline-block rounded-md border-2 border-white px-6 pb-2.5 pt-3 text-lg font-bold";

function SignImage({
  sign,
  sizes,
  eager = false,
}: {
  sign: Sign;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={`/signs/${sign.file}.webp`}
      alt={sign.alt}
      width={720}
      height={979}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className="h-auto w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
    />
  );
}

function SizeChart() {
  return (
    <svg
      viewBox="-1 -1 302 409"
      role="img"
      aria-label="The six sign sizes drawn to scale, from 72 by 100 millimetres up to 300 by 407 millimetres"
      className="w-full max-w-sm"
    >
      {SIZES.map(([w, h], i) => {
        const smallest = i === SIZES.length - 1;
        return (
          <g key={w}>
            <rect
              x={0}
              y={407 - h}
              width={w}
              height={h}
              rx={w * 0.045}
              className={
                smallest
                  ? "fill-mandatory stroke-mandatory"
                  : "fill-white stroke-ink"
              }
              strokeWidth={1.5}
            />
            <text
              x={9}
              y={407 - h + 23}
              fontSize={12.5}
              fontWeight={700}
              className={smallest ? "fill-white" : "fill-ink"}
            >
              {w} × {h}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <section className={`${WRAP} pb-10 pt-10 sm:pb-14 sm:pt-16`}>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink text-balance sm:text-6xl">
          Safety signs and stickers for workplaces, kitchens, vehicles and
          property
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl">
          Supplied in a range of sizes, for standard surfaces or the inside of
          glass. Custom signs and QR code stickers are made to order.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#contact" className={PRIMARY}>
            Contact us
          </a>
          <a href="#range" className={SECONDARY}>
            View the range
          </a>
        </div>
      </section>

      <div className="overflow-hidden bg-wall py-8 sm:py-12">
        <ul className="flex justify-center gap-4 sm:gap-6">
          {HERO_SIGNS.map((sign) => (
            <li
              key={sign.file}
              className="w-[clamp(7.5rem,12.4vw,13rem)] shrink-0"
            >
              <SignImage sign={sign} sizes="(min-width: 970px) 13vw, 120px" eager />
            </li>
          ))}
        </ul>
      </div>

      <section aria-label="Our record on eBay" className={`${WRAP} py-10 sm:py-12`}>
        <dl className="grid gap-5 sm:grid-cols-3 sm:gap-8">
          {[
            ["43K", "items sold on eBay"],
            ["98.3%", "positive feedback"],
            ["2010", "eBay member since"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="flex flex-row-reverse items-baseline justify-end gap-3 sm:flex-col-reverse sm:gap-0"
            >
              <dt className="text-lg">{label}</dt>
              <dd className="w-28 text-3xl font-extrabold tracking-tight text-ink sm:w-auto sm:text-4xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="range" className="bg-panel py-14 sm:py-20">
        <div className={WRAP}>
          <h2 className={H2}>Our range</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            A selection from more than 200 designs. The full range is listed in{" "}
            <a
              href={EBAY_SHOP_URL}
              className="font-semibold text-ink underline underline-offset-4"
            >
              our eBay shop, trading as Dadmiral
            </a>
            .
          </p>

          {RANGE.map((group) => (
            <div key={group.title} className="mt-10 border-t border-ink/25 pt-6 sm:mt-14">
              <div className="grid gap-x-8 gap-y-1 md:grid-cols-2">
                <h3 className="text-2xl font-bold tracking-tight text-ink">
                  {group.title}
                </h3>
                <p className="leading-relaxed md:pt-1">{group.text}</p>
              </div>
              <ul className="mt-6 grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-6">
                {group.signs.map((sign) => (
                  <li key={sign.file}>
                    <SignImage
                      sign={sign}
                      sizes="(min-width: 1152px) 165px, (min-width: 1024px) 15vw, 31vw"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="sizes" className={`${WRAP} py-14 sm:py-20`}>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className={H2}>Sizes and types</h2>
            <p className="mt-3 text-lg leading-relaxed">
              Most signs are available in six sizes, shown here to scale in
              millimetres. The 200 × 272 size is slightly smaller than a sheet
              of A4.
            </p>
            <dl className="mt-8 space-y-6 text-lg leading-relaxed">
              <div>
                <dt className="font-bold text-ink">Standard sticker</dt>
                <dd>
                  Applied to the front of a surface, such as a wall, door or
                  panel.
                </dd>
              </div>
              <div>
                <dt className="font-bold text-ink">Inside glass sticker</dt>
                <dd>
                  Applied to the inside of a window or glass door and read from
                  outside.
                </dd>
              </div>
            </dl>
          </div>
          <div className="md:justify-self-end md:w-full md:max-w-sm">
            <SizeChart />
          </div>
        </div>
      </section>

      <div className={WRAP}>
        <div className="grid gap-14 border-t border-line py-14 sm:py-20 md:grid-cols-2 md:gap-16">
          <section id="custom">
            <h2 className={H2}>Custom signs</h2>
            <p className="mt-3 text-lg leading-relaxed">
              If the sign you need is not in our range, we can make it to
              order. When you contact us, please include:
            </p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-lg leading-relaxed marker:text-mandatory">
              <li>the wording, and any symbol or logo</li>
              <li>the size and quantity</li>
              <li>where the sign will be used</li>
              <li>whether it is for the inside of glass</li>
            </ul>
          </section>

          <section id="qr-codes">
            <h2 className={H2}>QR code stickers</h2>
            <p className="mt-3 text-lg leading-relaxed">
              Printed with your own link, so customers can open your website,
              menu, booking page or Wi-Fi details by scanning the sticker.
            </p>
            <figure className="mt-7 flex items-end gap-5">
              <div className="w-44 shrink-0 rounded-lg border border-line bg-white p-2.5 shadow-sm">
                <Image
                  src="/qr-example.svg"
                  alt="QR code that opens stickerology.com"
                  width={160}
                  height={160}
                  unoptimized
                  className="h-auto w-full"
                />
                <p className="mt-1.5 rounded bg-mandatory px-2 pb-1.5 pt-2 text-center text-lg font-bold leading-tight text-white">
                  Scan to visit our website
                </p>
              </div>
              <figcaption className="leading-relaxed">
                Example. This code opens stickerology.com.
              </figcaption>
            </figure>
          </section>
        </div>
      </div>

      <section id="contact" className="on-blue bg-mandatory py-14 text-white sm:py-20">
        <div className={WRAP}>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Contact us
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            For custom signs, QR code stickers or any question about the range,
            please get in touch.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {PHONE && (
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={ON_BLUE}>
                Call {PHONE}
              </a>
            )}
            {EMAIL && (
              <a href={`mailto:${EMAIL}`} className={ON_BLUE}>
                {EMAIL}
              </a>
            )}
            <a
              href={EBAY_MESSAGE_URL}
              className="inline-block rounded-md border-2 border-white bg-white px-6 pb-2.5 pt-3 text-lg font-bold text-mandatory hover:bg-panel"
            >
              Message us on eBay
            </a>
            <a href={EBAY_SHOP_URL} className={`${ON_BLUE} hover:bg-mandatory-dark`}>
              Visit our eBay shop
            </a>
          </div>
          <p className="mt-5">Our eBay shop trades as Dadmiral.</p>
        </div>
      </section>
    </main>
  );
}
