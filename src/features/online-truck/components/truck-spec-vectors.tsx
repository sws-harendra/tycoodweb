/**
 * Animated brand-matched SVG vector illustrations for the 4 detailed truck specification cards.
 * Uses GPU-friendly CSS animations defined in globals.css (respecting prefers-reduced-motion).
 */

export function AnimatedRoadStrip() {
  return (
    <g>
      <rect x="16" y="156" width="408" height="18" rx="9" fill="#073E3D" />
      <g className="animate-tycood-road">
        <line
          x1="-48"
          y1="165"
          x2="496"
          y2="165"
          stroke="#F5A623"
          strokeWidth="3"
          strokeDasharray="18 14"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

export function SpinningWheel({ cx, cy, r = 11 }: { cx: number; cy: number; r?: number }) {
  return (
    <g className="animate-tycood-wheel">
      <circle cx={cx} cy={cy} r={r} fill="#172B2A" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r={r * 0.45} fill="#E8F6F4" />
      <line
        x1={cx - r * 0.65}
        y1={cy}
        x2={cx + r * 0.65}
        y2={cy}
        stroke="#0E605F"
        strokeWidth="1.8"
      />
      <line
        x1={cx}
        y1={cy - r * 0.65}
        x2={cx}
        y2={cy + r * 0.65}
        stroke="#0E605F"
        strokeWidth="1.8"
      />
    </g>
  );
}

export function Truck16WheelerVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />
      {/* Animated Speed / Route Line */}
      <path
        d="M28 54H132M44 74H110"
        stroke="#16827D"
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      {/* Truck Body with Gentle Suspension Bounce */}
      <g className="animate-tycood-bob">
        {/* Chassis */}
        <rect x="64" y="130" width="298" height="12" rx="4" fill="#073E3D" />

        {/* Tarpaulin-Covered High Cargo Bed */}
        <path
          d="M68 62C68 54 74 48 82 48H254C262 48 268 54 268 62V130H68V62Z"
          fill="#0E605F"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        {/* Tarpaulin Ribs & Ropes */}
        <path d="M98 48V130M136 48V130M174 48V130M212 48V130M246 48V130" stroke="#16827D" strokeWidth="3" />
        <rect x="78" y="102" width="180" height="22" rx="4" fill="#F5A623" fillOpacity="0.92" />
        <line x1="90" y1="113" x2="246" y2="113" stroke="#073E3D" strokeWidth="2.5" strokeDasharray="8 6" />

        {/* Indian 16-Wheeler Cab */}
        <path
          d="M272 72H324C334 72 343 79 348 90L356 112V130H272V72Z"
          fill="#F5A623"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <path d="M282 82H322L334 104H282V82Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="1.5" />
        <rect x="348" y="114" width="10" height="8" rx="3" fill="#FFF3D6" />

        {/* 16-Wheeler 5-Axle Wheel Layout (3 Rear + 2 Front Steer) */}
        <SpinningWheel cx={96} cy={146} r={11} />
        <SpinningWheel cx={128} cy={146} r={11} />
        <SpinningWheel cx={160} cy={146} r={11} />
        <SpinningWheel cx={256} cy={146} r={11} />
        <SpinningWheel cx={322} cy={146} r={11} />
      </g>
    </svg>
  );
}

export function Truck18WheelerVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Animated Highway Arc */}
      <path
        d="M36 44Q210 18 396 46"
        stroke="#0E605F"
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        {/* Semi-Trailer Chassis */}
        <rect x="52" y="130" width="320" height="12" rx="4" fill="#073E3D" />

        {/* Long Ribbed Orange Container */}
        <rect
          x="52"
          y="54"
          width="226"
          height="76"
          rx="8"
          fill="#F5A623"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <line x1="78" y1="66" x2="78" y2="118" stroke="#073E3D" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
        <line x1="104" y1="66" x2="104" y2="118" stroke="#073E3D" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
        <line x1="130" y1="66" x2="130" y2="118" stroke="#073E3D" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
        <line x1="156" y1="66" x2="156" y2="118" stroke="#073E3D" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
        <line x1="182" y1="66" x2="182" y2="118" stroke="#073E3D" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
        <line x1="208" y1="66" x2="208" y2="118" stroke="#073E3D" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
        <line x1="234" y1="66" x2="234" y2="118" stroke="#073E3D" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
        {/* TYCOOD Brand Pill on Container */}
        <rect x="116" y="80" width="96" height="24" rx="12" fill="#0E605F" />
        <text
          x="164"
          y="96"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="1.5"
        >
          TYCOOD
        </text>

        {/* Teal Tractor Cab */}
        <path
          d="M284 66H334C344 66 353 74 358 86L368 112V130H284V66Z"
          fill="#FFFFFF"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <path d="M294 76H332L344 102H294V76Z" fill="#0E605F" />
        <rect x="284" y="112" width="84" height="10" fill="#0E605F" />

        {/* Wheels */}
        <SpinningWheel cx={84} cy={146} r={11} />
        <SpinningWheel cx={116} cy={146} r={11} />
        <SpinningWheel cx={256} cy={146} r={11} />
        <SpinningWheel cx={288} cy={146} r={11} />
        <SpinningWheel cx={342} cy={146} r={11} />
      </g>
    </svg>
  );
}

