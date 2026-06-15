import svgPaths from "./svg-oy5o4qcsfw";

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

function IconBack() {
  return (
    <div className="absolute left-[16px] size-[24px] top-[14px]" data-name="Icon/Back">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon/Chevron Left">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function TopBar() {
  return (
    <div className="h-[52px] overflow-clip relative shrink-0 w-[390px]" data-name="Top Bar">
      <IconBack />
    </div>
  );
}

function Status() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Status">
      <div className="content-stretch flex h-[47px] items-start justify-center relative shrink-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <TopBar />
    </div>
  );
}

function Title() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[342px]" data-name="Title">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[18px] w-full">{`Emma's package`}</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[13px] w-full">A curated collection of memories for Emma.</p>
    </div>
  );
}

function Edit() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="edit">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="edit">
          <path d={svgPaths.p374f8480} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function MsgHeader() {
  return (
    <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Msg Header">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Message to Emma</p>
      <Edit />
    </div>
  );
}

function IconMic() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="icon/mic">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_56_6871)" id="icon/mic">
          <rect fill="#F4845F" height="16" width="16" />
          <path d={svgPaths.p152f1280} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
          <path d={svgPaths.p152ad700} id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.3" />
          <path d="M8 14V16" id="Vector_3" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.3" />
        </g>
        <defs>
          <clipPath id="clip0_56_6871">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function MicSlot() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="MicSlot">
      <div className="absolute bg-[#f4845f] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconMic />
    </div>
  );
}

function VnRow() {
  return (
    <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-name="VN Row">
      <MicSlot />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[13px] whitespace-nowrap">Voice note added · 1:47</p>
    </div>
  );
}

function MessageCard() {
  return (
    <div className="bg-white relative rounded-[14px] shrink-0 w-[342px]" data-name="Message Card">
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[14px] relative rounded-[inherit] size-full">
        <MsgHeader />
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[14px] text-[rgba(107,114,128,0.75)] w-[314px]">{`"Emma, there is so much I want you to know about where you came from…"`}</p>
        <VnRow />
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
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

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Memories</p>
    </div>
  );
}

function Knob() {
  return <div className="absolute bg-white left-[21px] rounded-[10px] size-[20px] top-[3px]" data-name="Knob" />;
}

function ToggleOn() {
  return (
    <div className="bg-[#4a6fa5] h-[26px] overflow-clip relative rounded-[13px] shrink-0 w-[44px]" data-name="Toggle/On">
      <Knob />
    </div>
  );
}

function StandardListCard() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] h-[64px] items-center p-[14px] relative rounded-[14px] shrink-0 w-[342px]" data-name="Standard List Card">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <IconCircle />
      <Content />
      <ToggleOn />
    </div>
  );
}

function ToggleMemories() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Toggle: Memories">
      <StandardListCard />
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

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Stories</p>
    </div>
  );
}

function Knob1() {
  return <div className="absolute bg-white left-[21px] rounded-[10px] size-[20px] top-[3px]" data-name="Knob" />;
}

function ToggleOn1() {
  return (
    <div className="bg-[#4a6fa5] h-[26px] overflow-clip relative rounded-[13px] shrink-0 w-[44px]" data-name="Toggle/On">
      <Knob1 />
    </div>
  );
}

function StandardListCard1() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] h-[64px] items-center p-[14px] relative rounded-[14px] shrink-0 w-[342px]" data-name="Standard List Card">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <IconCircle1 />
      <Content1 />
      <ToggleOn1 />
    </div>
  );
}

function ToggleStories() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Toggle: Stories">
      <StandardListCard1 />
    </div>
  );
}

