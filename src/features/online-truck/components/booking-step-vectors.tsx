import {
  AnimatedRoadStrip,
  SpinningWheel,
} from "@/features/online-truck/components/truck-spec-vectors";

/**
 * Animated SVG vector illustrations for the 5 steps in "How to Book a Truck Online with Tycood?".
 */

export function Step1LocationsVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />

      {/* Animated Pickup-to-Delivery Route Curve */}
      <path
        d="M96 86C158 26 282 26 344 80"
        stroke="#0E605F"
        strokeWidth="3.5"
        strokeDasharray="10 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      {/* Pickup Pin */}
      <g className="animate-tycood-float">
        <path
          d="M96 42C87.716 42 81 48.716 81 57C81 67.5 96 80 96 80C96 80 111 67.5 111 57C111 48.716 104.284 42 96 42Z"
          fill="#F5A623"
          stroke="#073E3D"
          strokeWidth="2.2"
        />
        <circle cx="96" cy="57" r="5" fill="#073E3D" />
      </g>

      {/* Delivery Pin */}
      <g className="animate-tycood-float-delayed">
        <path
          d="M344 36C335.716 36 329 42.716 329 51C329 61.5 344 74 344 74C344 74 359 61.5 359 51C359 42.716 352.284 36 344 36Z"
          fill="#0E605F"
          stroke="#FFFFFF"
          strokeWidth="2.2"
        />
        <circle cx="344" cy="51" r="5" fill="#F5A623" />
      </g>

      <AnimatedRoadStrip />

      {/* Dispatch Truck Between Landmarks */}
      <g className="animate-tycood-bob">
        <rect x="134" y="86" width="122" height="54" rx="8" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="148" y="98" width="94" height="10" rx="5" fill="#E8F6F4" />
        <rect x="148" y="116" width="64" height="8" rx="4" fill="#F5A623" />

        <path d="M260 96H300C308 96 315 102 319 112L325 126V140H260V96Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M270 105H298L308 120H270V105Z" fill="#0E605F" />

        <SpinningWheel cx={164} cy={148} r={10.5} />
        <SpinningWheel cx={232} cy={148} r={10.5} />
        <SpinningWheel cx={300} cy={148} r={10.5} />
      </g>
    </svg>
  );
}

export function Step2GoodsInfoVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />

      {/* Dimension & Weight Measurement Frame */}
      <rect x="76" y="42" width="152" height="98" rx="12" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2.5" />
      {/* Cargo Box Being Measured */}
      <rect x="108" y="68" width="88" height="58" rx="8" fill="#F5A623" stroke="#073E3D" strokeWidth="2.2" />
      <rect x="142" y="68" width="20" height="22" fill="#FFF3D6" />
      {/* Dimension Arrows */}
      <line x1="108" y1="54" x2="196" y2="54" stroke="#16827D" strokeWidth="2.5" strokeDasharray="5 4" />
      <line x1="94" y1="68" x2="94" y2="126" stroke="#16827D" strokeWidth="2.5" strokeDasharray="5 4" />

      {/* Floating Weight / Fragile Tag */}
      <g className="animate-tycood-float">
        <rect x="242" y="42" width="120" height="44" rx="12" fill="#0E605F" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="264" cy="64" r="9" fill="#F5A623" />
        <rect x="282" y="56" width="64" height="6" rx="3" fill="#FFFFFF" />
        <rect x="282" y="67" width="44" height="5" rx="2.5" fill="#CFEAE6" />
      </g>

      <AnimatedRoadStrip />

      {/* Pallet & Mini Loader */}
      <g className="animate-tycood-bob">
        <rect x="246" y="102" width="86" height="38" rx="7" fill="#0E605F" stroke="#073E3D" strokeWidth="2" />
        <path d="M332 110H362C368 110 373 115 376 122L380 132V140H332V110Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <path d="M339 117H360L366 127H339V117Z" fill="#FFFFFF" />
        <SpinningWheel cx={270} cy={148} r={9.5} />
        <SpinningWheel cx={358} cy={148} r={9.5} />
      </g>
    </svg>
  );
}

