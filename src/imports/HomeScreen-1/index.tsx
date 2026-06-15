import svgPaths from "./svg-dw2x8wpc6t";

function Left() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Left">
      <div className="flex flex-row items-end justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[4px] items-end justify-center px-[42px] py-[12px] relative size-full">
          <div className="h-[14px] relative shrink-0 w-[35px]" data-name="Time">
            <div className="absolute h-[14px] left-0 top-0 w-[35px]" data-name="9:41">
              <div className="[word-break:break-word] absolute flex flex-col font-['SF_Pro:Semibold',sans-serif] font-[590] inset-0 justify-center leading-[0] overflow-hidden text-[17px] text-black text-center text-ellipsis tracking-[-0.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[14px]">9:41</p>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 size-[14px]" data-name="Location">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[12px] top-1/2" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                <path d={svgPaths.pd277f80} fill="var(--fill-0, black)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return <div className="h-full relative shrink-0 w-[160px]" />;
}

function Signal() {
  return (
    <div className="absolute inset-[7.14%_-2.78%_3.57%_0]" data-name="Signal">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 12.5">
        <g id="Signal">
          <path d={svgPaths.p32b81f0} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.pa041880} fill="var(--fill-0, black)" id="Vector_2" />
          <path d={svgPaths.p29615c00} fill="var(--fill-0, black)" id="Vector_3" />
          <path d={svgPaths.pdcf4a00} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Right() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Right">
      <div className="flex flex-row items-end justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-end justify-center px-[28px] py-[12px] relative size-full">
          <div className="h-[14px] relative shrink-0 w-[18px]" data-name="Network">
            <Signal />
          </div>
          <div className="h-[14px] relative shrink-0 w-[18px]" data-name="Data">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[10.343px] left-[calc(50%-0.33px)] top-[calc(50%+0.17px)] w-[17.332px]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3323 10.3428">
                <g id="Vector">
                  <path d={svgPaths.p33bfc700} fill="var(--fill-0, black)" />
                  <path d={svgPaths.p22fc8780} fill="var(--fill-0, black)" />
                </g>
              </svg>
            </div>
          </div>
          <div className="h-[14px] relative shrink-0 w-[27px]" data-name="Battery">
            <div className="absolute h-[14px] left-0 top-0 w-[27px]" data-name="Exclude">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 14">
                <path d={svgPaths.p380fe600} fill="var(--fill-0, black)" id="Exclude" opacity="0.3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Greeting() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[3px] items-start left-[24px] overflow-clip top-[67px] whitespace-nowrap" data-name="Greeting">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[20px]">Good morning, Surya.</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[13px]">Thursday, October 24th</p>
    </div>
  );
}

function BellIcon() {
  return (
    <div className="absolute left-[344px] size-[22px] top-[80px]" data-name="Bell Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Bell Icon">
          <path d={svgPaths.p34370240} fill="var(--fill-0, #1C1C1E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function StatsCards() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex items-center justify-between leading-[1.3] left-[24px] top-[286px] w-[342px] whitespace-nowrap" data-name="Stats Cards">
      <div className="bg-[#e1e5ac] content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[16px] shrink-0 text-[#111] w-[163px]" data-name="Stat / Memories">
        <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[44px]">12</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-55 relative shrink-0 text-[11px]">Memories</p>
      </div>
      <div className="bg-[#f4845f] content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[16px] shrink-0 text-[#fbfbf8] w-[163px]" data-name="Stat / Loved Ones">
        <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[44px]">8</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-55 relative shrink-0 text-[11px]">Loved Ones</p>
      </div>
    </div>
  );
}

function IconSparkle() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="icon-sparkle">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon-sparkle">
          <path d={svgPaths.p84d8af0} fill="var(--fill-0, #FBFBF8)" id="Vector" />
          <path d={svgPaths.p5fd90c0} fill="var(--fill-0, #FBFBF8)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Content() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="Content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[15px]">Record a message for Avantika</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-45 relative shrink-0 text-[11px]">{`Avantika doesn't have a personal message yet`}</p>
    </div>
  );
}

function IconChevronRight() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="icon-chevron-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon-chevron-right">
          <path d="M5.5 3L9.5 7L5.5 11" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Avatar() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">N</p>
    </div>
  );
}

function Labels() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-center justify-center not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Labels">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] relative shrink-0 text-[#111] text-[12px]">Nithyashri</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[10px]">Daughter</p>
    </div>
  );
}

function Avatar1() {
  return (
    <div className="bg-[#f4845f] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">D</p>
    </div>
  );
}

function Labels1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-center justify-center not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Labels">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] relative shrink-0 text-[#111] text-[12px]">Deepak</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[10px]">Brother</p>
    </div>
  );
}

function Avatar2() {
  return (
    <div className="bg-[#6aa6da] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">A</p>
    </div>
  );
}

