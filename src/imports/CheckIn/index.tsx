import svgPaths from "./svg-08gkent2t6";

function IconBack() {
  return (
    <div className="absolute left-[16px] size-[24px] top-[56px]" data-name="Icon/Back">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon/Chevron Left">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconCheck() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="icon/check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="icon/check">
          <path d="M7 18L15 27L29 10" id="Vector" stroke="var(--stroke-0, #E1E5AC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" />
        </g>
      </svg>
    </div>
  );
}

function CheckInCircle() {
  return (
    <div className="absolute bg-[#4a6fa5] content-stretch flex items-center justify-center left-[151px] overflow-clip rounded-[44px] size-[88px] top-[309px]" data-name="Check-in Circle">
      <IconCheck />
    </div>
  );
}

function IconDoc() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="icon/doc">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/doc">
          <path d={svgPaths.p27da8100} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d="M12 2V6H16" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d="M5 9H12" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Content() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-name="Content">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px]">{`While you're here`}</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[11px]">Check your story is up to date</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[11px]">Review what your loved ones receive</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[11px]">Add a new memory</p>
    </div>
  );
}

function IconChevronRight() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="icon/chevron-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/chevron-right">
          <path d="M5 11L9 7L5 3" id="Vector" opacity="0.35" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function StandardListCardSuggestion() {
  return (
    <div className="absolute bg-white h-[104px] left-[24px] rounded-[14px] top-[522px] w-[342px]" data-name="Standard List Card suggestion">
      <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <IconDoc />
        <Content />
        <IconChevronRight />
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

export default function CheckIn() {
  return (
    <div className="bg-[#fbfbf8] overflow-clip relative rounded-[20px] size-full" data-name="Check-in">
      <IconBack />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[195.5px] text-[#111] text-[24px] text-center top-[222px] whitespace-nowrap">Good to see you.</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195.5px] not-italic text-[#6b7280] text-[13px] text-center top-[259px] whitespace-nowrap">Thursday, June 12</p>
      <CheckInCircle />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[195.5px] text-[#111] text-[20px] text-center top-[413px] whitespace-nowrap">{`I'm here`}</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195.5px] not-italic text-[#6b7280] text-[13px] text-center top-[443px] whitespace-nowrap">Tap to check in</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195.5px] not-italic text-[#6b7280] text-[12px] text-center top-[485px] whitespace-nowrap">Last checked in 28 days ago · Due in 2 days</p>
      <StandardListCardSuggestion />
    </div>
  );
}