export function Step3TruckChoiceVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />

      {/* Animated Selection Highlight Ring */}
      <g className="animate-tycood-float">
        <rect x="116" y="28" width="208" height="36" rx="18" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2" />
        <circle cx="142" cy="46" r="8" fill="#F5A623" />
        <text x="234" y="50" textAnchor="middle" fill="#0E605F" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          16W • 18W • 22W • TRAILER
        </text>
      </g>

      <AnimatedRoadStrip />

      {/* Selected Heavy Vehicle */}
      <g className="animate-tycood-bob">
        <rect x="78" y="82" width="186" height="58" rx="9" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="94" y="96" width="154" height="12" rx="6" fill="#E8F6F4" />
        <rect x="94" y="116" width="106" height="9" rx="4.5" fill="#F5A623" />

        <path d="M268 92H316C324 92 332 99 336 109L342 124V140H268V92Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M278 101H314L324 118H278V101Z" fill="#FFFFFF" />

        <SpinningWheel cx={106} cy={148} r={10.5} />
        <SpinningWheel cx={136} cy={148} r={10.5} />
        <SpinningWheel cx={166} cy={148} r={10.5} />
        <SpinningWheel cx={242} cy={148} r={10.5} />
        <SpinningWheel cx={314} cy={148} r={10.5} />
      </g>
    </svg>
  );
}

export function Step4ChargesVector() {
  return (
    <svg
      viewBox="0 0 460 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="230" cy="95" r="84" fill="#E8F6F4" />

      {/* Transparent Freight & Route Card */}
      <rect x="64" y="34" width="170" height="106" rx="14" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2.5" />
      <rect x="82" y="50" width="96" height="10" rx="5" fill="#0E605F" />
      <rect x="82" y="70" width="134" height="18" rx="6" fill="#F2F9F8" />
      <rect x="82" y="96" width="134" height="18" rx="6" fill="#F2F9F8" />
      <rect x="82" y="120" width="74" height="10" rx="5" fill="#16827D" />

      {/* Floating Rupee Badge */}
      <g className="animate-tycood-float">
        <circle cx="234" cy="48" r="22" fill="#F5A623" stroke="#FFFFFF" strokeWidth="3" />
        <text
          x="234"
          y="55"
          textAnchor="middle"
          fill="#073E3D"
          fontSize="20"
          fontWeight="900"
          fontFamily="sans-serif"
        >
          ₹
        </text>
      </g>

      {/* Animated Route Arc */}
      <path
        d="M262 56Q346 28 408 74"
        stroke="#0E605F"
        strokeWidth="2.5"
        strokeDasharray="8 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        <rect x="242" y="88" width="108" height="52" rx="8" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="256" y="100" width="80" height="10" rx="5" fill="#E8F6F4" />
        <path d="M352 98H390C398 98 405 104 409 114L414 126V140H352V98Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M362 106H388L397 120H362V106Z" fill="#0E605F" />
        <SpinningWheel cx={270} cy={148} r={10.5} />
        <SpinningWheel cx={326} cy={148} r={10.5} />
        <SpinningWheel cx={388} cy={148} r={10.5} />
      </g>
    </svg>
  );
}

export function Step5ConfirmVector() {
  return (
    <svg
      viewBox="0 0 460 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="230" cy="95" r="84" fill="#E8F6F4" />

      {/* Speed Streaks */}
      <path
        d="M36 52H154M56 70H134"
        stroke="#16827D"
        strokeWidth="3"
        strokeDasharray="12 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      {/* Confirmed Booking Check Badge */}
      <g className="animate-tycood-float">
        <circle cx="230" cy="46" r="24" fill="#F5A623" stroke="#FFFFFF" strokeWidth="3.5" />
        <path
          d="M219 46L227 54L242 38"
          stroke="#073E3D"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <AnimatedRoadStrip />

      {/* Dispatched TYCOOD Fleet Truck */}
      <g className="animate-tycood-bob">
        <rect x="98" y="80" width="166" height="60" rx="9" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="114" y="94" width="134" height="12" rx="6" fill="#E8F6F4" />
        <rect x="114" y="114" width="96" height="10" rx="5" fill="#F5A623" />

        <path d="M268 90H318C326 90 334 97 338 107L344 122V140H268V90Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M278 99H316L326 116H278V99Z" fill="#FFFFFF" />

        <SpinningWheel cx={128} cy={148} r={11} />
        <SpinningWheel cx={160} cy={148} r={11} />
        <SpinningWheel cx={240} cy={148} r={11} />
        <SpinningWheel cx={314} cy={148} r={11} />
      </g>
    </svg>
  );
}