function Labels2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-center justify-center not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Labels">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] relative shrink-0 text-[#111] text-[12px]">Avantika</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[10px]">Partner</p>
    </div>
  );
}

function Avatar3() {
  return (
    <div className="bg-[#e1e5ac] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[18px] whitespace-nowrap">N</p>
    </div>
  );
}

function Labels3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-center justify-center not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Labels">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] relative shrink-0 text-[#111] text-[12px]">Nithis</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[10px]">Friend</p>
    </div>
  );
}

function IconDocument() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="icon-document">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon-document">
          <path d={svgPaths.p1accb880} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.5" />
          <g id="Vector_2">
            <path d="M6.5 7H11.5Z" fill="var(--fill-0, black)" />
            <path d="M6.5 7H11.5" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
          <g id="Vector_3">
            <path d="M6.5 10H11.5Z" fill="var(--fill-0, black)" />
            <path d="M6.5 10H11.5" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
          <g id="Vector_4">
            <path d="M6.5 13H9.5Z" fill="var(--fill-0, black)" />
            <path d="M6.5 13H9.5" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconCircle() {
  return (
    <div className="bg-[#dbe3e9] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-name="Icon Circle">
      <IconDocument />
    </div>
  );
}

function Content1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-name="Content">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[15px]">My first day at the gallery</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[11px]">Oct 22 · 1,240 words</p>
    </div>
  );
}

function IconChevronRight1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="icon-chevron-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon-chevron-right">
          <path d="M5.5 3L9.5 7L5.5 11" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function IconDocument1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="icon-document">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon-document">
          <path d={svgPaths.p1accb880} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.5" />
          <g id="Vector_2">
            <path d="M6.5 7H11.5Z" fill="var(--fill-0, black)" />
            <path d="M6.5 7H11.5" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
          <g id="Vector_3">
            <path d="M6.5 10H11.5Z" fill="var(--fill-0, black)" />
            <path d="M6.5 10H11.5" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
          <g id="Vector_4">
            <path d="M6.5 13H9.5Z" fill="var(--fill-0, black)" />
            <path d="M6.5 13H9.5" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconCircle1() {
  return (
    <div className="bg-[#dbe3e9] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-name="Icon Circle">
      <IconDocument1 />
    </div>
  );
}

function Content2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-name="Content">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[15px]">A letter to my wife, Avantika</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[11px]">Oct 20 · 840 words</p>
    </div>
  );
}

