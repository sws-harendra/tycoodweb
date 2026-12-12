import {
  AnimatedRoadStrip,
  SpinningWheel,
} from "@/features/online-truck/components/truck-spec-vectors";

/**
 * Animated SVG vector illustrations for all 7 "Goods We Transport" categories.
 */

export function IndustrialGoodsVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Factory Building Backdrop */}
      <path
        d="M52 150V86L92 104V86L132 104V72H172V150H52Z"
        fill="#FFFFFF"
        stroke="#0E605F"
        strokeWidth="2.5"
      />
      <rect x="68" y="54" width="14" height="36" rx="3" fill="#16827D" />
      <rect x="142" y="42" width="16" height="30" rx="3" fill="#073E3D" />

      {/* Floating Steam / Eco Puffs */}
      <g className="animate-tycood-float">
        <circle cx="76" cy="40" r="8" fill="#CFEAE6" />
        <circle cx="90" cy="30" r="6" fill="#E8F6F4" stroke="#16827D" strokeWidth="1.5" />
      </g>
      <g className="animate-tycood-float-delayed">
        <circle cx="152" cy="28" r="9" fill="#F5A623" fillOpacity="0.25" />
      </g>

      <AnimatedRoadStrip />

      {/* Industrial Raw Material Truck */}
      <g className="animate-tycood-bob">
        <rect x="150" y="78" width="142" height="58" rx="8" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        {/* Industrial Drums / Raw Material Barrels */}
        <rect x="164" y="92" width="30" height="36" rx="5" fill="#F5A623" stroke="#073E3D" strokeWidth="1.8" />
        <rect x="200" y="92" width="30" height="36" rx="5" fill="#E8F6F4" stroke="#073E3D" strokeWidth="1.8" />
        <rect x="236" y="92" width="42" height="36" rx="5" fill="#16827D" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Cab */}
        <path d="M294 88H336C344 88 351 94 355 104L362 120V136H294V88Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M304 97H334L344 114H304V97Z" fill="#0E605F" />
        <rect x="294" y="122" width="68" height="8" fill="#F5A623" />

        <SpinningWheel cx={178} cy={146} r={10.5} />
        <SpinningWheel cx={210} cy={146} r={10.5} />
        <SpinningWheel cx={272} cy={146} r={10.5} />
        <SpinningWheel cx={336} cy={146} r={10.5} />
      </g>
    </svg>
  );
}

export function ConstructionMaterialsVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Construction Site Crane Arm */}
      <rect x="64" y="34" width="12" height="122" rx="4" fill="#073E3D" />
      <rect x="52" y="34" width="170" height="10" rx="5" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
      <g className="animate-tycood-float">
        <line x1="184" y1="44" x2="184" y2="72" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="164" y="72" width="40" height="24" rx="4" fill="#0E605F" stroke="#FFFFFF" strokeWidth="2" />
      </g>

      {/* Stacked Bricks & Cement Bags (Left) */}
      <rect x="88" y="124" width="38" height="26" rx="4" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2" />
      <rect x="92" y="102" width="30" height="22" rx="4" fill="#F5A623" stroke="#073E3D" strokeWidth="1.8" />

      <AnimatedRoadStrip />

      {/* Construction Tipper / Material Truck */}
      <g className="animate-tycood-bob">
        <path
          d="M150 86H282L272 134H150V86Z"
          fill="#0E605F"
          stroke="#073E3D"
          strokeWidth="2.5"
        />
        {/* Pipes & Aggregates */}
        <circle cx="176" cy="82" r="10" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <circle cx="200" cy="82" r="10" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2" />
        <circle cx="224" cy="82" r="10" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <rect x="166" y="102" width="96" height="14" rx="5" fill="#16827D" />

        <path d="M286 90H330C338 90 345 96 349 106L356 122V136H286V90Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M296 99H328L338 115H296V99Z" fill="#FFFFFF" />

        <SpinningWheel cx={176} cy={146} r={10.5} />
        <SpinningWheel cx={210} cy={146} r={10.5} />
        <SpinningWheel cx={260} cy={146} r={10.5} />
        <SpinningWheel cx={328} cy={146} r={10.5} />
      </g>
    </svg>
  );
}

