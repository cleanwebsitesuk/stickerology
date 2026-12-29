import Showcase from "@/components/showcase";
import SizeGuide from "@/components/size-guide";
import Studio from "@/components/studio";
import { EBAY_FEEDBACK_URL, EMAIL, PHONE, WHATSAPP } from "@/lib/site";

const RATINGS = [
  ["43K", "items sold"],
  ["4.9 out of 5", "for accurate description"],
  ["4.9 out of 5", "for communication"],
];

const WRAP = "mx-auto max-w-[80rem] px-5 lg:px-8";
const CONTACT =
  "rounded-full bg-white px-7 py-3.5 text-lg font-bold text-ink transition-colors hover:bg-panel";

export default function Home() {
  return (
    <main>
      <Showcase />
      <Studio />
      <SizeGuide />

      <section aria-label="Customer satisfaction" className="bg-panel text-ink">
        <div
          className={`${WRAP} grid items-center gap-x-16 gap-y-10 py-16 sm:py-24 lg:grid-cols-2`}
        >
          <div>
            <p className="display text-[clamp(5rem,15vw,11rem)] text-blue">
              98.3%
            </p>
            <h2 className="display mt-3 text-3xl sm:text-5xl">
              positive customer feedback
            </h2>
          </div>
          <div>
            <dl>
              {RATINGS.map(([value, label]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-ink/20 py-4 first:pt-0"
                >
                  <dt className="text-lg">{label}</dt>
                  <dd className="order-first text-2xl font-bold sm:text-3xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 leading-relaxed text-body">
              Ratings from buyers at our eBay shop, Dadmiral, open since 2010.
              Scores out of 5 are averages for the last 12 months.{" "}
              <a
                href={EBAY_FEEDBACK_URL}
                className="font-bold text-ink underline decoration-2 underline-offset-4"
              >
                Read the feedback
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-ink text-white">
        <div className={`${WRAP} pb-8 pt-16 sm:pt-24`}>
          <h2 className="display text-5xl sm:text-7xl">Contact us</h2>
          <p className="mt-4 max-w-lg text-lg font-medium leading-relaxed sm:text-xl">
            For a price, a custom sign or any question about the range, please
            get in touch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {PHONE && (
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={CONTACT}>
                Call {PHONE}
              </a>
            )}
            {WHATSAPP && (
              <a href={`https://wa.me/${WHATSAPP}`} className={CONTACT}>
                Message us on WhatsApp
              </a>
            )}
            {EMAIL && (
              <a href={`mailto:${EMAIL}`} className={CONTACT}>
                Email {EMAIL}
              </a>
            )}
            {!PHONE && !WHATSAPP && !EMAIL && (
              <p className="rounded-2xl border-2 border-dashed border-white px-5 py-3 text-lg font-bold">
                Draft: phone, WhatsApp or email to be added here
              </p>
            )}
          </div>
          <p className="mt-16 border-t border-white/30 pt-5 font-semibold sm:mt-24">
            © {new Date().getFullYear()} Stickerology
          </p>
        </div>
      </section>
    </main>
  );
}
