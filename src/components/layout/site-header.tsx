import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { StickyHeaderShell } from "@/components/layout/sticky-header-shell";
import { ServicesMenuDropdown } from "@/components/layout/services-menu-dropdown";
import { MobileNavMenu } from "@/components/layout/mobile-nav-menu";
import { getWhatsAppLink, siteConfig } from "@/config/site";

const SECONDARY_LINKS = [
  { title: "Online Truck", href: "/online-truck" },
  { title: "Partner", href: "/partner" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <StickyHeaderShell>
      <Container>
        <div className="pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full border border-teal-200/80 bg-white/90 px-3 text-foreground shadow-lg shadow-teal-950/5 backdrop-blur-xl motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[compact=true]/header:h-13 group-data-[compact=true]/header:max-w-4xl group-data-[compact=true]/header:border-teal-300/80 group-data-[compact=true]/header:bg-white/95 group-data-[compact=true]/header:px-2.5 group-data-[compact=true]/header:shadow-xl group-data-[compact=true]/header:shadow-teal-950/10 sm:h-16 sm:gap-3 sm:px-4">
          {/* Signature Brand Lockup */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full py-1 pr-1.5 pl-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-brand to-brand-secondary text-white shadow-sm shadow-brand/25 motion-safe:transition-transform motion-safe:duration-300 group-data-[compact=true]/header:scale-90 sm:h-9 sm:w-9">
              <MapPin className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
            </span>
            <span className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-base font-extrabold tracking-tight text-foreground motion-safe:transition-all motion-safe:duration-300 group-data-[compact=true]/header:text-[15px] sm:text-lg">
                {siteConfig.name}
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-teal-200 bg-mint px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-brand uppercase motion-safe:transition-all motion-safe:duration-300 group-data-[compact=true]/header:hidden sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Patna
              </span>
            </span>
          </Link>

          {/* Desktop Center Navigation with Native Services Mega-Menu */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <ul className="flex items-center gap-1 rounded-full bg-mint-soft p-1 text-sm font-semibold text-slate-700 motion-safe:transition-all motion-safe:duration-300 group-data-[compact=true]/header:gap-0.5 group-data-[compact=true]/header:p-0.5 group-data-[compact=true]/header:text-[13px]">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-9 items-center rounded-full px-3.5 transition-colors hover:bg-white hover:text-brand hover:shadow-2xs group-data-[compact=true]/header:min-h-8 group-data-[compact=true]/header:px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Home
                </Link>
              </li>

              <li className="relative">
                <ServicesMenuDropdown />
              </li>

              {SECONDARY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center whitespace-nowrap rounded-full px-3.5 transition-colors hover:bg-white hover:text-brand hover:shadow-2xs group-data-[compact=true]/header:min-h-8 group-data-[compact=true]/header:px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Right Action Pill */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-teal-200 bg-mint-soft px-3.5 text-xs font-semibold text-brand transition-all hover:bg-mint group-data-[compact=true]/header:min-h-9 group-data-[compact=true]/header:px-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <MessageCircle className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
              <span className="group-data-[compact=true]/header:hidden">WhatsApp</span>
            </a>

            <Link
              href="/#lead-callback"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-linear-to-r from-brand to-brand-secondary px-4 text-xs font-bold text-white shadow-md shadow-brand/20 transition-all hover:opacity-95 group-data-[compact=true]/header:min-h-9 group-data-[compact=true]/header:px-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get Callback</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Responsive Mobile Drawer */}
          <MobileNavMenu />
        </div>
      </Container>
    </StickyHeaderShell>
  );
}
