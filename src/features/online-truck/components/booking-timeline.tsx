import { BOOKING_STEPS } from "@/features/online-truck/data/online-truck.data";
import {
  Step1LocationsVector,
  Step2GoodsInfoVector,
  Step3TruckChoiceVector,
  Step4ChargesVector,
  Step5ConfirmVector,
} from "@/features/online-truck/components/booking-step-vectors";

const STEP_VECTORS = [
  Step1LocationsVector,
  Step2GoodsInfoVector,
  Step3TruckChoiceVector,
  Step4ChargesVector,
  Step5ConfirmVector,
] as const;

export function BookingTimeline() {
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
              5-Step Booking Process
            </span>
            <h2
              id="how-to-book-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              How to Book a Truck Online with Tycood?
            </h2>
            <p className="mt-3 text-base leading-7 text-teal-50/90 sm:text-lg">
              Booking a truck becomes easier when you have the important transportation
              details ready. Follow these steps to make your enquiry.
            </p>
          </div>
          <p className="text-sm font-semibold tracking-wider text-teal-100/80 uppercase">
            Pickup &rarr; Enquiry &rarr; Dispatch
          </p>
        </div>

        {/* 3 / 2 Spacious Grid: Top row 3 cards (col-span-2 each), Bottom row 2 larger cards (col-span-3 each) */}
        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-6">
          {BOOKING_STEPS.map((item, idx) => {
            const StepVector = STEP_VECTORS[idx];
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
                {/* Animated Vector Header */}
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

                {/* Step Content */}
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
