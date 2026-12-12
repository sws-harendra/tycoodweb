import { PhoneCall } from "lucide-react";
import { getWhatsAppLink, siteConfig } from "@/config/site";

/**
 * Floating bottom-right Calling & WhatsApp quick-contact buttons.
 */
export function FloatingContactDock() {
  const telHref = `tel:${siteConfig.phone.replace(/\s+/g, "")}`;

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed right-4 bottom-5 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      {/* Call Floating Button */}
      <a
        href={telHref}
        aria-label={`Call ${siteConfig.name} at ${siteConfig.phone}`}
        className="group relative inline-flex h-13 w-13 items-center justify-center rounded-full bg-linear-to-br from-[#0E605F] to-[#16827D] text-white shadow-xl shadow-[#073E3D]/30 ring-2 ring-white/85 transition-transform duration-300 hover:scale-108 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E605F] sm:h-14 sm:w-14"
      >
        <span className="pointer-events-none absolute right-16 hidden rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-[#0E605F] opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex sm:translate-x-2">
          Call {siteConfig.phone}
        </span>
        <PhoneCall className="h-6 w-6" aria-hidden="true" />
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
        className="group relative inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-700/35 ring-2 ring-white/90 transition-transform duration-300 hover:scale-108 hover:bg-[#1ebe5d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E605F] sm:h-14 sm:w-14"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45 motion-safe:animate-ping"
        />
        <span className="pointer-events-none absolute right-16 hidden rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-emerald-700 opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex sm:translate-x-2">
          WhatsApp Enquiry
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="relative h-7 w-7"
        >
          <path d="M12.04 2C6.51 2 2 6.5 2 12.02c0 1.98.58 3.91 1.68 5.56L2.5 22l4.54-1.19a10.02 10.02 0 0 0 5 1.33h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.5 17.57 2 12.04 2zm5.82 14.23c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.13.07.72-.17 1.4z" />
        </svg>
      </a>
    </div>
  );
}
