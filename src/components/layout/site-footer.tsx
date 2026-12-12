import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Truck,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { HideOnRoutes } from "@/components/layout/hide-on-routes";
import { footerNav } from "@/config/navigation";
import { getWhatsAppLink, siteConfig } from "@/config/site";

const PATNA_ZONES = [
  "Boring Road",
  "Bailey Road",
  "Kankarbagh",
  "Maurya Lok",
  "Fraser Road",
  "Patna Junction",
  "Patna Airport",
  "Danapur",
];

const FOOTER_GROUP_ICONS = [Truck, Users, ShieldCheck] as const;

const FOOTER_PILLARS = [
  { label: "Reliable\nTransportation", icon: Truck },
  { label: "Verified\nService Partners", icon: ShieldCheck },
  { label: "Pan India\nCoverage", icon: MapPin },
  { label: "On-Time\nService", icon: Clock3 },
] as const;

export function SiteFooter() {
  return (
    <footer>
      {/* Pre-Footer App Spotlight Card (shown on non-/online-truck pages) */}
      <HideOnRoutes routes={["/online-truck"]}>
        <div className="border-t border-teal-100 bg-mint-soft py-10">
          <Container>
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#073A39] via-brand to-brand-secondary p-6 text-white shadow-xl shadow-brand/15 sm:p-10">
              <div
                aria-hidden="true"
                className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45"
              />
              <div className="relative grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-bold tracking-wider text-teal-50 uppercase backdrop-blur-sm">
                    <span
                      className="h-2 w-2 rounded-full bg-emerald-300"
                      aria-hidden="true"
                    />
                    Tycood Mobile App • Patna, Bihar
                  </p>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Move Faster Across Patna With One App
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-teal-50/90">
                    Download Tycood on Android &amp; iOS or ping our Patna team directly
                    on WhatsApp for rides, parking, logistics, or mechanic help.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={siteConfig.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-brand shadow-sm transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <Smartphone className="h-4 w-4 text-brand" aria-hidden="true" />
                      Google Play
                    </a>
                    <a
                      href={siteConfig.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/35 bg-white/15 px-4 text-xs font-bold text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <Smartphone className="h-4 w-4 text-teal-100" aria-hidden="true" />
                      App Store
                    </a>
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-[#052928]/70 px-4 text-xs font-bold text-white transition-colors hover:bg-[#052928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-emerald-300"
                        aria-hidden="true"
                      />
                      WhatsApp Desk
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/20 bg-black/20 p-5 backdrop-blur-sm lg:col-span-5">
                  <p className="text-xs font-bold tracking-wider text-teal-100 uppercase">
                    Active Launch Zones in Patna
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {PATNA_ZONES.map((zone) => (
                      <li
                        key={zone}
                        className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white"
                      >
                        {zone}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </HideOnRoutes>

      {/* Main Dark-Teal Cinematic Footer */}
      <div className="relative overflow-hidden bg-[#063635] pt-14 pb-12 text-white">
        {/* Blended Highway Truck Backdrop on Right */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/trucks/hero-truck.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-right opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#063635] via-[#063635]/95 to-[#073E3D]/60" />
          <div className="absolute inset-0 bg-linear-to-t from-[#052C2B] via-transparent to-[#063635]/90" />
        </div>

        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Brand, Description, Direct Contact & Social Icons */}
            <div className="lg:col-span-4 lg:border-r lg:border-white/15 lg:pr-8">
              <Link
                href="/"
                className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <svg
                  viewBox="0 0 44 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-9 w-11 shrink-0"
                >
                  <path
                    d="M3 8C14 4 27 5 39 10L24 30H15L26 14C18 12 10 13 3 16V8Z"
                    fill="#F5A623"
                  />
                  <path
                    d="M7 22C16 18 25 18 33 21L26 30H19L23 24C17 23 12 24 7 26V22Z"
                    fill="#1E8C84"
                  />
                </svg>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-2xl font-black tracking-wide text-white uppercase">
                    {siteConfig.name}
                  </span>
                  <span className="mt-1 text-[10px] font-bold tracking-[0.2em] text-teal-100/85 uppercase">
                    Logistics &amp; Transport
                  </span>
                </span>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-6 text-teal-50/85">
                {siteConfig.description}
              </p>

              <div className="mt-5 flex flex-col gap-3 text-sm font-semibold">
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="inline-flex w-fit items-center gap-3 text-white transition-colors hover:text-amber-300"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-teal-100">
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{siteConfig.phone}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex w-fit items-center gap-3 text-white transition-colors hover:text-amber-300"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-teal-100">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{siteConfig.email}</span>
                </a>
              </div>

              {/* Rounded-Square Outline Action Icons */}
              <div className="mt-6 flex items-center gap-2.5">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Tycood"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/5 text-teal-50 transition-colors hover:border-amber-300 hover:bg-white/15 hover:text-amber-300"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tycood on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/5 text-teal-50 transition-colors hover:border-amber-300 hover:bg-white/15 hover:text-amber-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={siteConfig.links.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tycood on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/5 text-xs font-extrabold text-teal-50 transition-colors hover:border-amber-300 hover:bg-white/15 hover:text-amber-300"
                >
                  X
                </a>
                <Link
                  href="/contact"
                  aria-label="Contact Tycood"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/5 text-teal-50 transition-colors hover:border-amber-300 hover:bg-white/15 hover:text-amber-300"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Android & iOS App Download Badges */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={siteConfig.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Tycood on Google Play (Android)"
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:border-amber-300 hover:bg-white/20 hover:text-amber-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4.5 w-4.5 text-emerald-300"
                  >
                    <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67c-.19-.29-.55-.38-.84-.22-.3.16-.42.54-.26.85l1.84 3.18C4.88 10.67 3.85 12.23 3.55 14h16.9c-.3-1.77-1.33-3.33-2.85-4.52zM9 12.25a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zm6 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zM5 15.25V19c0 .55.45 1 1 1h1v2.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V20h4v2.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V20h1c.55 0 1-.45 1-1v-3.75H5z" />
                  </svg>
                  <span>Android</span>
                </a>

                <a
                  href={siteConfig.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Tycood on App Store (iOS)"
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:border-amber-300 hover:bg-white/20 hover:text-amber-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4.5 w-4.5 text-teal-100"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.82 1.14-1.97 1.01-3.12-.98.04-2.17.65-2.87 1.47-.63.72-1.18 1.89-1.03 3.01 1.09.08 2.21-.55 2.89-1.36z" />
                  </svg>
                  <span>iOS</span>
                </a>
              </div>
            </div>

            {/* 3 Navigation Columns with Icons & Amber Accent Bars */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-4">
              {footerNav.map((group, idx) => {
                const GroupIcon = FOOTER_GROUP_ICONS[idx] ?? Truck;
                return (
                  <div key={group.heading}>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-teal-200">
                        <GroupIcon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <h2 className="text-base font-extrabold tracking-tight text-white">
                        {group.heading}
                      </h2>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-0.5 w-10 rounded-full bg-[#F5A623]"
                    />

                    <ul className="mt-4 space-y-2.5 text-sm text-teal-50/90">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="group inline-flex min-h-8 items-center gap-1.5 font-medium transition-colors hover:text-amber-300"
                          >
                            <ChevronRight
                              className="h-3.5 w-3.5 text-teal-200/80 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300"
                              aria-hidden="true"
                            />
                            <span>{item.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4-Pillar Frosted Glass Bar */}
          <ul className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-white/20 bg-white/5 px-5 py-4 backdrop-blur-sm sm:grid-cols-4 lg:max-w-4xl">
            {FOOTER_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li key={pillar.label} className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs leading-snug font-semibold whitespace-pre-line text-teal-50 sm:text-sm">
                    {pillar.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </Container>
      </div>

      {/* Bottom Light Mint-White Legal Bar */}
      <div className="border-t border-teal-100 bg-[#F4FBFA] py-4 text-xs text-slate-700">
        <Container className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-medium">
            &copy; 2026 {siteConfig.name}. Built for {siteConfig.city},{" "}
            {siteConfig.state}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 font-semibold text-slate-700">
            <Link href="/privacy-policy" className="hover:text-[#0E605F]">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <Link href="/terms" className="hover:text-[#0E605F]">
              Terms of Service
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <Link href="/sitemap.xml" className="hover:text-[#0E605F]">
              Sitemap
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
