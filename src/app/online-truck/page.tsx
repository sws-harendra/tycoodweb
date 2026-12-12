import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileText,
  MapPin,
  Route,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/features/showcase/components/faq-section";
import { SectionQuickNav } from "@/features/online-truck/components/section-quick-nav";
import { TruckFleetShowcase } from "@/features/online-truck/components/truck-fleet-showcase";
import { BookingTimeline } from "@/features/online-truck/components/booking-timeline";
import {
  CargoLoadVector,
  CommercialTransportVector,
  HeavyGoodsVector,
  IndiaRoutesVector,
  LocalPatnaVector,
  OutstationTransportVector,
  PatnaPlatformVector,
} from "@/features/online-truck/components/pillar-vector-illustrations";
import {
  AllIndiaTransportVector,
  InterstateTransportVector,
  RoadTransportVector,
} from "@/features/online-truck/components/route-vector-illustrations";
import {
  AgriculturalBulkVector,
  CommercialPackagedVector,
  ConstructionMaterialsVector,
  IndustrialGoodsVector,
  MachineryEquipmentVector,
  OversizedCargoVector,
  SteelMetalVector,
} from "@/features/online-truck/components/goods-vector-illustrations";
import {
  CommercialMovementVector,
  ConvenientEnquiryVector,
  HeavyCargoReasonVector,
  LocalOutstationVector,
  MultipleOptionsVector,
  WhyBookDispatchVector,
  WhyChooseSpotlightVector,
} from "@/features/online-truck/components/why-choose-vectors";
import { PanIndiaCityDirectory } from "@/features/online-truck/components/pan-india-city-directory";
import { BOOKING_STEPS, FTL_PARAGRAPHS, FTL_REQUIRED_DETAILS, GOODS_CATEGORIES, HERO_HIGHLIGHTS, HERO_LEAD_PARAGRAPHS, ONLINE_TRUCK_FAQS, OVERVIEW_PARAGRAPHS, PATNA_ENQUIRY_DETAILS, REQUIREMENT_SERVICES, ROUTE_SECTIONS, WHY_BOOK_QUICK_POINTS, WHY_CHOOSE_REASONS } from "@/features/online-truck/data/online-truck.data";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildHowToSchema, buildServiceSchema } from "@/lib/seo/schema";

export const metadata: Metadata = constructMetadata({
  title: "Online Truck Booking & Transport in Patna, Bihar",
  description:
    "Book trucks online in Patna, Bihar with Tycood. Enquire for 16, 18 & 22 wheeler, trailer, FTL, local, interstate & all-India goods transport.",
  path: "/online-truck",
  image: "/images/trucks/hero-truck.jpg",
  keywords: [
    "online truck booking Patna",
    "online truck booking in Patna Bihar",
    "truck transportation services Patna",
    "16 wheeler truck booking",
    "16 chakka truck Patna",
    "18 wheeler truck booking",
    "22 wheeler truck booking",
    "trailer truck transport Patna",
    "full truck load FTL transport",
    "goods transportation services Patna",
    "interstate truck transportation Bihar",
    "all India truck transportation services",
    "transport company in Patna",
  ],
});

const HERO_ICONS = {
  local: MapPin,
  outstation: Route,
  commercial: Truck,
  india: Compass,
};

const REQUIREMENT_VECTORS = {
  local: LocalPatnaVector,
  outstation: OutstationTransportVector,
  commercial: CommercialTransportVector,
  heavy: HeavyGoodsVector,
};

const ROUTE_VECTORS = {
  interstate: InterstateTransportVector,
  "all-india": AllIndiaTransportVector,
  road: RoadTransportVector,
};

const GOODS_VECTORS = {
  industrial: IndustrialGoodsVector,
  construction: ConstructionMaterialsVector,
  steel: SteelMetalVector,
  machinery: MachineryEquipmentVector,
  commercial: CommercialPackagedVector,
  agriculture: AgriculturalBulkVector,
  oversized: OversizedCargoVector,
};

