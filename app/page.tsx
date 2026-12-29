import Image from "next/image";
import SignCarousel, { type SignGroup } from "@/components/sign-carousel";
import { EBAY_FEEDBACK_URL, EMAIL, PHONE, WHATSAPP } from "@/lib/site";

const RANGE: SignGroup[] = [
  {
    label: "Property",
    signs: [
      { file: "cctv", alt: "Entry implies consent to CCTV recording" },
      { file: "dogs", alt: "Caution, dogs" },
      { file: "windowalarm", alt: "Warning, this window is alarmed" },
      { file: "fence", alt: "Do not climb the fence" },
      { file: "stairs", alt: "Caution, steep stairs" },
      { file: "ice", alt: "Caution, ice on path" },
      { file: "hedgehogs", alt: "Caution, hedgehogs crossing" },
    ],
  },
  {
    label: "Parking",
    signs: [
      { file: "children", alt: "Slow down, children and pets at play" },
      { file: "turning", alt: "Private road, no turning beyond this point" },
      { file: "ev", alt: "Reserved for electric vehicles" },
      { file: "mph5", alt: "5 mph site speed limit" },
      { file: "mph20", alt: "20 mph speed limit" },
      { file: "evpoint", alt: "EV charging point" },
      { file: "bicycle", alt: "Bicycle parking" },
      { file: "hgv", alt: "No access for HGVs" },
    ],
  },
  {
    label: "Shops and offices",
    signs: [
      { file: "servedwait", alt: "Please wait here to be served" },
      { file: "staffonly", alt: "Stop, staff only" },
      { file: "reception", alt: "Visitors must report to reception" },
      { file: "unaccompanied", alt: "No unaccompanied visitors" },
      { file: "extinguisher", alt: "Fire extinguisher" },
      { file: "firstaid", alt: "First aid box" },
      { file: "assembly", alt: "Emergency assembly point" },
    ],
  },
  {
    label: "Kitchens",
    signs: [
      { file: "washhands", alt: "Wash your hands before commencing work" },
      { file: "nuts", alt: "Allergy alert, nuts in this area" },
      { file: "glutenfree", alt: "Gluten-free fryer" },
      { file: "rawmeat", alt: "Raw meat only" },
      { file: "cooked", alt: "Cooked meat only" },
      { file: "vegetables", alt: "Vegetables only" },
    ],
  },
  {
    label: "Sites and farms",
    signs: [
      { file: "workprogress", alt: "Caution, work in progress" },
      { file: "scaffold", alt: "Keep off scaffolding" },
      { file: "respirators", alt: "Respirators must be worn in this area" },
      { file: "seatbelts", alt: "Seatbelts must be worn" },
      { file: "pedestrians", alt: "Pedestrians must use this route" },
      { file: "patrol", alt: "Security guards on patrol" },
      { file: "footpath", alt: "Public footpath ahead" },
      { file: "horses", alt: "Horses, pass slow and wide" },
      { file: "sheep", alt: "Warning, sheep and lambs" },
    ],
  },
];

const RATINGS = [
  ["43K", "items sold"],
  ["98.3%", "positive feedback"],
  ["4.9 / 5", "accurate description"],
  ["4.9 / 5", "communication"],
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
const BUTTON =
  "inline-block rounded-md px-6 pb-3 pt-3.5 text-lg font-bold";
const ON_BLUE = `${BUTTON} bg-white text-mandatory hover:bg-panel`;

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
      <section className={`${WRAP} pb-8 pt-8 sm:pb-12 sm:pt-14`}>
        <h1 className="max-w-4xl text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-ink text-balance sm:text-6xl">
          Signs and stickers for homes, businesses and vehicles
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed sm:mt-5 sm:text-xl">
          More than 200 designs in a range of sizes, with custom signs and QR
          code stickers made to order.
        </p>
        <a
          href="#contact"
          className={`${BUTTON} mt-6 bg-mandatory text-white hover:bg-mandatory-dark`}
        >
          Contact us
        </a>
      </section>

      <section
        id="range"
        aria-label="Our range"
        className="on-blue bg-wall py-6 sm:py-10"
      >
        <SignCarousel groups={RANGE} />
      </section>

      <section className={`${WRAP} py-14 sm:py-20`}>
        <h2 className={H2}>Customer satisfaction</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">
          We have been on eBay since 2010, under the shop name Dadmiral. These
          are our ratings from buyers there. Scores out of 5 are averages for
          the last 12 months.
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-7 lg:grid-cols-4">
          {RATINGS.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-lg leading-snug">{label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-7">
          <a
            href={EBAY_FEEDBACK_URL}
            className="font-semibold text-ink underline underline-offset-4"
          >
            Read our customer feedback on eBay
          </a>
        </p>
      </section>

      <section id="sizes" className="bg-panel py-14 sm:py-20">
        <div className={`${WRAP} grid items-center gap-10 md:grid-cols-2 md:gap-16`}>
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
        <div className="grid gap-14 py-14 sm:py-20 md:grid-cols-2 md:gap-16">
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
            {WHATSAPP && (
              <a href={`https://wa.me/${WHATSAPP}`} className={ON_BLUE}>
                Message us on WhatsApp
              </a>
            )}
            {EMAIL && (
              <a href={`mailto:${EMAIL}`} className={ON_BLUE}>
                Email {EMAIL}
              </a>
            )}
            {!PHONE && !WHATSAPP && !EMAIL && (
              <p className="rounded-md border-2 border-dashed border-white px-5 pb-2.5 pt-3 text-lg font-bold">
                Draft: phone, WhatsApp or email to be added here
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