function IconDocument2() {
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

function IconCircle2() {
  return (
    <div className="bg-[#dbe3e9] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-name="Icon Circle">
      <IconDocument2 />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Financial overview</p>
    </div>
  );
}

function Knob2() {
  return <div className="absolute bg-white left-[3px] rounded-[10px] size-[20px] top-[3px]" data-name="Knob" />;
}

function ToggleOff() {
  return (
    <div className="bg-[#dbe3e9] h-[26px] overflow-clip relative rounded-[13px] shrink-0 w-[44px]" data-name="Toggle/Off">
      <Knob2 />
    </div>
  );
}

function StandardListCard2() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] h-[64px] items-center p-[14px] relative rounded-[14px] shrink-0 w-[342px]" data-name="Standard List Card">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <IconCircle2 />
      <Content2 />
      <ToggleOff />
    </div>
  );
}

function ToggleFinancialOverview() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Toggle: Financial overview">
      <StandardListCard2 />
    </div>
  );
}

function IconDocument3() {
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

function IconCircle3() {
  return (
    <div className="bg-[#dbe3e9] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-name="Icon Circle">
      <IconDocument3 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Legal docs</p>
    </div>
  );
}

function Knob3() {
  return <div className="absolute bg-white left-[3px] rounded-[10px] size-[20px] top-[3px]" data-name="Knob" />;
}

function ToggleOff1() {
  return (
    <div className="bg-[#dbe3e9] h-[26px] overflow-clip relative rounded-[13px] shrink-0 w-[44px]" data-name="Toggle/Off">
      <Knob3 />
    </div>
  );
}

function StandardListCard3() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] h-[64px] items-center p-[14px] relative rounded-[14px] shrink-0 w-[342px]" data-name="Standard List Card">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <IconCircle3 />
      <Content3 />
      <ToggleOff1 />
    </div>
  );
}

function ToggleLegalDocs() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Toggle: Legal docs">
      <StandardListCard3 />
    </div>
  );
}

function Cards() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[342px]" data-name="Cards">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[20px] w-full">Shared content</p>
      <ToggleMemories />
      <ToggleStories />
      <ToggleFinancialOverview />
      <ToggleLegalDocs />
    </div>
  );
}

function IconCapsule() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="icon/capsule">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/capsule">
          <path d={svgPaths.p38229e00} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d="M7 4V10" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function CapContent() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-name="CapContent">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px]">Christmas morning, 2019</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[11px]">Upon my passing</p>
    </div>
  );
}

function CapsuleRow() {
  return (
    <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-name="Capsule Row">
      <IconCapsule />
      <CapContent />
    </div>
  );
}

function Capsules() {
  return (
    <div className="relative shrink-0 w-full" data-name="Capsules">
      <div className="content-stretch flex flex-col gap-[10px] items-start px-[24px] relative size-full">
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[20px] w-full">Capsules</p>
        <CapsuleRow />
      </div>
    </div>
  );
}

function HomeIndicatorArea() {
  return (
    <div className="content-stretch flex h-[34px] items-center justify-center relative shrink-0 w-full" data-name="home-indicator-area">
      <div className="bg-[#4a6fa5] h-[5px] opacity-30 relative rounded-[2.5px] shrink-0 w-[134px]" data-name="home-pill" />
    </div>
  );
}

function BottomToolbarRoot() {
  return (
    <div className="absolute bg-[#fbfbf8] content-stretch flex flex-col items-center left-0 top-[762px] w-[390px]" data-name="bottom-toolbar-root">
      <div className="bg-[#111] content-stretch flex h-[48px] items-center justify-center px-[16px] relative rounded-[28px] shrink-0 w-[342px]" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#fbfbf8] text-[15px] text-center whitespace-nowrap">Save Package</p>
      </div>
      <HomeIndicatorArea />
    </div>
  );
}

export default function CarePackageBuilderEmma() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col gap-[15px] items-center overflow-clip pb-[45px] relative rounded-[20px] size-full" data-name="Care Package Builder – Emma">
      <Status />
      <Title />
      <MessageCard />
      <Cards />
      <Capsules />
      <BottomToolbarRoot />
    </div>
  );
}