import Shopfront from "@/components/shopfront";
import Showcase from "@/components/showcase";
import SizeGuide from "@/components/size-guide";
import StickerCard, { type Glyph } from "@/components/sticker-card";
import Studio from "@/components/studio";
import { EBAY_FEEDBACK_URL, PHONE, whatsappLink } from "@/lib/site";

const BLUE = { text: "text-blue", bg: "bg-blue" };
const GREEN = { text: "text-green", bg: "bg-green" };
const RED = { text: "text-red", bg: "bg-red" };
const BLACK = { text: "text-[#111]", bg: "bg-[#111]" };

// Real comments left by buyers on eBay, word for word.
const REVIEWS: {
  text: string;
  glyph: Glyph;
  colour: typeof BLUE;
  tilt: string;
}[] = [
  {
    text: "Good quality stickers, fantastic quality products and a professional customer service",
    glyph: "thumb",
    colour: BLUE,
    tilt: "-rotate-2",
  },
  {
    text: "Perfect - exactly as described. Does a great job.",
    glyph: "tick",
    colour: GREEN,
    tilt: "rotate-1 lg:translate-y-5",
  },
  {
    text: "Excellent seller. Great communication. Custom order. Really pleased. Thank you",
    glyph: "smile",
    colour: BLACK,
    tilt: "-rotate-1",
  },
  {
    text: "Excellent seller as always. Happy return customer. Recommended. Thank you",
    glyph: "heart",
    colour: RED,
    tilt: "rotate-2 lg:translate-y-5",
  },
];

const WRAP = "mx-auto max-w-[80rem] px-5 lg:px-8";

export default function Home() {
  return (
    <main>
      <Showcase />
      <section
        id="windows"
        className={`${WRAP} grid items-center gap-10 pt-16 sm:pt-24 lg:grid-cols-[1fr_1.25fr] lg:gap-16`}
      >
        <div>
          <h2 className="display text-4xl text-ink sm:text-6xl">
            Fitted inside, seen from the street
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            Our window stickers go on the inside of your glass and face out.
            Customers can read them from the street, while the sticker stays out
            of the rain and out of reach.
          </p>
          <p className="mt-4 max-w-md text-lg leading-relaxed">
            We also make regular stickers for doors, walls and counters.
          </p>
        </div>
        <Shopfront />
      </section>
      <Studio />
      <SizeGuide />

      <section
        aria-labelledby="reviews"
        className="overflow-hidden bg-panel text-ink"
      >
        <div className="mx-auto max-w-[80rem] py-16 sm:py-24">
          <h2
            id="reviews"
            className="display px-5 text-4xl sm:text-6xl lg:px-8"
          >
            What our customers say
          </h2>
          <ul className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-14 pt-10 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible lg:px-8 lg:pt-14">
            {REVIEWS.map(({ text, tilt, ...card }) => (
              <li
                key={text}
                className="w-[70vw] max-w-[18rem] shrink-0 snap-start lg:w-auto lg:max-w-none"
              >
                <StickerCard
                  {...card}
                  foot="Verified eBay buyer"
                  className={`h-full ${tilt}`}
                >
                  <blockquote className="text-lg xl:text-xl">
                    “{text}”
                  </blockquote>
                </StickerCard>
              </li>
            ))}
          </ul>
          <p className="max-w-3xl px-5 text-lg leading-relaxed text-body lg:mt-4 lg:px-8">
            We have sold 43K items on eBay, and 98.3% of feedback in the last 12
            months was positive.{" "}
            <a
              href={EBAY_FEEDBACK_URL}
              className="font-bold text-ink underline decoration-2 underline-offset-4"
            >
              Read all the feedback
            </a>
          </p>
        </div>
      </section>

      <section id="contact" className="overflow-hidden bg-ink text-white">
        <div className={`${WRAP} pb-8 pt-16 sm:pt-24`}>
          <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
            <div>
              <h2 className="display text-5xl sm:text-7xl">Contact us</h2>
              <p className="mt-4 max-w-lg text-lg font-medium leading-relaxed sm:text-xl">
                Call or message us for a price, or to talk through an idea for
                your shop.
              </p>
            </div>
            <div className="grid max-w-xl grid-cols-2 gap-4 sm:gap-8">
              <a href={PHONE.href} className="block rounded-2xl">
                <StickerCard
                  glyph="phone"
                  colour={BLUE}
                  foot="Tap to call"
                  className="h-full -rotate-2"
                >
                  <span className="text-lg sm:text-2xl">
                    Call us
                    <br />
                    <span className="whitespace-nowrap">{PHONE.label}</span>
                  </span>
                </StickerCard>
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener"
                className="block rounded-2xl"
              >
                <StickerCard
                  glyph="chat"
                  colour={GREEN}
                  foot="Tap to message"
                  className="h-full rotate-2"
                >
                  <span className="text-lg sm:text-2xl">
                    Message us on WhatsApp
                  </span>
                </StickerCard>
              </a>
            </div>
          </div>
          <p className="mt-16 border-t border-white/30 pt-5 font-semibold sm:mt-20">
            © {new Date().getFullYear()} Stickerology
          </p>
        </div>
      </section>
    </main>
  );
}
