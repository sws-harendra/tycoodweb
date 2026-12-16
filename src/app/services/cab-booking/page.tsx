import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Compass,
  MapPin,
  Route,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/features/showcase/components/faq-section";
import { CabBookingTimeline } from "@/features/cab-booking/components/cab-booking-timeline";
import {
  CabAirportVector,
  CabCityVector,
  CabOutstationVector,
  CabRentalVector,
} from "@/features/cab-booking/components/cab-vectors";
import {
  ChecklistBadgeVector,
  LocalCityRouteVector,
  LocalFamilyVector,
  LocalOfficeVector,
  OneWayArrowVector,
  OutstationIndiaVector,
  OutstationIntercityVector,
  RoundTripLoopVector,
} from "@/features/cab-booking/components/cab-section-vectors";
import {
  BIHAR_CAB_ROUTES_SECTION,
  CAB_FAQS,
  CAB_HERO,
  CAB_SERVICE_OVERVIEW,
  DIFFERENTIATORS_SECTION,
  FINAL_CTA_SECTION,
  HOW_TO_BOOK_SECTION,
  LOCAL_CAB_SECTION,
  ONE_WAY_CAB_SECTION,
  OTHER_CAB_SERVICES_SECTION,
  OUTSTATION_CAB_SECTION,
  PRE_BOOKING_CHECKS_SECTION,
  ROUND_TRIP_CAB_SECTION,
} from "@/features/cab-booking/data/cab-booking.data";
import { constructMetadata } from "@/lib/seo/metadata";
import {
  buildFaqSchema,
  buildHowToSchema,
  buildServiceSchema,
} from "@/lib/seo/schema";

export const metadata: Metadata = constructMetadata({
  title: "Cab Service in Patna for Local & Outstation Travel | TYCOOD",
  description:
    "Looking for a cab in Patna for local travel, outstation trips, one-way or round-trip journeys? Enquire with TYCOOD for reliable cab booking in Patna, Bihar & across India.",
  path: "/services/cab-booking",
  image: "/images/cab/hero-cab.jpg",
  keywords: [
    "cab service in Patna",
    "cab booking in Patna",
    "local cab booking in Patna",
    "outstation cab booking from Patna",
    "one-way taxi service in Patna",
    "round-trip cab service Patna",
    "taxi service in Patna",
  ],
});

const HERO_HIGHLIGHT_CARDS = [
  {
    icon: MapPin,
    title: "Local Cab Booking",
    description: "City rides across Patna for office, family & daily travel.",
  },
  {
    icon: Route,
    title: "Outstation Cab Booking",
    description: "Intercity & interstate travel from Patna across India.",
  },
  {
    icon: Car,
    title: "One-Way Cab Booking",
    description: "Point-to-point drops without paying for a return leg.",
  },
  {
    icon: Compass,
    title: "Round-Trip Cab Booking",
    description: "Planned onward and return journeys with flexible waiting.",
  },
];

const LOCAL_VECTORS = [LocalCityRouteVector, LocalFamilyVector, LocalOfficeVector] as const;
const OUTSTATION_VECTORS = [CabOutstationVector, OutstationIntercityVector, OutstationIndiaVector] as const;
const ONE_WAY_VECTORS = [OneWayArrowVector, CabAirportVector, ChecklistBadgeVector] as const;
const ROUND_TRIP_VECTORS = [RoundTripLoopVector, CabRentalVector, ChecklistBadgeVector] as const;

