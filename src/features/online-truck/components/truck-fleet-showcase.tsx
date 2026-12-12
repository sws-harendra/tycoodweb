"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Truck } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  TRUCK_DETAILED_SPECS,
  TRUCK_VISUAL_CARDS,
} from "@/features/online-truck/data/online-truck.data";
import {
  Truck16WheelerVector,
  Truck18WheelerVector,
  Truck22WheelerVector,
  TruckTrailerVector,
} from "@/features/online-truck/components/truck-spec-vectors";

const SPEC_VECTORS = {
  "truck-16-wheeler": Truck16WheelerVector,
  "truck-18-wheeler": Truck18WheelerVector,
  "truck-22-wheeler": Truck22WheelerVector,
  "truck-trailer": TruckTrailerVector,
} as const;

const CARD_TAGS: Record<string, string> = {
  "#truck-16-wheeler": "16 Chakka",
  "#truck-18-wheeler": "18 Chakka",
  "#truck-22-wheeler": "22 Chakka",
  "#truck-trailer": "Oversized Cargo",
  "#ftl-services": "Dedicated FTL",
};

export function TruckFleetShowcase() {
  const [selectedAnchor, setSelectedAnchor] = useState<string>("#truck-16-wheeler");

  return (
    <div>
      {/* 5 Premium Truck Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {TRUCK_VISUAL_CARDS.map((truck) => {
          const isSelected = selectedAnchor === truck.anchor;
          const badgeLabel = CARD_TAGS[truck.anchor] ?? "Commercial";

          return (
            <a
              key={truck.name}
              href={truck.anchor}
              onClick={() => setSelectedAnchor(truck.anchor)}
              onMouseEnter={() => setSelectedAnchor(truck.anchor)}
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E605F]",
                isSelected
                  ? "-translate-y-1 border-[#0E605F] shadow-xl shadow-[#0E605F]/12"
                  : "border-teal-100 shadow-xs hover:-translate-y-1 hover:border-[#16827D]/60 hover:shadow-lg"
              )}
            >
              <div className="flex items-center justify-between px-4 pt-4">
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase transition-colors",
                    isSelected
                      ? "bg-[#0E605F] text-white"
                      : "bg-[#E8F6F4] text-[#0E605F]"
                  )}
                >
                  {badgeLabel}
                </span>
                <ArrowUpRight
                  className={cn(
                    "h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                    isSelected ? "text-[#0E605F]" : "text-slate-400"
                  )}
                  aria-hidden="true"
                />
              </div>

              <div className="relative flex h-36 items-center justify-center overflow-hidden bg-white px-3 py-2">
                <Image
                  src={truck.image}
                  alt={truck.alt}
                  width={320}
                  height={190}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 240px"
                  className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                />
              </div>

              <div
                className={cn(
                  "flex flex-1 flex-col justify-between border-t p-4 text-center transition-colors",
                  isSelected
                    ? "border-[#0E605F]/15 bg-[#F2F9F8]"
                    : "border-teal-100/80 bg-[#F7FAF9]"
                )}
              >
                <div>
                  <div className="flex items-center justify-center gap-2 text-[#0E605F]">
                    <Truck className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="text-base font-extrabold text-[#172B2A]">
                      {truck.name}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-5 text-slate-600">
                    {truck.shortDesc}
                  </p>
                </div>

                <span className="mt-3.5 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#0E605F]">
                  <span>View details</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Detailed H3 Truck Specifications (16/18/22 Wheeler & Trailer) */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {TRUCK_DETAILED_SPECS.map((spec) => {
          const isActive = selectedAnchor === `#${spec.id}`;
          const VectorIllustration = SPEC_VECTORS[spec.id];
          return (
            <article
              key={spec.id}
              id={spec.id}
              className={cn(
                "group scroll-mt-28 overflow-hidden rounded-3xl border transition-all duration-300",
                isActive
                  ? "border-[#0E605F] bg-white shadow-xl shadow-[#0E605F]/10"
                  : "border-teal-100 bg-[#F7FAF9] hover:border-[#16827D]/50 hover:bg-white hover:shadow-lg"
              )}
            >
              <div className="relative h-48 w-full border-b border-teal-100/80 bg-[#F2F9F8] p-3 sm:h-54">
                <span className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-3.5 py-1 text-xs font-bold text-[#0E605F] shadow-2xs">
                  <CheckCircle2 className="h-4 w-4 text-[#16827D]" aria-hidden="true" />
                  {spec.tag}
                </span>
                <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-103">
                  <VectorIllustration />
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-extrabold text-[#172B2A] sm:text-2xl">
                  {spec.title}
                </h3>

                <div className="mt-3.5 space-y-3 text-base leading-7 text-slate-600">
                  {spec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-teal-100 pt-4">
                  <span className="text-sm font-semibold text-slate-500">
                    Confirm capacity &amp; route availability
                  </span>
                  <Link
                    href="/#lead-callback"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0E605F] hover:text-[#16827D]"
                  >
                    <span>Enquire now</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
