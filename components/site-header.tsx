import Link from "next/link";

const NAV = [
  { href: "/#range", label: "Range" },
  { href: "/#sizes", label: "Sizes" },
  { href: "/#custom", label: "Custom signs" },
  { href: "/#qr-codes", label: "QR codes" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="py-2 text-2xl font-extrabold tracking-tight text-ink"
        >
          Stickerology
        </Link>
        <nav aria-label="Main" className="flex items-center gap-7 font-semibold">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden py-2 text-ink underline-offset-4 hover:underline md:block"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="py-2 font-bold text-mandatory underline-offset-4 hover:underline"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
