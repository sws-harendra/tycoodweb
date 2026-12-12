"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Car,
  ChevronDown,
  ParkingSquare,
  Truck,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/cn";

const SERVICE_MENU_ITEMS = [
  {
    title: "Cab Booking",
    description: "City commutes, Patna Airport & outstation",
    href: "/services/cab-booking",
    icon: Car,
  },
  {
    title: "Smart Parking",
    description: "Verified hourly & monthly Patna bays",
    href: "/services/parking",
    icon: ParkingSquare,
  },
  {
    title: "Logistics & Tempo",
    description: "Express parcels & mini-trucks across Patna",
    href: "/services/logistics",
    icon: Truck,
  },
  {
    title: "Mechanic & Wash",
    description: "24/7 roadside help & doorstep car care",
    href: "/services/mechanic",
    icon: Wrench,
  },
];

export function ServicesMenuDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    function handleFocusIn(event: FocusEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="services-desktop-dropdown"
        className={cn(
          "inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-full px-3.5 transition-colors hover:bg-white hover:text-brand hover:shadow-2xs group-data-[compact=true]/header:min-h-8 group-data-[compact=true]/header:px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
          open && "bg-white text-brand shadow-2xs"
        )}
      >
        <span>Services</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-brand transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id="services-desktop-dropdown"
          className="absolute left-1/2 mt-3.5 w-[440px] -translate-x-1/2 rounded-3xl border border-teal-200/80 bg-white p-3.5 text-foreground shadow-2xl shadow-teal-950/15"
        >
          <div className="mb-2 flex items-center justify-between px-2 pt-1 text-[11px] font-bold tracking-wider text-brand uppercase">
            <span>4 Core Services in Patna</span>
            <span className="text-slate-500">All-in-One App</span>
          </div>
          <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {SERVICE_MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 rounded-2xl p-2.5 transition-colors hover:bg-mint-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint text-brand">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-4 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
