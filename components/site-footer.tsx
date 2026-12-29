import { EBAY_SHOP_URL } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 sm:flex-row sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} Stickerology. Safety signs and stickers.
        </p>
        <p>
          <a
            href={EBAY_SHOP_URL}
            className="font-semibold text-ink underline underline-offset-4"
          >
            eBay shop, trading as Dadmiral
          </a>
        </p>
      </div>
    </footer>
  );
}
