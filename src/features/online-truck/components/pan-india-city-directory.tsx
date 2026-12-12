import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Truck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { PAN_INDIA_CITY_COLUMNS } from "@/features/online-truck/data/online-truck.data";

export function PanIndiaCityDirectory() {
  return (
    <section
      id="pan-india-cities"
      aria-labelledby="pan-india-heading"
      className="relative overflow-hidden border-t border-teal-100 bg-linear-to-b from-[#F2F9F8] via-white to-[#F7FAF9] pt-14 pb-16 sm:pt-18 sm:pb-20"
    >
      <Container>
        {/* Top Banner: Find Truck Transport Services Across India + Map & Truck Visual */}
        <div className="relative overflow-hidden rounded-[2rem] border border-teal-100 bg-linear-to-r from-[#F4FAF9] via-white to-[#EDF7F5] shadow-lg shadow-[#0E605F]/6">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <ScrollReveal
              variant="fade-right"
              className="relative z-10 p-7 sm:p-10 lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-1.5 text-xs font-bold text-[#0E605F] shadow-2xs sm:text-sm">
                <MapPin className="h-4 w-4 text-[#16827D]" aria-hidden="true" />
                Pan India Transportation
              </span>

              <h2
                id="pan-india-heading"
                className="mt-4 text-3xl font-black tracking-tight text-[#073E3D] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
              >
                Find Truck Transport Services{" "}
                <span className="relative inline-block">
                  <span>Across India</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-[#F5A623]"
                  />
                </span>
              </h2>

              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                Looking for truck transportation in your city? Tycood helps customers
                enquire about truck booking and goods transportation for different
                locations across India. Explore transportation options by city and share
                your pickup and delivery requirements to find a suitable truck.
              </p>
            </ScrollReveal>

            <div className="relative h-64 overflow-hidden sm:h-80 lg:col-span-6 lg:h-full lg:min-h-[320px]">
              <Image
                src="/images/trucks/india-truck-banner.jpg"
                alt="Pan India map routes connected with Tycood container truck on highway"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover object-center transition-transform duration-700 hover:scale-103"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-white via-white/70 to-transparent lg:from-[#F9FCFB]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Location-Based Transportation Services Card */}
        <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-teal-100 bg-white shadow-xl shadow-[#0E605F]/6">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-5 border-b border-teal-100 px-6 py-6 sm:px-8 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F6F4] text-[#0E605F]">
                <MapPin className="h-6.5 w-6.5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-extrabold tracking-tight text-[#073E3D] sm:text-2xl">
                Location-Based Transportation Services
              </h3>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-teal-100 bg-[#E8F6F4]/75 px-4 py-3 lg:max-w-md">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0E605F] shadow-2xs">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-snug font-semibold text-[#172B2A]">
                Enquire about truck transport services for your city across India.
              </p>
            </div>
          </div>

          {/* 3-Column City Grid */}
          <div className="relative z-10 grid gap-4 px-6 pt-7 pb-14 sm:px-8 md:grid-cols-3 md:gap-5">
            {PAN_INDIA_CITY_COLUMNS.map((column, colIdx) => (
              <ul key={colIdx} className="space-y-3">
                {column.map((city) => (
                  <li key={city}>
                    <Link
                      href="/#lead-callback"
                      className="group flex min-h-11 items-center justify-between gap-2.5 rounded-full border border-teal-100 bg-[#FAFDFC] px-4 py-2 text-sm font-semibold text-[#172B2A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E605F] hover:bg-[#E8F6F4]/70 hover:text-[#0E605F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E605F]"
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <MapPin
                          className="h-4 w-4 shrink-0 text-[#0E605F] transition-transform group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          Truck Transport Services in {city}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#16827D] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          {/* Signature Curved Teal Bottom Wave Accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 72"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full sm:h-12"
          >
            <path
              d="M0 36C240 68 480 4 740 34C960 58 1100 28 1200 14V72H0V36Z"
              fill="#0E605F"
              fillOpacity="0.14"
            />
            <path
              d="M0 48C280 72 560 18 860 44C1020 58 1130 40 1200 24V72H0V48Z"
              fill="#0E605F"
            />
          </svg>
        </div>
      </Container>
    </section>
  );
}
