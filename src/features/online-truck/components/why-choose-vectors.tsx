import {
  AnimatedRoadStrip,
  SpinningWheel,
} from "@/features/online-truck/components/truck-spec-vectors";

/**
 * Animated SVG vector illustrations for the "Why Choose Tycood for Truck Booking?" section.
 */

export function WhyChooseSpotlightVector() {
  return (
    <svg
      viewBox="0 0 460 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="230" cy="115" r="96" fill="#E8F6F4" />

      {/* Animated Route Arc Behind Dispatch Card */}
      <path
        d="M32 68Q230 16 424 68"
        stroke="#16827D"
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      {/* Digital Dispatch Board */}
      <rect
        x="68"
        y="36"
        width="174"
        height="118"
        rx="16"
        fill="#FFFFFF"
        stroke="#0E605F"
        strokeWidth="2.5"
      />
      <rect x="84" y="52" width="84" height="10" rx="5" fill="#0E605F" />
      <rect x="84" y="72" width="142" height="24" rx="8" fill="#F2F9F8" />
      <circle cx="98" cy="84" r="5" fill="#F5A623" />
      <rect x="110" y="81" width="96" height="6" rx="3" fill="#16827D" />
      <rect x="84" y="106" width="142" height="24" rx="8" fill="#F2F9F8" />
      <circle cx="98" cy="118" r="5" fill="#0E605F" />
      <rect x="110" y="115" width="76" height="6" rx="3" fill="#CFEAE6" />

      {/* Floating Verified Shield */}
      <g className="animate-tycood-float">
        <circle cx="236" cy="48" r="20" fill="#F5A623" stroke="#FFFFFF" strokeWidth="3" />
        <path
          d="M228 48L234 54L245 42"
          stroke="#073E3D"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Road Strip */}
      <rect x="20" y="178" width="420" height="18" rx="9" fill="#073E3D" />
      <g className="animate-tycood-road">
        <line
          x1="-44"
          y1="187"
          x2="504"
          y2="187"
          stroke="#F5A623"
          strokeWidth="3"
          strokeDasharray="18 14"
          strokeLinecap="round"
        />
      </g>

      {/* Commercial Fleet Truck */}
      <g className="animate-tycood-bob">
        <rect x="166" y="102" width="154" height="64" rx="10" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="182" y="116" width="122" height="12" rx="6" fill="#E8F6F4" />
        <rect x="182" y="136" width="84" height="10" rx="5" fill="#F5A623" />

        <path d="M324 114H372C380 114 388 121 392 132L398 148V166H324V114Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M334 124H370L380 142H334V124Z" fill="#FFFFFF" />

        <SpinningWheel cx={196} cy={170} r={11} />
        <SpinningWheel cx={230} cy={170} r={11} />
        <SpinningWheel cx={296} cy={170} r={11} />
        <SpinningWheel cx={368} cy={170} r={11} />
      </g>
    </svg>
  );
}

export function MultipleOptionsVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />
      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        {/* Mini / Medium Truck (Left) */}
        <rect x="52" y="96" width="84" height="44" rx="7" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <path d="M136 106H164C170 106 175 111 178 118L182 128V140H136V106Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2" />
        <path d="M142 112H162L168 123H142V112Z" fill="#0E605F" />
        <SpinningWheel cx={78} cy={148} r={9.5} />
        <SpinningWheel cx={162} cy={148} r={9.5} />

        {/* Large Heavy Container Truck (Right) */}
        <rect x="206" y="72" width="126" height="68" rx="8" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="220" y="86" width="98" height="12" rx="6" fill="#E8F6F4" />
        <rect x="220" y="106" width="66" height="9" rx="4.5" fill="#F5A623" />
        <path d="M334 86H374C382 86 389 92 393 102L398 118V140H334V86Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M342 95H372L381 112H342V95Z" fill="#FFFFFF" />
        <SpinningWheel cx={234} cy={148} r={10.5} />
        <SpinningWheel cx={264} cy={148} r={10.5} />
        <SpinningWheel cx={368} cy={148} r={10.5} />
      </g>
    </svg>
  );
}

