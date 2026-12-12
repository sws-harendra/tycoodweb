import Link from "next/link";
import { ArrowRight } from "lucide-react";

const QUICK_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Services", href: "#services" },
  { label: "Truck Types", href: "#truck-types" },
  { label: "FTL", href: "#ftl-services" },
  { label: "Routes & Patna", href: "#routes" },
  { label: "Goods We Transport", href: "#goods-transport" },
  { label: "5-Step Process", href: "#how-to-book" },
  { label: "FAQs", href: "#faq-heading" },
];

export function SectionQuickNav() {
  return (
    <nav
      aria-label="Online truck sections"
      className="border-b border-teal-100/90 bg-white/95 py-3 shadow-2xs"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center gap-2 overflow-x-auto py-0.5 text-sm font-semibold text-slate-700 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {QUICK_LINKS.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className="inline-flex min-h-9 items-center rounded-full border border-transparent bg-[#F7FAF9] px-3.5 py-1.5 transition-colors hover:border-teal-200 hover:bg-[#E8F6F4] hover:text-[#0E605F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E605F]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <Link
          href="/#lead-callback"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-[#F5A623] px-5 py-2 text-sm font-bold text-[#073E3D] shadow-xs transition-colors hover:bg-[#f7b643] md:inline-flex"
        >
          <span>Book a Truck</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
}