export function Truck22WheelerVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Animated Parallel Speed Lines */}
      <path
        d="M28 48H160M52 64H132"
        stroke="#F5A623"
        strokeWidth="2.5"
        strokeDasharray="12 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        <rect x="38" y="130" width="352" height="12" rx="4" fill="#073E3D" />

        {/* Extra-Long High-Capacity Mega Container */}
        <rect
          x="38"
          y="50"
          width="254"
          height="80"
          rx="8"
          fill="#FFFFFF"
          stroke="#0E605F"
          strokeWidth="2.5"
        />
        <rect x="38" y="50" width="254" height="14" rx="4" fill="#0E605F" />
        <rect x="54" y="78" width="222" height="14" rx="7" fill="#E8F6F4" />
        <rect x="54" y="100" width="142" height="10" rx="5" fill="#F5A623" />
        <rect x="206" y="100" width="70" height="10" rx="5" fill="#16827D" />

        {/* Heavy Tractor Unit */}
        <path
          d="M298 64H348C358 64 367 72 372 84L382 112V130H298V64Z"
          fill="#0E605F"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <path d="M308 74H346L358 100H308V74Z" fill="#E8F6F4" />
        <rect x="298" y="112" width="84" height="10" fill="#F5A623" />

        {/* 6-Axle Multi-Wheel Cluster */}
        <SpinningWheel cx={66} cy={146} r={10.5} />
        <SpinningWheel cx={96} cy={146} r={10.5} />
        <SpinningWheel cx={126} cy={146} r={10.5} />
        <SpinningWheel cx={256} cy={146} r={10.5} />
        <SpinningWheel cx={286} cy={146} r={10.5} />
        <SpinningWheel cx={352} cy={146} r={10.5} />
      </g>
    </svg>
  );
}

export function TruckTrailerVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Animated Overhead Route / Clearance Arc */}
      <path
        d="M44 40Q210 12 384 48"
        stroke="#F5A623"
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        {/* Low-Bed Flatbed Trailer Deck */}
        <path
          d="M44 128H248L264 114H296V134H44V128Z"
          fill="#F5A623"
          stroke="#073E3D"
          strokeWidth="2.5"
        />

        {/* Oversized Industrial Machinery / Generator Cargo */}
        <rect
          x="66"
          y="74"
          width="96"
          height="54"
          rx="8"
          fill="#0E605F"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <circle cx="98" cy="101" r="14" fill="#E8F6F4" stroke="#F5A623" strokeWidth="3.5" />
        <rect x="122" y="88" width="28" height="26" rx="4" fill="#16827D" />

        {/* Oversized Structural Beams Strapped on Deck */}
        <rect
          x="170"
          y="92"
          width="74"
          height="36"
          rx="6"
          fill="#FFFFFF"
          stroke="#0E605F"
          strokeWidth="2.5"
        />
        <line x1="180" y1="104" x2="234" y2="104" stroke="#0E605F" strokeWidth="4" strokeLinecap="round" />
        <line x1="180" y1="116" x2="234" y2="116" stroke="#16827D" strokeWidth="4" strokeLinecap="round" />
        {/* Tie-down Straps */}
        <line x1="188" y1="92" x2="188" y2="128" stroke="#F5A623" strokeWidth="3" />
        <line x1="226" y1="92" x2="226" y2="128" stroke="#F5A623" strokeWidth="3" />

        {/* Heavy Hauler Tractor Cab */}
        <path
          d="M294 68H344C354 68 363 76 368 88L378 114V132H294V68Z"
          fill="#FFFFFF"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        <path d="M304 78H342L354 104H304V78Z" fill="#0E605F" />
        <rect x="294" y="114" width="84" height="10" fill="#0E605F" />

        {/* Multi-Axle Low-Bed Wheels */}
        <SpinningWheel cx={74} cy={146} r={11} />
        <SpinningWheel cx={106} cy={146} r={11} />
        <SpinningWheel cx={138} cy={146} r={11} />
        <SpinningWheel cx={278} cy={146} r={11} />
        <SpinningWheel cx={348} cy={146} r={11} />
      </g>
    </svg>
  );
}