export function LocalOutstationVector() {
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
        d="M84 82Q220 22 356 72"
        stroke="#0E605F"
        strokeWidth="3"
        strokeDasharray="10 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />
      <g className="animate-tycood-float">
        <path d="M84 44C76.268 44 70 50.268 70 58C70 68 84 80 84 80C84 80 98 68 98 58C98 50.268 91.732 44 84 44Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <circle cx="84" cy="58" r="4.5" fill="#073E3D" />
      </g>
      <g className="animate-tycood-float-delayed">
        <path d="M356 34C348.268 34 342 40.268 342 48C342 58 356 70 356 70C356 70 370 58 370 48C370 40.268 363.732 34 356 34Z" fill="#0E605F" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="356" cy="48" r="4.5" fill="#F5A623" />
      </g>

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        <rect x="114" y="84" width="144" height="56" rx="8" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="128" y="96" width="116" height="10" rx="5" fill="#E8F6F4" />
        <rect x="128" y="114" width="76" height="8" rx="4" fill="#F5A623" />
        <path d="M262 94H306C314 94 321 100 325 110L332 124V140H262V94Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M272 103H304L314 118H272V103Z" fill="#0E605F" />
        <SpinningWheel cx={144} cy={148} r={10.5} />
        <SpinningWheel cx={230} cy={148} r={10.5} />
        <SpinningWheel cx={304} cy={148} r={10.5} />
      </g>
    </svg>
  );
}

export function CommercialMovementVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />
      <g className="animate-tycood-float">
        <rect x="64" y="88" width="46" height="48" rx="7" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <rect x="80" y="88" width="14" height="16" fill="#FFF3D6" />
        <rect x="74" y="54" width="36" height="34" rx="6" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2" />
      </g>

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        <rect x="134" y="76" width="142" height="64" rx="9" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="148" y="90" width="114" height="12" rx="6" fill="#E8F6F4" />
        <rect x="148" y="110" width="82" height="9" rx="4.5" fill="#F5A623" />
        <path d="M280 88H324C332 88 339 94 343 104L350 120V140H280V88Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M290 97H322L332 114H290V97Z" fill="#FFFFFF" />
        <SpinningWheel cx={164} cy={148} r={10.5} />
        <SpinningWheel cx={246} cy={148} r={10.5} />
        <SpinningWheel cx={322} cy={148} r={10.5} />
      </g>
    </svg>
  );
}

export function HeavyCargoReasonVector() {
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
        d="M44 48H166M66 64H142"
        stroke="#16827D"
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        <path d="M62 128H270L284 114H306V136H62V128Z" fill="#073E3D" />
        <rect x="82" y="76" width="96" height="52" rx="8" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <circle cx="114" cy="102" r="14" fill="#E8F6F4" stroke="#F5A623" strokeWidth="3" />
        <rect x="188" y="84" width="76" height="44" rx="7" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <path d="M304 82H350C358 82 365 88 369 98L376 116V138H304V82Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M314 91H348L358 109H314V91Z" fill="#0E605F" />
        <SpinningWheel cx={96} cy={148} r={10.5} />
        <SpinningWheel cx={128} cy={148} r={10.5} />
        <SpinningWheel cx={232} cy={148} r={10.5} />
        <SpinningWheel cx={346} cy={148} r={10.5} />
      </g>
    </svg>
  );
}

export function ConvenientEnquiryVector() {
  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="220" cy="95" r="82" fill="#E8F6F4" />

      {/* Booking Form Card */}
      <rect x="90" y="34" width="170" height="114" rx="14" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2.5" />
      <rect x="106" y="50" width="74" height="9" rx="4.5" fill="#0E605F" />
      <rect x="106" y="70" width="138" height="18" rx="6" fill="#F2F9F8" />
      <rect x="106" y="96" width="138" height="18" rx="6" fill="#F2F9F8" />
      <rect x="106" y="122" width="84" height="14" rx="7" fill="#F5A623" />

      {/* Animated Checkmark & Truck Badge */}
      <g className="animate-tycood-float">
        <circle cx="272" cy="52" r="20" fill="#F5A623" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M264 52L270 58L281 46" stroke="#073E3D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <AnimatedRoadStrip />

      <g className="animate-tycood-bob">
        <rect x="242" y="102" width="86" height="40" rx="7" fill="#0E605F" stroke="#073E3D" strokeWidth="2" />
        <path d="M328 110H358C364 110 369 115 372 122L376 132V142H328V110Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <path d="M335 117H356L362 127H335V117Z" fill="#FFFFFF" />
        <SpinningWheel cx={266} cy={148} r={9.5} />
        <SpinningWheel cx={354} cy={148} r={9.5} />
      </g>
    </svg>
  );
}