export default function CabBookingPage() {
  const serviceSchema = buildServiceSchema({
    name: "Cab Service in Patna for Local & Outstation Travel",
    description:
      "TYCOOD provides cab booking options in Patna for local travel, outstation trips, one-way journeys, and round-trip travel across Bihar and India.",
    path: "/services/cab-booking",
    serviceType: "Cab Booking Service",
    areasServed: ["Patna, Bihar", "Bihar", "India"],
    offerings: [
      "Local Cab Booking",
      "Outstation Cab Booking",
      "One-Way Cab Booking",
      "Round-Trip Cab Booking",
    ],
  });

  const howToSchema = buildHowToSchema({
    name: "How do you book a cab with TYCOOD?",
    description:
      "Five-step process to enquire and book a local, outstation, one-way, or round-trip cab in Patna with TYCOOD.",
    path: "/services/cab-booking",
    steps: HOW_TO_BOOK_SECTION.steps.map((item) => ({
      name: item.title,
      text: item.description,
    })),
  });

  const faqSchema = buildFaqSchema(
    CAB_FAQS.map((faq) => ({
      question: faq.question,
      answer: faq.answer,
    })),
  );

  return (
    <>
      <JsonLd data={[serviceSchema, howToSchema, faqSchema]} />

      {/* 1. Cinematic Full-Width Dark-Teal Hero Section */}
      <section
        aria-labelledby="cab-booking-hero-heading"
        className="relative overflow-hidden bg-[#073E3D] pt-24 text-white sm:pt-28"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/cab/hero-cab.jpg"
            alt="TYCOOD cab service in Patna for local and outstation travel"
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
          </svg>
        </div>

        <Container className="relative z-10 pb-12 sm:pb-16">
          <SeoBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Cab Booking", href: "/services/cab-booking" },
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
                <span>{CAB_HERO.eyebrow}</span>
              </span>

              <h1
                id="cab-booking-hero-heading"
                className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
              >
                {CAB_HERO.title}
              </h1>

              <div className="mt-5 max-w-2xl space-y-3 text-base leading-7 text-teal-50/90 sm:text-lg">
                {CAB_HERO.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={CAB_HERO.primaryCta.href}
                  className="group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#F5A623] px-8 text-base font-extrabold text-[#073E3D] shadow-xl shadow-black/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f7b643]"
                >
                  <span>{CAB_HERO.primaryCta.label}</span>
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href={CAB_HERO.secondaryCta.href}
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-base font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  <span>{CAB_HERO.secondaryCta.label}</span>
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              {HERO_HIGHLIGHT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
                  >
                    <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5A623]/20 text-[#F5A623]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h2 className="text-sm font-bold text-white">
                      {card.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-teal-100/85">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Cab Booking Service in Patna */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <ScrollReveal className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F4F3] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0E605F]">
                Cab Booking Options
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {CAB_SERVICE_OVERVIEW.title}
              </h2>
              <div className="space-y-4 text-base leading-7 text-slate-600">
                {CAB_SERVICE_OVERVIEW.paragraphsBefore.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="space-y-4 text-base leading-7 text-slate-600">
                {CAB_SERVICE_OVERVIEW.paragraphsAfter.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href={CAB_SERVICE_OVERVIEW.cta.href}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#073E3D] px-7 text-sm font-bold text-white shadow-md transition hover:bg-[#0E605F]"
                >
                  <span>{CAB_SERVICE_OVERVIEW.cta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-[#F7FAFA] p-6 shadow-sm sm:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-bold uppercase tracking-wider text-[#0E605F]">
                    Our main cab booking options include:
                  </p>
                  <div className="h-12 w-12 shrink-0">
                    <CabCityVector />
                  </div>
                </div>
                <ul className="space-y-3">
                  {CAB_SERVICE_OVERVIEW.options.map((option) => (
                    <li
                      key={option}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-2xs"
                    >
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-[#0E605F]"
                        aria-hidden="true"
                      />
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* 3. Local Cab Booking in Patna */}
      <section
        id={LOCAL_CAB_SECTION.id}
        className="border-y border-slate-200/80 bg-[#F7FAFA] py-16 sm:py-20"
      >
        <Container className="space-y-10">
          <ScrollReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0">
                <CabCityVector />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {LOCAL_CAB_SECTION.title}
              </h2>
            </div>
            <div className="space-y-3 text-base leading-7 text-slate-600">
              {LOCAL_CAB_SECTION.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {LOCAL_CAB_SECTION.subsections.map((sub, idx) => {
              const CardVector = LOCAL_VECTORS[idx] ?? LocalCityRouteVector;
              return (
              <ScrollReveal key={sub.title} delayMs={idx * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0E605F]/40 hover:shadow-lg">
                  <div className="relative h-48 w-full border-b border-slate-200/70 bg-[#F2F9F8] p-4 transition-colors duration-300 group-hover:bg-[#E6F4F3]/70">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <CardVector />
                    </div>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900">
                      {sub.title}
                    </h3>
                    <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                      {sub.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
              );
            })}
          </div>

          <div>
            <Link
              href={LOCAL_CAB_SECTION.cta.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F5A623] px-7 text-sm font-extrabold text-[#073E3D] shadow-md transition hover:bg-[#f7b643]"
            >
              <span>{LOCAL_CAB_SECTION.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 4. Outstation Cab Booking from Patna */}
      <section id={OUTSTATION_CAB_SECTION.id} className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <ScrollReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0">
                <CabOutstationVector />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {OUTSTATION_CAB_SECTION.title}
              </h2>
            </div>
            <div className="space-y-3 text-base leading-7 text-slate-600">
              {OUTSTATION_CAB_SECTION.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {OUTSTATION_CAB_SECTION.subsections.map((sub, idx) => {
              const CardVector = OUTSTATION_VECTORS[idx] ?? CabOutstationVector;
              return (
              <ScrollReveal key={sub.title} delayMs={idx * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0E605F]/40 hover:shadow-lg">
                  <div className="relative h-48 w-full border-b border-slate-200/70 bg-[#F2F9F8] p-4 transition-colors duration-300 group-hover:bg-[#E6F4F3]/70">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <CardVector />
                    </div>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900">
                      {sub.title}
                    </h3>
                    <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                      {sub.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
              );
            })}
          </div>

          <div>
            <Link
              href={OUTSTATION_CAB_SECTION.cta.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#073E3D] px-7 text-sm font-bold text-white shadow-md transition hover:bg-[#0E605F]"
            >
              <span>{OUTSTATION_CAB_SECTION.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 5. One-Way Cab Booking Service */}
      <section
        id={ONE_WAY_CAB_SECTION.id}
        className="border-y border-slate-200/80 bg-[#F7FAFA] py-16 sm:py-20"
      >
        <Container className="space-y-10">
          <ScrollReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0">
                <CabAirportVector />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {ONE_WAY_CAB_SECTION.title}
              </h2>
            </div>
            <div className="space-y-3 text-base leading-7 text-slate-600">
              {ONE_WAY_CAB_SECTION.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {ONE_WAY_CAB_SECTION.subsections.map((sub, idx) => {
              const CardVector = ONE_WAY_VECTORS[idx] ?? OneWayArrowVector;
              return (
              <ScrollReveal key={sub.title} delayMs={idx * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0E605F]/40 hover:shadow-lg">
                  <div className="relative h-48 w-full border-b border-slate-200/70 bg-[#F2F9F8] p-4 transition-colors duration-300 group-hover:bg-[#E6F4F3]/70">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <CardVector />
                    </div>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900">
                      {sub.title}
                    </h3>
                    <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                      {sub.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                    {sub.bullets && (
                      <ul className="mt-4 space-y-2 text-sm text-slate-700">
                        {sub.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0E605F]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </ScrollReveal>
              );
            })}
          </div>

          <p className="max-w-3xl text-sm font-medium text-slate-700">
            {ONE_WAY_CAB_SECTION.closingNote}
          </p>

          <div>
            <Link
              href={ONE_WAY_CAB_SECTION.cta.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F5A623] px-7 text-sm font-extrabold text-[#073E3D] shadow-md transition hover:bg-[#f7b643]"
            >
              <span>{ONE_WAY_CAB_SECTION.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 6. Round-Trip Cab Booking Service */}
      <section id={ROUND_TRIP_CAB_SECTION.id} className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <ScrollReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0">
                <CabRentalVector />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {ROUND_TRIP_CAB_SECTION.title}
              </h2>
            </div>
            <div className="space-y-3 text-base leading-7 text-slate-600">
              {ROUND_TRIP_CAB_SECTION.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {ROUND_TRIP_CAB_SECTION.subsections.map((sub, idx) => {
              const CardVector = ROUND_TRIP_VECTORS[idx] ?? RoundTripLoopVector;
              return (
              <ScrollReveal key={sub.title} delayMs={idx * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0E605F]/40 hover:shadow-lg">
                  <div className="relative h-48 w-full border-b border-slate-200/70 bg-[#F2F9F8] p-4 transition-colors duration-300 group-hover:bg-[#E6F4F3]/70">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <CardVector />
                    </div>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900">
                      {sub.title}
                    </h3>
                    <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                      {sub.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                    {sub.bullets && (
                      <ul className="mt-4 space-y-2 text-sm text-slate-700">
                        {sub.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0E605F]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </ScrollReveal>
              );
            })}
          </div>

          <p className="max-w-3xl text-sm font-medium text-slate-700">
            {ROUND_TRIP_CAB_SECTION.closingNote}
          </p>

          <div>
            <Link
              href={ROUND_TRIP_CAB_SECTION.cta.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#073E3D] px-7 text-sm font-bold text-white shadow-md transition hover:bg-[#0E605F]"
            >
              <span>{ROUND_TRIP_CAB_SECTION.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 7. How do you book a cab with TYCOOD? (Timeline) */}
      <section className="border-y border-slate-200/80 bg-[#F7FAFA] py-16 sm:py-20">
        <Container className="space-y-10">
          <ScrollReveal className="max-w-3xl space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {HOW_TO_BOOK_SECTION.title}
            </h2>
            <div className="space-y-3 text-base leading-7 text-slate-600">
              {HOW_TO_BOOK_SECTION.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollReveal>

          <CabBookingTimeline />

          <div>
            <Link
              href={HOW_TO_BOOK_SECTION.cta.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F5A623] px-7 text-sm font-extrabold text-[#073E3D] shadow-md transition hover:bg-[#f7b643]"
            >
              <span>{HOW_TO_BOOK_SECTION.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 8. Other Cab & Car Rental Services */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <ScrollReveal className="max-w-3xl space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {OTHER_CAB_SERVICES_SECTION.title}
            </h2>
            <div className="space-y-3 text-base leading-7 text-slate-600">
              {OTHER_CAB_SERVICES_SECTION.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OTHER_CAB_SERVICES_SECTION.cards.map((card) => (
              <article
                key={card.title}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition hover:border-[#0E605F]/40 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2.5 p-6">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div>
            <Link
              href={OTHER_CAB_SERVICES_SECTION.cta.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#073E3D] px-7 text-sm font-bold text-white shadow-md transition hover:bg-[#0E605F]"
            >
              <span>{OTHER_CAB_SERVICES_SECTION.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 9. What to Check Before Confirming Your Cab Booking */}
      <section className="border-y border-slate-200/80 bg-[#F7FAFA] py-16 sm:py-20">
        <Container className="space-y-10">
          <ScrollReveal className="max-w-3xl space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {PRE_BOOKING_CHECKS_SECTION.title}
            </h2>
            <p className="text-base leading-7 text-slate-600">
              {PRE_BOOKING_CHECKS_SECTION.intro}
            </p>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRE_BOOKING_CHECKS_SECTION.items.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E6F4F3] text-[#0E605F]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. What Makes TYCOOD Different from Others? */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <ScrollReveal className="max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {DIFFERENTIATORS_SECTION.title}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {DIFFERENTIATORS_SECTION.items.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-[#F7FAFA] p-6 shadow-xs"
              >
                <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section className="border-t border-slate-200/80 bg-[#F7FAFA] py-16 sm:py-20">
        <Container className="max-w-4xl">
          <FaqSection items={CAB_FAQS} />
        </Container>
      </section>

      {/* 12. Cab Services from Patna to Major Cities in Bihar */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="space-y-8">
          <ScrollReveal className="max-w-3xl space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {BIHAR_CAB_ROUTES_SECTION.title}
            </h2>
            <p className="text-base leading-7 text-slate-600">
              {BIHAR_CAB_ROUTES_SECTION.description}
            </p>
          </ScrollReveal>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6F4F3] text-[#0E605F]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold tracking-tight text-slate-900">
                  {BIHAR_CAB_ROUTES_SECTION.gridTitle}
                </h3>
              </div>
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-[#F7FAFA] px-4 py-2.5 text-xs font-medium text-slate-600">
                <Car className="h-4 w-4 shrink-0 text-[#0E605F]" aria-hidden="true" />
                <span>{BIHAR_CAB_ROUTES_SECTION.badgeText}</span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {BIHAR_CAB_ROUTES_SECTION.routes.map((route) => (
                  <Link
                    key={route}
                    href={BIHAR_CAB_ROUTES_SECTION.cta.href}
                    className="group flex items-center justify-between gap-2 rounded-full border border-slate-200/90 bg-[#F7FAFA] px-4 py-2.5 text-sm font-medium text-slate-800 transition-all duration-200 hover:border-[#0E605F] hover:bg-white hover:shadow-xs"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[#0E605F]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{route}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#0E605F] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div className="h-3 w-full bg-[#073E3D]" />
          </div>

          <div>
            <Link
              href={BIHAR_CAB_ROUTES_SECTION.cta.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F5A623] px-7 text-sm font-extrabold text-[#073E3D] shadow-md transition hover:bg-[#f7b643]"
            >
              <span>{BIHAR_CAB_ROUTES_SECTION.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 13. Final Dark-Teal CTA Section */}
      <section className="bg-[#073E3D] py-16 text-white sm:py-20">
        <Container>
          <ScrollReveal className="rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-md sm:p-12">
            <div className="max-w-3xl space-y-4">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {FINAL_CTA_SECTION.title}
              </h2>
              <div className="space-y-3 text-base leading-7 text-teal-50/90">
                {FINAL_CTA_SECTION.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 pt-3">
                <Link
                  href={FINAL_CTA_SECTION.primaryCta.href}
                  className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#F5A623] px-8 text-base font-extrabold text-[#073E3D] shadow-xl transition hover:bg-[#f7b643]"
                >
                  <span>{FINAL_CTA_SECTION.primaryCta.label}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href={FINAL_CTA_SECTION.secondaryCta.href}
                  className="inline-flex min-h-13 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-base font-bold text-white transition hover:bg-white/20"
                >
                  <span>{FINAL_CTA_SECTION.secondaryCta.label}</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
