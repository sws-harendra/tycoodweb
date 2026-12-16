import {
  AnimatedRoadStrip,
  SpinningWheel,
} from "@/features/online-truck/components/truck-spec-vectors";

/**
 * Animated SVG vector illustrations for the Cab Booking page.
 */

export function CabCityVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />
      <rect x="44" y="76" width="28" height="78" rx="4" fill="#CFEAE6" />
      <rect x="78" y="56" width="32" height="98" rx="4" fill="#BCE2DD" />
      <rect x="330" y="68" width="30" height="86" rx="4" fill="#CFEAE6" />

      <g className="animate-tycood-float">
        <path
          d="M116 38C108.268 38 102 44.268 102 52C102 62 116 74 116 74C116 74 130 62 130 52C130 44.268 123.732 38 116 38Z"
          fill="#0E605F"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="116" cy="52" r="4.5" fill="#F5A623" />
      </g>

      <AnimatedRoadStrip />

      {/* Sedan Cab */}
      <g className="animate-tycood-bob">
        <path
          d="M126 116L154 88H248L282 112H314C322 112 328 118 328 126V138H116V124C116 119 120 116 126 116Z"
          fill="#FFFFFF"
          stroke="#0E605F"
          strokeWidth="2.5"
        />
        <path d="M162 94H242L268 112H144L162 94Z" fill="#0E605F" />
        <rect x="184" y="76" width="44" height="12" rx="4" fill="#F5A623" stroke="#073E3D" strokeWidth="1.5" />
        <SpinningWheel cx={158} cy={144} r={11} />
        <SpinningWheel cx={284} cy={144} r={11} />
      </g>
    </svg>
  );
}

export function CabAirportVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />

      {/* Animated Flight Path */}
      <path
        d="M52 72Q220 20 388 64"
        stroke="#0E605F"
        strokeWidth="2.5"
        strokeDasharray="8 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      {/* Stylized Airplane */}
      <g className="animate-tycood-float">
        <path
          d="M294 34L324 44L304 54L296 68L288 54L266 50L282 44L294 34Z"
          fill="#F5A623"
          stroke="#073E3D"
          strokeWidth="1.8"
        />
      </g>

      <AnimatedRoadStrip />

      {/* Airport Pickup Sedan */}
      <g className="animate-tycood-bob">
        <path
          d="M126 116L154 88H248L282 112H314C322 112 328 118 328 126V138H116V124C116 119 120 116 126 116Z"
          fill="#0E605F"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <path d="M162 94H242L268 112H144L162 94Z" fill="#E8F6F4" />
        <rect x="184" y="76" width="44" height="12" rx="4" fill="#F5A623" stroke="#073E3D" strokeWidth="1.5" />
        <SpinningWheel cx={158} cy={144} r={11} />
        <SpinningWheel cx={284} cy={144} r={11} />
      </g>
    </svg>
  );
}

export function CabRentalVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />

      {/* Floating Hourly Clock Badge */}
      <g className="animate-tycood-float">
        <circle cx="220" cy="50" r="24" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2.5" />
        <path d="M220 38V50L229 55" stroke="#F5A623" strokeWidth="3" strokeLinecap="round" />
      </g>

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        <path
          d="M126 116L154 88H248L282 112H314C322 112 328 118 328 126V138H116V124C116 119 120 116 126 116Z"
          fill="#F5A623"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <path d="M162 94H242L268 112H144L162 94Z" fill="#FFFFFF" />
        <SpinningWheel cx={158} cy={144} r={11} />
        <SpinningWheel cx={284} cy={144} r={11} />
      </g>
    </svg>
  );
}

export function CabOutstationVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />

      <path
        d="M78 72Q220 16 362 66"
        stroke="#0E605F"
        strokeWidth="3"
        strokeDasharray="10 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <g className="animate-tycood-float">
        <circle cx="78" cy="72" r="8" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
      </g>
      <g className="animate-tycood-float-delayed">
        <circle cx="362" cy="66" r="8" fill="#0E605F" stroke="#FFFFFF" strokeWidth="2" />
      </g>

      <AnimatedRoadStrip />

      {/* SUV / MUV Outstation Cab */}
      <g className="animate-tycood-bob">
        <path
          d="M118 116L136 82H268L296 110H320C328 110 334 116 334 124V138H112V124C112 119 114 116 118 116Z"
          fill="#0E605F"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <path d="M144 90H262L284 110H136L144 90Z" fill="#E8F6F4" />
        <rect x="174" y="72" width="64" height="8" rx="4" fill="#F5A623" />
        <SpinningWheel cx={154} cy={144} r={11.5} />
        <SpinningWheel cx={290} cy={144} r={11.5} />
      </g>
    </svg>
  );
}
