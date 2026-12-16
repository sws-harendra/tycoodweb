import { CAB_BOOKING_STEPS } from "@/features/cab-booking/data/cab-booking.data";
import {
  Step1LocationsVector,
  Step4ChargesVector,
} from "@/features/online-truck/components/booking-step-vectors";
import {
  CabCityVector,
  CabRentalVector,
} from "@/features/cab-booking/components/cab-vectors";

function CabStep5ConfirmVector() {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <circle cx="180" cy="84" r="64" fill="#E6F4F3" />
      <rect x="24" y="138" width="312" height="12" rx="6" fill="#073E3D" />
      <line
        x1="36"
        y1="144"
        x2="324"
        y2="144"
        stroke="#F5A623"
        strokeWidth="2.5"
        strokeDasharray="10 10"
      />
      {/* Sedan Cab */}
      <path
        d="M84 122 L98 92 C102 84 110 80 120 80 L218 80 C228 80 236 84 242 92 L262 104 C272 106 278 112 278 122 L278 130 C278 134 274 136 270 136 L90 136 C86 136 84 134 84 130 Z"
        fill="#0E605F"
        stroke="#073E3D"
        strokeWidth="3"
      />
      <path
        d="M118 88 L174 88 L174 106 L108 106 Z"
        fill="#E6F4F3"
      />
      <path
        d="M182 88 L224 88 L238 106 L182 106 Z"
        fill="#E6F4F3"
      />
      <rect x="110" y="114" width="136" height="6" rx="3" fill="#F5A623" />
      <circle cx="122" cy="136" r="14" fill="#073E3D" />
      <circle cx="122" cy="136" r="6" fill="#F5A623" />
      <circle cx="240" cy="136" r="14" fill="#073E3D" />
      <circle cx="240" cy="136" r="6" fill="#F5A623" />
      {/* Checkmark Badge */}
      <circle cx="180" cy="44" r="20" fill="#F5A623" />
      <path
        d="M171 44 L177 50 L190 37"
        stroke="#073E3D"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CAB_STEP_VECTORS = [
  Step1LocationsVector,
  CabCityVector,
  Step4ChargesVector,
  CabRentalVector,
  CabStep5ConfirmVector,
] as const;

export function CabBookingTimeline() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-[#073E3D] via-[#0E605F] to-[#16827D] p-6 text-white shadow-2xl shadow-[#073E3D]/20 sm:p-10 lg:p-12">
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F5A623]/15 blur-3xl"
      />

      <div className="relative">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase backdrop-blur-sm sm:text-sm">
              5-Step Ride Booking
            </span>
            <h2
              id="cab-how-to-book-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              How to Book a Cab With Tycood?
            </h2>
            <p className="mt-3 text-base leading-7 text-teal-50/90 sm:text-lg">
              Book city, airport, or outstation rides across Patna and Bihar in five
              simple steps.
            </p>
          </div>
          <p className="text-sm font-semibold tracking-wider text-teal-100/80 uppercase">
            Pickup &rarr; Fare &rarr; Ride
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-6">
          {CAB_BOOKING_STEPS.map((item, idx) => {
            const StepVector = CAB_STEP_VECTORS[idx];
            const isBottomPair = idx >= 3;
            return (
              <li
                key={item.stepNumber}
                className={
                  isBottomPair
                    ? "group flex flex-col overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F5A623]/70 hover:bg-white/15 md:col-span-3"
                    : "group flex flex-col overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F5A623]/70 hover:bg-white/15 md:col-span-2"
                }
              >
                <div
                  className={
                    isBottomPair
                      ? "relative h-48 w-full border-b border-white/15 bg-[#F2F9F8] p-3 sm:h-54"
                      : "relative h-44 w-full border-b border-white/15 bg-[#F2F9F8] p-3 sm:h-48"
                  }
                >
                  <span className="absolute top-3.5 left-3.5 z-10 rounded-full bg-[#073E3D] px-3 py-1 font-mono text-xs font-bold tracking-wider text-amber-300 uppercase shadow-sm">
                    0{idx + 1}
                  </span>
                  <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-103">
                    <StepVector />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-lg font-extrabold leading-snug text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-teal-50/90">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