export function SteelMetalVector() {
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
        d="M36 52H164M58 68H136"
        stroke="#0E605F"
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      {/* Open-Body Metal & Steel Hauler */}
      <g className="animate-tycood-bob">
        <rect x="74" y="122" width="214" height="14" rx="4" fill="#073E3D" />

        {/* Long Steel Rods & I-Beams */}
        <rect x="64" y="88" width="206" height="10" rx="5" fill="#16827D" stroke="#073E3D" strokeWidth="1.8" />
        <rect x="64" y="102" width="206" height="10" rx="5" fill="#FFFFFF" stroke="#0E605F" strokeWidth="1.8" />
        <rect x="64" y="114" width="206" height="8" rx="4" fill="#0E605F" />

        {/* Heavy Rolled Steel Coil */}
        <circle cx="234" cy="96" r="24" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <circle cx="234" cy="96" r="10" fill="#E8F6F4" stroke="#073E3D" strokeWidth="2" />

        {/* Tie Straps */}
        <line x1="112" y1="86" x2="112" y2="132" stroke="#F5A623" strokeWidth="3.5" />
        <line x1="172" y1="86" x2="172" y2="132" stroke="#F5A623" strokeWidth="3.5" />

        {/* Tractor Cab */}
        <path d="M290 80H336C344 80 351 86 355 96L362 114V136H290V80Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M300 90H334L344 108H300V90Z" fill="#0E605F" />
        <rect x="290" y="120" width="72" height="8" fill="#F5A623" />

        <SpinningWheel cx={102} cy={146} r={11} />
        <SpinningWheel cx={136} cy={146} r={11} />
        <SpinningWheel cx={246} cy={146} r={11} />
        <SpinningWheel cx={334} cy={146} r={11} />
      </g>
    </svg>
  );
}

export function MachineryEquipmentVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Rotating Precision Gears Backdrop */}
      <g className="animate-tycood-wheel">
        <circle cx="96" cy="64" r="22" fill="#FFFFFF" stroke="#0E605F" strokeWidth="4" strokeDasharray="7 5" />
        <circle cx="96" cy="64" r="8" fill="#F5A623" />
      </g>
      <g className="animate-tycood-wheel">
        <circle cx="136" cy="48" r="14" fill="#FFFFFF" stroke="#16827D" strokeWidth="3.5" strokeDasharray="5 4" />
        <circle cx="136" cy="48" r="5" fill="#0E605F" />
      </g>

      <AnimatedRoadStrip />

      {/* Low-Bed Machinery Carrier */}
      <g className="animate-tycood-bob">
        <path d="M72 126H268L282 114H310V134H72V126Z" fill="#073E3D" />

        {/* Heavy Industrial Machine Block */}
        <rect x="94" y="68" width="144" height="58" rx="9" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="108" y="80" width="54" height="34" rx="5" fill="#E8F6F4" />
        <circle cx="135" cy="97" r="10" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <rect x="174" y="80" width="50" height="14" rx="4" fill="#F5A623" />
        <rect x="174" y="100" width="50" height="14" rx="4" fill="#16827D" />

        {/* Hauler Cab */}
        <path d="M308 82H352C360 82 367 88 371 98L378 116V134H308V82Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M318 92H350L360 110H318V92Z" fill="#FFFFFF" />

        <SpinningWheel cx={104} cy={146} r={10.5} />
        <SpinningWheel cx={136} cy={146} r={10.5} />
        <SpinningWheel cx={236} cy={146} r={10.5} />
        <SpinningWheel cx={350} cy={146} r={10.5} />
      </g>
    </svg>
  );
}

