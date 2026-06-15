import svgPaths from "./svg-nx8rijygfc";

function IconBack() {
  return (
    <div className="absolute left-[16px] size-[24px] top-[56px]" data-name="Icon/Back">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon/Back">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Envelope() {
  return (
    <div className="absolute h-[80px] left-[135px] top-[270px] w-[120px]" data-name="Envelope">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 80">
        <g id="Envelope" opacity="0.25">
          <path d={svgPaths.p3f09600} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
          <path d="M1 79L60 50" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" />
          <path d="M119 79L60 50" id="Vector_3" stroke="var(--stroke-0, #FBFBF8)" />
          <path d="M1 22L60 50" id="Vector_4" stroke="var(--stroke-0, #FBFBF8)" />
          <path d="M119 22L60 50" id="Vector_5" stroke="var(--stroke-0, #FBFBF8)" />
          <path d="M1 22L60 4L119 22" id="Vector_6" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
          <path d="M6 20L60 8L114 20" id="Vector_7" opacity="0.5" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="0.7" />
        </g>
      </svg>
    </div>
  );
}

function WaxSeal() {
  return (
    <div className="absolute bg-[#4a6fa5] content-stretch flex items-center justify-center left-[184px] overflow-clip rounded-[11px] size-[22px] top-[275px]" data-name="Wax Seal">
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#fbfbf8] text-[11px] whitespace-nowrap">M</p>
    </div>
  );
}

function IconEnvelope() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/envelope">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/envelope">
          <path d={svgPaths.p2d6ed600} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.3" />
          <path d="M1 5L9 11L17 5" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcEnvelope() {
  return (
    <div className="absolute left-[135px] opacity-20 size-[32px] top-[483px]" data-name="IC/envelope">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconEnvelope />
    </div>
  );
}

function IconMic() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/mic">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/mic">
          <path d={svgPaths.p290dcc00} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.3" />
          <path d={svgPaths.p31c2d480} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.3" />
          <path d="M9 15.5V17" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcMic() {
  return (
    <div className="absolute left-[179px] opacity-20 size-[32px] top-[483px]" data-name="IC/mic">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconMic />
    </div>
  );
}

function IconCamera() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/camera">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/camera">
          <path d={svgPaths.p21d37700} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.3" />
          <path d={svgPaths.p3a35e500} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function IcCamera() {
  return (
    <div className="absolute left-[223px] opacity-20 size-[32px] top-[483px]" data-name="IC/camera">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconCamera />
    </div>
  );
}

export default function SealedCapsuleRecipient() {
  return (
    <div className="bg-[#111] overflow-clip relative rounded-[20px] size-full" data-name="Sealed Capsule – Recipient">
      <IconBack />
      <Envelope />
      <WaxSeal />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[195px] text-[#fbfbf8] text-[20px] text-center top-[370px] whitespace-nowrap">For Emma</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195px] not-italic text-[13px] text-[rgba(251,251,248,0.45)] text-center top-[400px] whitespace-nowrap">From Margaret</p>
      <div className="absolute bg-[#4a6fa5] content-stretch flex items-center justify-center left-[121px] px-[10px] py-[6px] rounded-[6px] top-[434px] w-[149px]" data-name="Delivery Badge">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#fbfbf8] text-[10px] whitespace-nowrap">Opens on your wedding day</p>
      </div>
      <IcEnvelope />
      <IcMic />
      <IcCamera />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195px] not-italic text-[#6b7280] text-[12px] text-center top-[523px] whitespace-nowrap">3 things inside</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195px] not-italic text-[13px] text-[rgba(251,251,248,0.3)] text-center top-[564px] whitespace-nowrap">Waiting for the right moment.</p>
    </div>
  );
}