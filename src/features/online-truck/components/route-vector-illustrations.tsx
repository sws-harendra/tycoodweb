import {
  AnimatedRoadStrip,
  SpinningWheel,
} from "@/features/online-truck/components/truck-spec-vectors";

/**
 * Animated SVG vector illustrations for Interstate, All India, and Road Transport cards.
 */

export function InterstateTransportVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* State Border Toll / Highway Arch */}
      <rect x="64" y="42" width="12" height="114" rx="4" fill="#16827D" />
      <rect x="352" y="42" width="12" height="114" rx="4" fill="#16827D" />
      <rect x="56" y="34" width="316" height="18" rx="8" fill="#073E3D" />
      <rect x="152" y="38" width="124" height="10" rx="5" fill="#F5A623" />

      {/* Animated Border-to-Border Route Flow */}
      <path
        d="M84 68Q214 48 344 68"
        stroke="#0E605F"
        strokeWidth="2.5"
        strokeDasharray="8 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      {/* Left & Right State Badges */}
      <g className="animate-tycood-float">
        <rect x="34" y="72" width="60" height="22" rx="11" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2" />
        <text x="64" y="86.5" textAnchor="middle" fill="#0E605F" fontSize="9" fontWeight="800" fontFamily="sans-serif">
          BIHAR
        </text>
      </g>
      <g className="animate-tycood-float-delayed">
        <rect x="334" y="72" width="72" height="22" rx="11" fill="#0E605F" />
        <text x="370" y="86.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="sans-serif">
          INTERSTATE
        </text>
      </g>

      <AnimatedRoadStrip />

      {/* Interstate Container Truck */}
      <g className="animate-tycood-bob">
        <rect x="108" y="74" width="154" height="60" rx="8" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="122" y="88" width="126" height="12" rx="6" fill="#E8F6F4" />
        <rect x="122" y="108" width="84" height="8" rx="4" fill="#F5A623" />

        <path d="M266 86H308C316 86 323 93 327 104L334 120V134H266V86Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M275 95H306L316 112H275V95Z" fill="#FFFFFF" />

        <SpinningWheel cx={136} cy={146} r={11} />
        <SpinningWheel cx={166} cy={146} r={11} />
        <SpinningWheel cx={240} cy={146} r={11} />
        <SpinningWheel cx={310} cy={146} r={11} />
      </g>
    </svg>
  );
}

export function AllIndiaTransportVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Stylized National Network Globe Arcs */}
      <circle cx="220" cy="88" r="66" fill="#FFFFFF" stroke="#CFEAE6" strokeWidth="2" />
      <ellipse cx="220" cy="88" rx="34" ry="66" stroke="#E8F6F4" strokeWidth="2" />
      <line x1="154" y1="88" x2="286" y2="88" stroke="#E8F6F4" strokeWidth="2" />

      {/* Animated Pan-India Route Curves */}
      <path
        d="M84 114C132 52 212 42 296 66C328 75 352 94 374 114"
        stroke="#0E605F"
        strokeWidth="3"
        strokeDasharray="10 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />
      <path
        d="M114 78Q220 116 336 62"
        stroke="#F5A623"
        strokeWidth="2.5"
        strokeDasharray="8 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      {/* Floating Destination Pins */}
      <g className="animate-tycood-float">
        <path
          d="M126 42C118.268 42 112 48.268 112 56C112 66 126 78 126 78C126 78 140 66 140 56C140 48.268 133.732 42 126 42Z"
          fill="#F5A623"
          stroke="#073E3D"
          strokeWidth="2"
        />
        <circle cx="126" cy="56" r="4.5" fill="#073E3D" />
      </g>
      <g className="animate-tycood-float-delayed">
        <path
          d="M318 34C310.268 34 304 40.268 304 48C304 58 318 70 318 70C318 70 332 58 332 48C332 40.268 325.732 34 318 34Z"
          fill="#0E605F"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="318" cy="48" r="4.5" fill="#F5A623" />
      </g>

      <AnimatedRoadStrip />

      {/* Nationwide Long-Haul Semi-Truck */}
      <g className="animate-tycood-bob">
        <rect x="88" y="88" width="166" height="48" rx="8" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="102" y="100" width="138" height="10" rx="5" fill="#E8F6F4" />
        <rect x="102" y="116" width="96" height="8" rx="4" fill="#F5A623" />

        <path d="M258 96H302C310 96 318 102 322 112L328 124V136H258V96Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M268 103H300L310 116H268V103Z" fill="#0E605F" />
        <rect x="258" y="124" width="70" height="7" fill="#F5A623" />

        <SpinningWheel cx={116} cy={146} r={10.5} />
        <SpinningWheel cx={146} cy={146} r={10.5} />
        <SpinningWheel cx={232} cy={146} r={10.5} />
        <SpinningWheel cx={304} cy={146} r={10.5} />
      </g>
    </svg>
  );
}

export function RoadTransportVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Distant Commercial Skyline */}
      <rect x="54" y="82" width="28" height="68" rx="4" fill="#CFEAE6" />
      <rect x="88" y="64" width="32" height="86" rx="4" fill="#BCE2DD" />
      <rect x="318" y="74" width="30" height="76" rx="4" fill="#CFEAE6" />
      <rect x="354" y="90" width="24" height="60" rx="4" fill="#BCE2DD" />

      {/* Animated Speed Streaks */}
      <path
        d="M32 58H146M54 74H122"
        stroke="#16827D"
        strokeWidth="3"
        strokeDasharray="12 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />
      <path
        d="M312 52H396"
        stroke="#F5A623"
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      {/* Commercial Road Freight Box Truck */}
      <g className="animate-tycood-bob">
        <rect x="114" y="68" width="142" height="68" rx="9" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="128" y="82" width="114" height="14" rx="7" fill="#FFF3D6" />
        <rect x="128" y="106" width="84" height="10" rx="5" fill="#0E605F" />

        <path d="M260 84H306C314 84 322 91 326 102L332 120V136H260V84Z" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M270 93H304L314 110H270V93Z" fill="#E8F6F4" />
        <rect x="322" y="118" width="12" height="8" rx="3" fill="#F5A623" />

        <SpinningWheel cx={142} cy={146} r={11} />
        <SpinningWheel cx={174} cy={146} r={11} />
        <SpinningWheel cx={238} cy={146} r={11} />
        <SpinningWheel cx={304} cy={146} r={11} />
      </g>
    </svg>
  );
}