export function WhyBookDispatchVector() {
  return (
    <svg
      viewBox="0 0 480 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="240" cy="110" r="94" fill="#E8F6F4" />
      <circle cx="386" cy="54" r="24" fill="#F5A623" fillOpacity="0.16" />

      {/* Warehouse Bay Backdrop (Left) */}
      <rect x="40" y="54" width="128" height="114" rx="12" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2.5" />
      <path d="M34 54L104 28L174 54H34Z" fill="#0E605F" />
      <rect x="56" y="78" width="96" height="90" rx="6" fill="#F2F9F8" stroke="#16827D" strokeWidth="2" />
      <line x1="64" y1="96" x2="144" y2="96" stroke="#CFEAE6" strokeWidth="3" />
      <line x1="64" y1="112" x2="144" y2="112" stroke="#CFEAE6" strokeWidth="3" />
      <line x1="64" y1="128" x2="144" y2="128" stroke="#CFEAE6" strokeWidth="3" />

      {/* Forklift Lifting Stacked Cartons */}
      <g className="animate-tycood-float">
        <rect x="148" y="96" width="38" height="36" rx="6" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
        <rect x="160" y="96" width="14" height="14" fill="#FFF3D6" />
        <rect x="154" y="66" width="30" height="30" rx="5" fill="#FFFFFF" stroke="#0E605F" strokeWidth="2" />
        <rect x="164" y="66" width="10" height="12" fill="#0E605F" />
      </g>
      <rect x="188" y="64" width="7" height="98" rx="3.5" fill="#073E3D" />
      <rect x="148" y="132" width="44" height="6" rx="3" fill="#073E3D" />
      <path d="M195 112H236C244 112 250 118 250 126V150H195V112Z" fill="#F5A623" stroke="#073E3D" strokeWidth="2" />
      <path d="M203 112V86C203 82 206 79 210 79H230C234 79 237 82 239 86L244 112" stroke="#073E3D" strokeWidth="3" fill="#E8F6F4" fillOpacity="0.6" />
      <SpinningWheel cx={206} cy={156} r={10} />
      <SpinningWheel cx={240} cy={156} r={8.5} />

      {/* Animated Dispatch Route Arc */}
      <path
        d="M214 52Q308 18 396 58"
        stroke="#0E605F"
        strokeWidth="2.5"
        strokeDasharray="8 8"
        strokeLinecap="round"
        className="animate-tycood-route"
      />

      {/* Road Strip */}
      <rect x="20" y="172" width="440" height="18" rx="9" fill="#073E3D" />
      <g className="animate-tycood-road">
        <line
          x1="-44"
          y1="181"
          x2="524"
          y2="181"
          stroke="#F5A623"
          strokeWidth="3"
          strokeDasharray="18 14"
          strokeLinecap="round"
        />
      </g>

      {/* TYCOOD Dispatch Truck (Right) */}
      <g className="animate-tycood-bob">
        <rect x="266" y="88" width="118" height="62" rx="9" fill="#0E605F" stroke="#073E3D" strokeWidth="2.5" />
        <rect x="280" y="102" width="90" height="12" rx="6" fill="#E8F6F4" />
        <rect x="280" y="122" width="60" height="9" rx="4.5" fill="#F5A623" />

        <path d="M388 98H428C436 98 443 105 446 115L452 130V150H388V98Z" fill="#FFFFFF" stroke="#073E3D" strokeWidth="2.5" />
        <path d="M398 107H426L435 123H398V107Z" fill="#0E605F" />
        <rect x="388" y="132" width="64" height="8" fill="#F5A623" />

        <SpinningWheel cx={294} cy={158} r={10.5} />
        <SpinningWheel cx={358} cy={158} r={10.5} />
        <SpinningWheel cx={426} cy={158} r={10.5} />
      </g>
    </svg>
  );
}