const WHY_CHOOSE_VECTORS = [
  MultipleOptionsVector,
  LocalOutstationVector,
  CommercialMovementVector,
  HeavyCargoReasonVector,
  ConvenientEnquiryVector,
] as const;

export default function OnlineTruckPage() {
  const serviceSchema = buildServiceSchema({
    name: "Online Truck Booking & Transportation Services in Patna, Bihar",
    description:
      "Enquire about local, outstation, interstate, and pan-India truck transportation from Patna, Bihar including 16-wheeler, 18-wheeler, 22-wheeler, trailer, and Full Truck Load (FTL) options.",
    path: "/online-truck",
    serviceType: "Truck Booking & Transportation",
    areasServed: ["Patna, Bihar", "Bihar", "India"],
    offerings: [
      "Local Transport Services in Patna",
      "Outstation Transport Services",
      "Commercial Transport Services",
      "Heavy Goods Transport",
      "16 Wheeler Truck Booking (16 Chakka Truck)",
      "18 Wheeler Truck Booking (18 Chakka Truck)",
      "22 Wheeler Truck Booking (22 Chakka Truck)",
      "Trailer Truck Transport",
      "Full Truck Load (FTL) Transportation Services",
      "Interstate Truck Transportation",
      "All India Truck Transportation Services",
    ],
  });

  const howToSchema = buildHowToSchema({
    name: "How to Book a Truck Online with Tycood",
    description:
      "Five-step process to share your pickup and delivery locations, cargo details, preferred truck type, and confirm your booking enquiry in Patna, Bihar.",
    path: "/online-truck",
    steps: BOOKING_STEPS.map((item) => ({
      name: item.title,
      text: item.description,
    })),
  });

  return (
    <>
      <JsonLd data={[serviceSchema, howToSchema]} />

      {/* 1. Cinematic Full-Width Dark-Teal Hero Section */}
      <section
        aria-labelledby="online-truck-hero-heading"
        className="relative overflow-hidden bg-[#073E3D] pt-24 text-white sm:pt-28"
      >
        {/* Background Highway Photography with Subtle Ken Burns Depth */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/trucks/hero-truck.jpg"
            alt="Tycood commercial cargo truck transporting goods across highway routes from Patna, Bihar"
            fill
            priority
            sizes="100vw"
            className="animate-tycood-kenburns object-cover object-center sm:object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-r from-[#073E3D] via-[#0E605F]/92 to-[#073E3D]/35 lg:via-[#073E3D]/85 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-[#052928]/80 to-transparent"
          />

          {/* Decorative Animated Logistics Route Arcs */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          >
            <path
              d="M -40 390 Q 320 260 660 320 T 1260 180"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
            />
            <path
              d="M -40 390 Q 320 260 660 320 T 1260 180"
              fill="none"
              stroke="#F5A623"
              strokeWidth="2"
              strokeDasharray="10 14"
              className="animate-tycood-route"
            />
            <path
              d="M -40 430 Q 420 350 780 390 T 1260 270"
              fill="none"
              stroke="rgba(22,130,125,0.45)"
              strokeWidth="1.5"
              strokeDasharray="8 12"
              className="animate-tycood-route"
            />
          </svg>
        </div>

        <Container className="relative z-10 pb-12 sm:pb-16">
          <SeoBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Online Truck", href: "/online-truck" },
            ]}
            className="mb-6 text-teal-100/90 [&_a]:text-teal-100 [&_a:hover]:text-white [&_span]:text-white"
          />

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-bold tracking-wide text-teal-50 backdrop-blur-md">
                <span
                  className="h-2.5 w-2.5 rounded-full bg-[#F5A623]"
                  aria-hidden="true"
                />
                <span>Truck Booking &amp; Transportation</span>
              </span>

              <h1
                id="online-truck-hero-heading"
                className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]"
              >
                Online Truck Booking &amp; Transportation Services in Patna, Bihar
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-teal-50/95 sm:text-xl">
                Find suitable trucks for local, outstation and long-distance goods
                transportation across Bihar and India.
              </p>

              <p className="mt-3.5 max-w-2xl text-base leading-7 text-teal-100/85">
                {HERO_LEAD_PARAGRAPHS[0]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#lead-callback"
                  className="group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#F5A623] px-8 text-base font-extrabold text-[#073E3D] shadow-xl shadow-black/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f7b643] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <span>Book a Truck</span>
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border border-white/40 bg-white/10 px-7 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FileText className="h-5 w-5 text-amber-300" aria-hidden="true" />
                  <span>Get a Transport Quote</span>
                </Link>
              </div>
            </div>

            {/* Floating Logistics Capability Cards (No fake stats/claims) */}
            <div className="hidden flex-col items-end gap-4 lg:col-span-5 lg:flex">
              <div className="animate-tycood-float w-80 rounded-2xl border border-white/20 bg-[#073E3D]/75 p-5 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between text-xs font-bold tracking-wider text-amber-300 uppercase">
                  <span>Available Vehicle Range</span>
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-2 text-base font-bold text-white">
                  16W &bull; 18W &bull; 22W &bull; Trailer &bull; FTL
                </p>
                <p className="mt-1 text-sm text-teal-100/85">
                  Matched to cargo weight, dimensions &amp; route
                </p>
              </div>

              <div className="animate-tycood-float-delayed mr-8 w-80 rounded-2xl border border-white/20 bg-white/95 p-5 text-[#172B2A] shadow-2xl">
                <div className="flex items-center justify-between text-xs font-bold tracking-wider text-[#0E605F] uppercase">
                  <span>Patna &amp; Pan-India Network</span>
                  <MapPin className="h-5 w-5 text-[#16827D]" aria-hidden="true" />
                </div>
                <p className="mt-2 text-base font-extrabold text-[#172B2A]">
                  Local &bull; Interstate &bull; All India
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Direct booking enquiries from Patna, Bihar
                </p>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Frosted 4-Pillar Strip */}
        <div className="relative z-10 border-t border-white/15 bg-[#052D2C]/90 backdrop-blur-md">
          <Container>
            <ul className="grid grid-cols-2 divide-x divide-y divide-white/15 sm:grid-cols-4 sm:divide-y-0">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = HERO_ICONS[item.key];
                return (
                  <li
                    key={item.key}
                    className="flex items-center justify-center gap-3.5 px-4 py-4 text-sm font-semibold text-teal-50 transition-colors hover:bg-white/5 sm:py-5 sm:text-base"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-amber-300">
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <span className="leading-tight whitespace-pre-line">{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </Container>
        </div>
      </section>

      {/* Quick-Jump Section Bar */}
      <SectionQuickNav />

      {/* Structured 3-Pillar Intro Cards (Preserving full H1 supporting paragraphs) */}
      <section
        aria-labelledby="truck-enquiry-intro-heading"
        className="border-b border-teal-100 bg-[#F7FAF9] py-12 sm:py-14"
      >
        <Container>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-[#0E605F] uppercase">
                At a Glance
              </span>
              <h2
                id="truck-enquiry-intro-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-[#172B2A] sm:text-3xl"
              >
                How Tycood Supports Your Truck Booking Enquiry
              </h2>
            </div>
            <p className="text-sm font-medium text-slate-600 sm:text-base">
              Share your pickup, destination, cargo details &amp; preferred truck type.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Patna-Based Enquiry Platform",
                text: HERO_LEAD_PARAGRAPHS[1],
                Illustration: PatnaPlatformVector,
              },
              {
                step: "02",
                title: "Every Cargo & Load Type",
                text: HERO_LEAD_PARAGRAPHS[2],
                Illustration: CargoLoadVector,
              },
              {
                step: "03",
                title: "Patna, Bihar & All-India Routes",
                text: HERO_LEAD_PARAGRAPHS[3],
                Illustration: IndiaRoutesVector,
              },
            ].map((pillar, idx) => {
              const Illustration = pillar.Illustration;
              return (
                <ScrollReveal key={pillar.step} variant="fade-up" delayMs={idx * 70}>
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#16827D]/50 hover:shadow-xl hover:shadow-[#0E605F]/8">
                    <div className="relative h-48 w-full border-b border-teal-100/80 bg-[#F2F9F8] p-3 sm:h-52">
                      <span className="absolute top-3.5 right-3.5 z-10 rounded-full border border-teal-200 bg-white px-3 py-1 font-mono text-xs font-bold text-[#0E605F] shadow-2xs">
                        {pillar.step}
                      </span>
                      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                        <Illustration />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="text-lg font-extrabold text-[#172B2A] sm:text-xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-7 text-slate-600">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 2. Online Truck Booking Introduction + Why Book with TYCOOD? Card */}
      <section
        id="overview"
        aria-labelledby="overview-heading"
        className="scroll-mt-24 bg-white py-16 sm:py-20"
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal variant="fade-right" className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F6F4] px-4 py-1 text-xs font-bold text-[#0E605F] sm:text-sm">
                Intelligent Road Logistics
              </span>
              <h2
                id="overview-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B2A] sm:text-4xl"
              >
                Online Truck Booking for Goods Transportation
              </h2>

              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600 sm:text-[17px]">
                <p>{OVERVIEW_PARAGRAPHS[0]}</p>
                <p>{OVERVIEW_PARAGRAPHS[1]}</p>
                <p>{OVERVIEW_PARAGRAPHS[2]}</p>
              </div>

              <div className="mt-6 rounded-r-2xl border-l-4 border-[#0E605F] bg-[#F7FAF9] p-5 text-base leading-7 font-medium text-[#172B2A]">
                {OVERVIEW_PARAGRAPHS[3]}
              </div>

              <p className="mt-5 text-base leading-7 font-semibold text-slate-700 sm:text-[17px]">
                {OVERVIEW_PARAGRAPHS[4]}
              </p>
            </ScrollReveal>

            <ScrollReveal
              variant="fade-left"
              delayMs={100}
              className="lg:sticky lg:top-24 lg:col-span-6"
            >
              <div className="group overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-xl shadow-[#0E605F]/8 transition-shadow duration-300 hover:shadow-2xl">
                {/* Top Visual Header */}
                <div className="relative h-56 w-full overflow-hidden border-b border-teal-100 bg-[#F2F9F8] p-4 sm:h-64">
                  <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/95 px-3.5 py-1 text-xs font-bold text-[#0E605F] shadow-2xs backdrop-blur-xs">
                    <span
                      className="h-2 w-2 rounded-full bg-[#F5A623]"
                      aria-hidden="true"
                    />
                    Goods Dispatch &amp; Loading
                  </span>
                  <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-103">
                    <WhyBookDispatchVector />
                  </div>
                </div>

                {/* Bottom Card Content */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F6F4] text-[#0E605F]">
                      <Truck className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight text-[#172B2A] sm:text-2xl">
                        Why Book with TYCOOD?
                      </h3>
                      <p className="text-sm text-slate-600">
                        Structured enquiry for local &amp; long-haul freight
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3 rounded-2xl border border-teal-100/80 bg-[#F7FAF9] p-5">
                    {WHY_BOOK_QUICK_POINTS.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-base font-medium text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-1 h-5 w-5 shrink-0 text-[#16827D]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href="/#lead-callback"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0E605F] px-6 text-base font-bold text-white shadow-sm transition-all hover:bg-[#16827D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E605F]"
                    >
                      <span>Start Truck Enquiry</span>
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-teal-200 bg-white px-5 text-sm font-bold text-[#0E605F] transition-colors hover:bg-[#E8F6F4]"
                    >
                      <span>Get Quote</span>
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* 3. Truck Transportation Services (Local, Outstation, Commercial, Heavy Goods) */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="scroll-mt-24 border-y border-teal-100/80 bg-[#F7FAF9] py-16 sm:py-20"
      >
        <Container>
          <ScrollReveal variant="fade-up" className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-1 text-xs font-bold text-[#0E605F] sm:text-sm">
              Tailored Freight Solutions
            </span>
            <h2
              id="services-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B2A] sm:text-4xl"
            >
              Truck Transportation Services for Different Requirements
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Every transportation requirement is different. A local delivery for a shop
              may need a different vehicle from a large commercial consignment travelling
              to another state. The type of goods, quantity, distance and delivery
              location all influence the choice of transportation. Tycood allows
              customers to enquire about different transportation options depending on
              their requirements.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {REQUIREMENT_SERVICES.map((service, idx) => {
              const VectorImage = REQUIREMENT_VECTORS[service.key];
              return (
                <ScrollReveal key={service.key} variant="fade-up" delayMs={idx * 75}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#16827D]/60 hover:shadow-xl hover:shadow-[#0E605F]/8">
                    <div className="relative h-48 w-full border-b border-teal-100/80 bg-[#F2F9F8] p-4 sm:h-54">
                      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-104">
                        <VectorImage />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="text-xl font-extrabold text-[#172B2A] sm:text-2xl">
                        {service.title}
                      </h3>
                      <div className="mt-3.5 space-y-3 text-base leading-7 text-slate-600">
                        {service.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Types of Trucks Available for Booking (16W, 18W, 22W, Trailer, FTL) */}
      <section
        id="truck-types"
        aria-labelledby="truck-types-heading"
        className="scroll-mt-24 bg-white py-16 sm:py-20"
      >
        <Container>
          <ScrollReveal variant="fade-up" className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F6F4] px-4 py-1 text-xs font-bold text-[#0E605F] sm:text-sm">
              Commercial Fleet Lineup
            </span>
            <h2
              id="truck-types-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B2A] sm:text-4xl"
            >
              Types of Trucks Available for Booking
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Choosing the right truck is an important part of goods transportation.
              Different trucks are suitable for different load requirements, and the most
              appropriate option depends on the weight, dimensions and nature of the
              cargo.
            </p>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Tycood allows customers to discuss their preferred vehicle type while making
              a truck booking enquiry. Customers looking for{" "}
              <strong className="font-semibold text-[#172B2A]">
                Heavy Truck Booking
              </strong>{" "}
              can enquire about suitable vehicles for transporting large quantities of
              goods, heavy cargo and commercial materials by sharing total load weight,
              cargo dimensions, distance and delivery requirements.
            </p>
          </ScrollReveal>

          <div className="mt-10">
            <TruckFleetShowcase />
          </div>
        </Container>
      </section>

      {/* 5. Full Truck Load (FTL) Transportation Services */}
      <section
        id="ftl-services"
        aria-labelledby="ftl-heading"
        className="scroll-mt-24 border-y border-teal-100/80 bg-[#F7FAF9] py-16 sm:py-20"
      >
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <ScrollReveal variant="fade-right" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-1 text-xs font-bold text-[#0E605F] sm:text-sm">
                <Truck className="h-4.5 w-4.5" aria-hidden="true" />
                Dedicated Single-Consignee Vehicle
              </span>
              <h2
                id="ftl-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B2A] sm:text-4xl"
              >
                Full Truck Load (FTL) Transportation Services
              </h2>
              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600 sm:text-[17px]">
                {FTL_PARAGRAPHS.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="fade-left"
              delayMs={90}
              className="rounded-3xl border border-teal-200/80 bg-white p-6 shadow-xl shadow-[#0E605F]/6 sm:p-8 lg:col-span-5"
            >
              <p className="text-xs font-bold tracking-wider text-[#0E605F] uppercase sm:text-sm">
                FTL Enquiry Checklist
              </p>
              <p className="mt-1.5 text-xl font-extrabold text-[#172B2A]">
                When enquiring about FTL, provide the following details:
              </p>
              <ul className="mt-5 space-y-3.5">
                {FTL_REQUIRED_DETAILS.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-base font-medium text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-[#16827D]"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl border border-teal-100 bg-[#F7FAF9] p-4 text-sm leading-6 font-medium text-slate-700">
                Discuss the vehicle details, freight charges and booking terms before
                confirming the arrangement.
              </p>
              <Link
                href="/#lead-callback"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F5A623] px-6 text-base font-extrabold text-[#073E3D] shadow-md transition-all hover:bg-[#f7b643] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E605F]"
              >
                <span>Enquire for Full Truck Load (FTL)</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* 6. Local, Interstate & All India Transportation + Patna Regional Hub */}
      <section
        id="routes"
        aria-labelledby="routes-heading"
        className="scroll-mt-24 bg-white py-16 sm:py-20"
      >
        <Container>
          <ScrollReveal variant="fade-up" className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F6F4] px-4 py-1 text-xs font-bold text-[#0E605F] sm:text-sm">
              Pan-India Connectivity
            </span>
            <h2
              id="routes-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B2A] sm:text-4xl"
            >
              Local, Interstate &amp; Nationwide Truck Transportation
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Goods transportation is an important requirement for businesses operating
              across different locations. A company may need to move products within the
              same city, send materials to another district or arrange deliveries between
              different states. Tycood&apos;s transportation service is designed for
              customers looking for local and long-distance truck booking options.
              Customers can share their route details and enquire about vehicle
              availability for the required journey.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ROUTE_SECTIONS.map((route, idx) => {
              const RouteVector = ROUTE_VECTORS[route.key];
              return (
                <ScrollReveal key={route.key} variant="fade-up" delayMs={idx * 75}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-teal-100 bg-[#F7FAF9] transition-all duration-300 hover:-translate-y-1 hover:border-[#16827D]/50 hover:bg-white hover:shadow-xl hover:shadow-[#0E605F]/8">
                    <div className="relative h-48 w-full border-b border-teal-100/80 bg-[#F2F9F8] p-3 sm:h-52">
                      <span className="absolute top-3.5 right-3.5 z-10 rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-bold text-[#0E605F] shadow-2xs">
                        {route.badge}
                      </span>
                      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-103">
                        <RouteVector />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="text-xl font-extrabold text-[#172B2A] sm:text-2xl">
                        {route.title}
                      </h3>
                      <div className="mt-3.5 space-y-3 text-base leading-7 text-slate-600">
                        {route.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Patna & Bihar Regional Spotlight */}
      <section
        aria-labelledby="patna-regional-heading"
        className="relative overflow-hidden bg-linear-to-br from-[#073E3D] via-[#0E605F] to-[#16827D] py-16 text-white sm:py-20"
      >
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40"
        />
        <Container className="relative">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <ScrollReveal variant="fade-right" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-bold tracking-wider text-teal-100 uppercase sm:text-sm">
                <MapPin className="h-4.5 w-4.5 text-amber-300" aria-hidden="true" />
                Patna &amp; Bihar Regional Desk
              </span>
              <h2
                id="patna-regional-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Truck Booking and Transport Services in Patna, Bihar
              </h2>
              <div className="mt-5 space-y-4 text-base leading-7 text-teal-50/90 sm:text-[17px]">
                <p>
                  Patna is an important business and commercial location in Bihar, with
                  transportation requirements coming from retailers, wholesalers,
                  manufacturers, suppliers and individuals. Tycood is based in Patna and
                  provides a local point of contact for customers looking for Transport
                  Services in Patna. Whether you need to move goods within the city or
                  arrange transportation to another location, you can share your
                  requirement and enquire about a suitable truck.
                </p>
                <p>
                  Businesses may need vehicles to move products from warehouses to shops,
                  deliver wholesale goods to distributors or transport commercial stock
                  between different locations. Apart from Patna, customers may also
                  require Transportation Services in Bihar for goods movement between
                  different districts and business locations.
                </p>
                <p>
                  Providing the exact destination helps make the route requirement
                  clearer. Customers should also mention any special access conditions at
                  the pickup or delivery location. People often search for a{" "}
                  <strong className="font-semibold text-white">
                    Transport service near me
                  </strong>{" "}
                  when they need a nearby truck booking or goods transportation option. In
                  such cases, sharing the exact pickup area and destination is helpful for
                  checking whether a suitable vehicle can be arranged.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="fade-left"
              delayMs={90}
              className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md sm:p-8 lg:col-span-5"
            >
              <p className="text-xs font-bold tracking-wider text-amber-300 uppercase sm:text-sm">
                Transport Company in Patna
              </p>
              <p className="mt-1.5 text-xl font-extrabold text-white">
                Share these details to discuss your requirement:
              </p>
              <ul className="mt-5 space-y-3.5">
                {PATNA_ENQUIRY_DETAILS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-base font-medium text-teal-50"
                  >
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-amber-300"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#lead-callback"
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F5A623] px-6 text-base font-extrabold text-[#073E3D] shadow-lg transition-all hover:bg-[#f7b643] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <span>Enquire From Patna Desk</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* 7. Goods We Transport (7 Categories) */}
      <section
        id="goods-transport"
        aria-labelledby="goods-transport-heading"
        className="scroll-mt-24 border-b border-teal-100 bg-[#F7FAF9] py-16 sm:py-20"
      >
        <Container>
          <ScrollReveal variant="fade-up" className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-1 text-xs font-bold text-[#0E605F] sm:text-sm">
              Cargo Categories
            </span>
            <h2
              id="goods-transport-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B2A] sm:text-4xl"
            >
              Goods We Transport
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Different businesses and individuals have different transportation
              requirements. Some need to move regular commercial products, while others
              may require vehicles for industrial materials, construction supplies,
              machinery or large quantities of bulk goods. Tycood&apos;s truck booking
              enquiries can cover different categories of goods, subject to suitable
              vehicle availability and transportation requirements. The type, weight,
              dimensions and handling needs of the cargo should be shared before a truck
              is selected.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GOODS_CATEGORIES.map((category, idx) => {
              const GoodsVector = GOODS_VECTORS[category.key];
              const isLastWide = idx === GOODS_CATEGORIES.length - 1;
              return (
                <ScrollReveal
                  key={category.key}
                  variant="fade-up"
                  delayMs={idx * 50}
                  className={isLastWide ? "sm:col-span-2 lg:col-span-3" : undefined}
                >
                  <article
                    className={
                      isLastWide
                        ? "group grid h-full overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#16827D]/50 hover:shadow-xl lg:grid-cols-12"
                        : "group flex h-full flex-col overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#16827D]/50 hover:shadow-xl"
                    }
                  >
                    <div
                      className={
                        isLastWide
                          ? "relative h-52 w-full border-b border-teal-100/80 bg-[#F2F9F8] p-4 lg:col-span-5 lg:h-full lg:min-h-[240px] lg:border-r lg:border-b-0"
                          : "relative h-48 w-full border-b border-teal-100/80 bg-[#F2F9F8] p-3 sm:h-52"
                      }
                    >
                      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-103">
                        <GoodsVector />
                      </div>
                    </div>

                    <div
                      className={
                        isLastWide
                          ? "flex flex-col justify-center p-6 sm:p-8 lg:col-span-7"
                          : "flex flex-1 flex-col p-6 sm:p-7"
                      }
                    >
                      <h3 className="text-lg font-extrabold text-[#172B2A] sm:text-xl">
                        {category.title}
                      </h3>
                      <div className="mt-3.5 space-y-2.5 text-base leading-7 text-slate-600">
                        {category.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-3xl border border-teal-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
            <p className="text-base leading-7 text-slate-700">
              For customers whose main requirement is the movement of industrial or
              construction materials, Tycood also offers dedicated{" "}
              <Link
                href="/services/logistics"
                className="font-bold text-[#0E605F] underline decoration-[#0E605F]/40 underline-offset-4 hover:text-[#16827D]"
              >
                Industrial &amp; Construction Material Logistics
              </Link>{" "}
              where these transportation needs can be covered in greater detail.
            </p>
            <Link
              href="/#lead-callback"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#E8F6F4] px-6 text-sm font-bold text-[#0E605F] transition-colors hover:bg-[#0E605F] hover:text-white"
            >
              <span>Discuss Material Load</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 8. Why Choose TYCOOD + How to Book a Truck – 5 Steps */}
      <section
        aria-labelledby="why-choose-heading"
        className="bg-white py-16 sm:py-20"
      >
        <Container>
          {/* Balanced Top Editorial Intro + Animated Vector Spotlight */}
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal variant="fade-right" className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F6F4] px-4 py-1 text-xs font-bold text-[#0E605F] sm:text-sm">
                <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                Clear &amp; Convenient Enquiry
              </span>
              <h2
                id="why-choose-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B2A] sm:text-4xl"
              >
                Why Choose Tycood for Truck Booking?
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-[17px]">
                Selecting a suitable transportation option becomes easier when the booking
                process begins with clear information. Customers need to understand which
                vehicle may suit their goods, what route is involved and which details
                should be confirmed before transportation.
              </p>
              <p className="mt-3.5 text-base leading-7 text-slate-600 sm:text-[17px]">
                Tycood gives individuals and businesses a way to share their truck booking
                requirements and discuss possible transport arrangements from its Patna
                base. The aim is to make the initial booking process clear and convenient.
                Customers can explain their requirements, discuss the available options
                and confirm the necessary details before proceeding.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fade-left" delayMs={80} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-teal-100 bg-[#F2F9F8] p-4 shadow-sm sm:p-6">
                <div className="h-56 w-full sm:h-68">
                  <WhyChooseSpotlightVector />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Symmetrical 3x2 Grid: 5 Reasons + 1 Fast Dispatch CTA Card */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_REASONS.map((reason, idx) => {
              const ReasonVector = WHY_CHOOSE_VECTORS[idx];
              return (
                <ScrollReveal key={reason.label} variant="fade-up" delayMs={idx * 55}>
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-teal-100 bg-[#F7FAF9] transition-all duration-300 hover:-translate-y-1 hover:border-[#16827D]/50 hover:bg-white hover:shadow-lg">
                    <div className="h-44 w-full border-b border-teal-100/80 bg-[#F2F9F8] p-3">
                      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-103">
                        <ReasonVector />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-5.5 w-5.5 shrink-0 text-[#0E605F]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-lg font-extrabold text-[#172B2A]">
                            {reason.label}
                          </p>
                          <p className="mt-2 text-base leading-6 text-slate-600">
                            {reason.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}

            {/* 6th Balanced Grid Card: Direct Enquiry Spotlight */}
            <ScrollReveal variant="fade-up" delayMs={280}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-[#073E3D] via-[#0E605F] to-[#16827D] p-7 text-white shadow-xl">
                <div
                  aria-hidden="true"
                  className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold text-amber-300">
                    <Truck className="h-4.5 w-4.5" aria-hidden="true" />
                    Fast Dispatch Support
                  </span>
                  <p className="mt-5 text-2xl font-extrabold tracking-tight text-white">
                    Share Your Load &amp; Route Today
                  </p>
                  <p className="mt-3 text-base leading-7 text-teal-50/90">
                    Discuss vehicle availability, freight charges and pickup schedule
                    directly with our Patna team.
                  </p>
                </div>

                <div className="relative mt-6 space-y-3">
                  <Link
                    href="/#lead-callback"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F5A623] px-5 text-base font-extrabold text-[#073E3D] shadow-md transition-all hover:bg-[#f7b643]"
                  >
                    <span>Book a Truck</span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <span>Get a Transport Quote</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div id="how-to-book" className="mt-16 scroll-mt-24">
            <BookingTimeline />
          </div>
        </Container>
      </section>

      {/* 9. Frequently Asked Questions */}
      <Container>
        <FaqSection
          heading="Frequently Asked Questions About Online Truck Booking"
          items={ONLINE_TRUCK_FAQS}
        />
      </Container>

      {/* 10. Pan India City Directory Section (Replacing Related Links + Final CTA Banner) */}
      <PanIndiaCityDirectory />
    </>
  );
}
