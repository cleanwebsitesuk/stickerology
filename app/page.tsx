import Shopfront from "@/components/shopfront";
import Showcase from "@/components/showcase";
import SizeGuide from "@/components/size-guide";
import Studio from "@/components/studio";
import { EBAY_FEEDBACK_URL, PHONE, whatsappLink } from "@/lib/site";

// Real comments left by buyers on eBay, word for word.
const REVIEWS = [
  "Excellent seller. Great communication. Custom order. Really pleased. Thank you",
  "Perfect - exactly as described. Does a great job.",
  "Excellent seller as always. Happy return customer. Recommended. Thank you",
];

const WRAP = "mx-auto max-w-[80rem] px-5 lg:px-8";
const CONTACT =
  "rounded-full bg-white px-7 py-3.5 text-lg font-bold text-ink transition-colors hover:bg-panel";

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

      <section aria-labelledby="reviews" className="bg-panel text-ink">
        <div className={`${WRAP} py-16 sm:py-24`}>
          <h2 id="reviews" className="text-lg font-bold text-blue sm:text-xl">
            What our customers say
          </h2>
          <blockquote className="display mt-5 max-w-5xl text-[clamp(2rem,5vw,4rem)] leading-[1.08]">
            “Good quality stickers, fantastic quality products and a
            professional customer service”
          </blockquote>
          <ul className="mt-12 grid gap-x-12 gap-y-8 sm:mt-16 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <li key={review} className="border-t-2 border-ink pt-5">
                <blockquote className="text-xl font-semibold leading-snug">
                  “{review}”
                </blockquote>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-3xl text-lg leading-relaxed text-body">
            All from verified buyers at our eBay shop, where we have sold 43K
            items and 98.3% of feedback in the last 12 months was positive.{" "}
            <a
              href={EBAY_FEEDBACK_URL}
              className="font-bold text-ink underline decoration-2 underline-offset-4"
            >
              Read all the feedback
            </a>
          </p>
        </div>
      </section>

      <section id="contact" className="bg-ink text-white">
        <div className={`${WRAP} pb-8 pt-16 sm:pt-24`}>
          <h2 className="display text-5xl sm:text-7xl">Contact us</h2>
          <p className="mt-4 max-w-lg text-lg font-medium leading-relaxed sm:text-xl">
            Call or message us for a price, or to talk through an idea for your
            shop.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE.href} className={CONTACT}>
              Call {PHONE.label}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              className={CONTACT}
            >
              Message us on WhatsApp
            </a>
          </div>
          <p className="mt-16 border-t border-white/30 pt-5 font-semibold sm:mt-24">
            © {new Date().getFullYear()} Stickerology
          </p>
        </div>
      </section>
    </main>
  );
}