export function CommercialPackagedVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Floating Stacked Commercial Parcels (Left) */}
      <g className="animate-tycood-float">
        <rect x="58" y="88" width="56" height="52" rx="7" fill="#F5A623" stroke="#073E3D" strokeWidth="2.2" />
        <rect x="78" y="88" width="16" height="18" fill="#FFF3D6" />
        <rect x="70" y="50" width="42" height="38" rx="6" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2.2" />
        <rect x="85" y="50" width="12" height="14" fill="#0E605F" />
      </g>

      <AnimatedRoadStrip />

      {/* Commercial Box Truck */}
      <g className="animate-tycood-bob">
        <rect x="136" y="72" width="144" height="64" rx="9" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="150" y="84" width="116" height="14" rx="7" fill="#E8F6F4" />
        <rect x="150" y="106" width="76" height="10" rx="5" fill="#F5A623" />

        <path d="M284 86H328C336 86 343 92 347 102L354 118V136H284V86Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M294 95H326L336 112H294V95Z" fill="#0E605F" />
        <rect x="284" y="122" width="70" height="7" fill="#F5A623" />

        <SpinningWheel cx={166} cy={146} r={10.5} />
        <SpinningWheel cx={250} cy={146} r={10.5} />
        <SpinningWheel cx={326} cy={146} r={10.5} />
      </g>
    </svg>
  );
}

export function AgriculturalBulkVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Farm Silo & Grain Sacks Backdrop */}
      <path d="M56 64C56 48 92 48 92 64V148H56V64Z" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2.5" />
      <rect x="56" y="82" width="36" height="10" fill="#16827D" />

      {/* Floating Grain / Harvest Emblem */}
      <g className="animate-tycood-float">
        <circle cx="114" cy="64" r="18" fill="#F5A623" fillOpacity="0.22" />
        <path
          d="M114 78V50M114 66C106 64 102 58 104 52C110 54 114 60 114 66ZM114 60C122 58 126 52 124 46C118 48 114 54 114 60Z"
          stroke="#0E605F"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <AnimatedRoadStrip />

      {/* Bulk Agricultural Produce Carrier Truck */}
      <g className="animate-tycood-bob">
        <rect x="136" y="76" width="144" height="60" rx="8" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        {/* Grain Sacks / Bulk Tarpaulin Top */}
        <path d="M144 76C156 58 188 58 200 76C212 58 244 58 256 76H144Z" fill="#FFF3D6" stroke="#073E3D" strokeWidth="2" />
        <rect x="150" y="94" width="116" height="10" rx="5" fill="#073E3D" fillOpacity="0.2" />

        <path d="M284 86H328C336 86 343 92 347 102L354 118V136H284V86Z" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M294 95H326L336 112H294V95Z" fill="#E8F6F4" />

        <SpinningWheel cx={166} cy={146} r={10.5} />
        <SpinningWheel cx={250} cy={146} r={10.5} />
        <SpinningWheel cx={326} cy={146} r={10.5} />
      </g>
    </svg>
  );
}

export function OversizedCargoVector() {
  return (
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="100" r="88" fill="#E8F6F4" />

      {/* Animated Clearance & Escort Arc */}
      <path
        d="M36 42Q220 14 402 48"
        stroke="#F5A623"
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      {/* Heavy Multi-Axle Oversized Cargo Trailer */}
      <g className="animate-tycood-bob">
        <path d="M40 128H264L278 114H306V134H40V128Z" fill="#073E3D" />

        {/* Oversized Turbine / Heavy Structure */}
        <rect x="64" y="64" width="186" height="64" rx="10" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <circle cx="114" cy="96" r="20" fill="#E8F6F4" stroke="#F5A623" strokeWidth="3.5" />
        <rect x="150" y="78" width="84" height="36" rx="6" fill="#16827D" />
        <line x1="88" y1="64" x2="88" y2="128" stroke="#F5A623" strokeWidth="3.5" />
        <line x1="224" y1="64" x2="224" y2="128" stroke="#F5A623" strokeWidth="3.5" />

        {/* Escort Beacon on Cab */}
        <rect x="322" y="58" width="14" height="8" rx="4" fill="#F5A623" />

        {/* Heavy Tractor Cab */}
        <path d="M304 66H354C364 66 373 74 378 86L386 114V132H304V66Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M314 76H352L364 102H314V76Z" fill="#0E605F" />
        <rect x="304" y="114" width="82" height="10" fill="#F5A623" />

        <SpinningWheel cx={72} cy={146} r={10.5} />
        <SpinningWheel cx={104} cy={146} r={10.5} />
        <SpinningWheel cx={136} cy={146} r={10.5} />
        <SpinningWheel cx={246} cy={146} r={10.5} />
        <SpinningWheel cx={284} cy={146} r={10.5} />
        <SpinningWheel cx={356} cy={146} r={10.5} />
      </g>
    </svg>
  );
}