function IconChevronRight2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="icon-chevron-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon-chevron-right">
          <path d="M5.5 3L9.5 7L5.5 11" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function ScrollContent() {
  return (
    <div className="bg-[#fbfbf8] h-[964px] overflow-clip relative rounded-[20px] shrink-0 w-full" data-name="Scroll Content">
      <div className="absolute content-stretch flex h-[47px] items-start justify-center left-0 top-0 w-[390px]" data-name="Status Bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <Greeting />
      <BellIcon />
      <div className="[word-break:break-word] absolute bg-[#4a6fa5] content-stretch flex flex-col gap-[4px] items-start left-[24px] overflow-clip p-[14px] rounded-[16px] text-[#fbfbf8] top-[134px] w-[342px] whitespace-nowrap" data-name="Stat Card / Hero">
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic opacity-55 relative shrink-0 text-[11px]">chapters</p>
        <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.2] relative shrink-0 text-[64px]">34</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic opacity-55 relative shrink-0 text-[12px]">of your story</p>
      </div>
      <StatsCards />
      <div className="absolute bg-[#111] content-stretch flex gap-[12px] items-center left-[24px] p-[14px] rounded-[16px] top-[393px] w-[342px]" data-name="AI Nudge Card">
        <IconSparkle />
        <Content />
        <IconChevronRight />
      </div>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[24px] text-[#111] text-[20px] top-[482px] whitespace-nowrap">Your chapters</p>
      <div className="[word-break:break-word] absolute bg-[#4a6fa5] content-stretch flex flex-col gap-[4px] h-[60px] items-start left-[24px] overflow-clip px-[10px] py-[8px] rounded-[12px] text-[#fbfbf8] top-[520px] w-[116px] whitespace-nowrap" data-name="Ch/My Story">
        <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[14px]">My Story</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic opacity-65 relative shrink-0 text-[10px]">24 entries</p>
      </div>
      <div className="[word-break:break-word] absolute bg-[#e1e5ac] content-stretch flex flex-col gap-[4px] h-[60px] items-start left-[148px] overflow-clip px-[10px] py-[8px] rounded-[12px] text-[#111] top-[520px] w-[116px] whitespace-nowrap" data-name="Ch/Memories">
        <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[14px]">Memories</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic opacity-65 relative shrink-0 text-[10px]">18 entries</p>
      </div>
      <div className="[word-break:break-word] absolute bg-[#f4845f] content-stretch flex flex-col gap-[4px] h-[60px] items-start left-[272px] overflow-clip px-[10px] py-[8px] rounded-[12px] text-[#fbfbf8] top-[520px] w-[116px] whitespace-nowrap" data-name="Ch/Letters to Loved Ones">
        <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[14px]">Letters to Loved Ones</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic opacity-65 relative shrink-0 text-[10px]">7 entries</p>
      </div>
      <div className="[word-break:break-word] absolute bg-[#6aa6da] content-stretch flex flex-col gap-[4px] h-[60px] items-start left-[396px] overflow-clip px-[10px] py-[8px] rounded-[12px] text-[#fbfbf8] top-[520px] w-[116px] whitespace-nowrap" data-name="Ch/Life Timeline">
        <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[14px]">Life Timeline</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic opacity-65 relative shrink-0 text-[10px]">31 entries</p>
      </div>
      <div className="[word-break:break-word] absolute bg-[#111] content-stretch flex flex-col gap-[4px] h-[60px] items-start left-[520px] overflow-clip px-[10px] py-[8px] rounded-[12px] text-[#fbfbf8] top-[520px] w-[116px] whitespace-nowrap" data-name="Ch/Capsules">
        <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[14px]">Capsules</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic opacity-65 relative shrink-0 text-[10px]">4 entries</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[24px] text-[#111] text-[20px] top-[604px] whitespace-nowrap">Your people</p>
      <div className="absolute content-stretch flex items-center justify-center left-[295px] px-[16px] rounded-[28px] top-[608px]" data-name="See All Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">See all</p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[24px] p-[4px] top-[642px]" data-name="Avatar/Emma">
        <Avatar />
        <Labels />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[96px] p-[4px] top-[642px]" data-name="Avatar/Thomas">
        <Avatar1 />
        <Labels1 />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[169px] p-[4px] top-[642px]" data-name="Avatar/Sarah">
        <Avatar2 />
        <Labels2 />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[241px] p-[4px] top-[642px]" data-name="Avatar/Leo">
        <Avatar3 />
        <Labels3 />
      </div>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[24px] text-[#111] text-[20px] top-[750px] whitespace-nowrap">Recent</p>
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-[24px] p-[14px] rounded-[14px] top-[788px] w-[342px]" data-name="List Card / Gallery">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle />
        <Content1 />
        <IconChevronRight1 />
      </div>
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-[24px] p-[14px] rounded-[14px] top-[860px] w-[342px]" data-name="List Card / Leo">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle1 />
        <Content2 />
        <IconChevronRight2 />
      </div>
    </div>
  );
}

function HomeIcon() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="home-icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="home-icon">
          <path d={svgPaths.p6c50f80} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Home() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="home">
      <HomeIcon />
    </div>
  );
}

function LegacyIcon() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="legacy-icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="legacy-icon">
          <path d={svgPaths.p321de400} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Legacy() {
  return (
    <div className="opacity-50 relative shrink-0 size-[24px]" data-name="legacy">
      <LegacyIcon />
    </div>
  );
}

function CenterPlaceholder() {
  return <div className="relative shrink-0 size-[48px]" data-name="center-placeholder" />;
}

function VaultIcon() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="vault-icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="vault-icon">
          <path d={svgPaths.p26c0200} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Vault() {
  return (
    <div className="opacity-50 relative shrink-0 size-[24px]" data-name="vault">
      <VaultIcon />
    </div>
  );
}

function PeopleIcon() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="people-icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="people-icon">
          <path d={svgPaths.p39af1700} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function People() {
  return (
    <div className="opacity-50 relative shrink-0 size-[24px]" data-name="people">
      <PeopleIcon />
    </div>
  );
}

function Bar() {
  return (
    <div className="absolute bg-[#111] content-stretch flex h-[68px] items-center justify-between left-0 px-[32px] rounded-[20px] top-[8px] w-[390px]" data-name="Bar">
      <Home />
      <Legacy />
      <CenterPlaceholder />
      <Vault />
      <People />
    </div>
  );
}

function PlusIcon() {
  return (
    <div className="absolute left-[13px] size-[22px] top-[13px]" data-name="plus-icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="plus-icon">
          <path d="M11 3V19" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2.2" />
          <path d="M3 11H19" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2.2" />
        </g>
      </svg>
    </div>
  );
}

function CenterButton() {
  return (
    <div className="absolute bg-[#e1e5ac] left-[171px] rounded-[24px] size-[48px] top-[-6px]" data-name="Center Button">
      <PlusIcon />
    </div>
  );
}

export default function HomeScreen() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col items-start relative rounded-[20px] size-full" data-name="Home Screen">
      <ScrollContent />
      <div className="h-[76px] relative shrink-0 w-full" data-name="Navigation Bar">
        <Bar />
        <CenterButton />
      </div>
    </div>
  );
}