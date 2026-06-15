import svgPaths from "./svg-dp1gx1aswb";

function Left() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Left">
      <div className="flex flex-row items-end justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[4px] items-end justify-center px-[42px] py-[12px] relative size-full">
          <div className="h-[14px] relative shrink-0 w-[35px]" data-name="Time">
            <div className="absolute h-[14px] left-0 top-0 w-[35px]" data-name="9:41">
              <div className="[word-break:break-word] absolute flex flex-col font-['SF_Pro:Semibold',sans-serif] font-[590] inset-0 justify-center leading-[0] overflow-hidden text-[17px] text-center text-ellipsis text-white tracking-[-0.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[14px]">9:41</p>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 size-[14px]" data-name="Location">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[12px] top-1/2" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                <path d={svgPaths.pd277f80} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return <div className="h-full relative shrink-0 w-[160px]" />;
}

function Signal() {
  return (
    <div className="absolute inset-[7.14%_-2.78%_3.57%_0]" data-name="Signal">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 12.5">
        <g id="Signal">
          <path d={svgPaths.p32b81f0} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.pa041880} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p29615c00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.pdcf4a00} fill="var(--fill-0, white)" id="Vector_4" />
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
                  <path d={svgPaths.p33bfc700} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p22fc8780} fill="var(--fill-0, white)" />
                </g>
              </svg>
            </div>
          </div>
          <div className="h-[14px] relative shrink-0 w-[27px]" data-name="Battery">
            <div className="absolute h-[14px] left-0 top-0 w-[27px]" data-name="Exclude">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 14">
                <path d={svgPaths.p380fe600} fill="var(--fill-0, white)" id="Exclude" opacity="0.3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pt-[64px] relative shrink-0 text-center" data-name="Text">
      <p className="font-['Inter:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[20px] text-[rgba(251,251,248,0.3)] w-[310px]">✦</p>
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[24px] w-[310px]">Tell me about a moment that changed who you are.</p>
    </div>
  );
}

function WritingArea() {
  return (
    <div className="h-[100px] relative shrink-0 w-[310px]" data-name="Writing Area">
      <div className="absolute bg-[#4a6fa5] h-[2px] left-0 top-0 w-[310px]" data-name="Rectangle" />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.75] left-0 text-[16px] text-[rgba(251,251,248,0.22)] top-[16px] w-[310px]">Begin your answer…</p>
    </div>
  );
}

function ChevronLeft() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chevron-left">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chevron-left">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[20px] size-[24px] top-[17px]" data-name="Frame">
      <ChevronLeft />
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute h-[52px] left-0 overflow-clip top-[50px] w-[390px]" data-name="Top Bar">
      <Frame />
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[169px] not-italic text-[#fbfbf8] text-[13px] top-[17px] whitespace-nowrap">My Story</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[310px] not-italic text-[#4a6fa5] text-[13px] top-[17px] whitespace-nowrap">Save draft</p>
    </div>
  );
}

function Mic() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mic">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="mic">
          <path d={svgPaths.p26120d00} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function MicButton() {
  return (
    <div className="bg-[#dbe3e9] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[40px]" data-name="mic-button">
      <Mic />
    </div>
  );
}

function ProgressDots() {
  return (
    <div className="h-[10px] relative shrink-0 w-[66px]" data-name="progress-dots">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66 10">
        <g id="progress-dots">
          <circle cx="4" cy="5" fill="var(--fill-0, #DBE3E9)" id="dot-0" r="4" />
          <circle cx="18" cy="5" fill="var(--fill-0, #DBE3E9)" id="dot-1" r="4" />
          <circle cx="33" cy="5" fill="var(--fill-0, #4A6FA5)" id="dot-2" r="5" />
          <circle cx="48" cy="5" fill="var(--fill-0, #DBE3E9)" id="dot-3" r="4" />
          <circle cx="62" cy="5" fill="var(--fill-0, #DBE3E9)" id="dot-4" r="4" />
        </g>
      </svg>
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-right">
          <path d={svgPaths.p2b607f80} id="Vector" stroke="var(--stroke-0, #4A6FA5)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function NextButton() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="next-button">
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Next</p>
      <ArrowRight />
    </div>
  );
}

function ToolbarContent() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="toolbar-content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <MicButton />
          <ProgressDots />
          <NextButton />
        </div>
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
    <div className="absolute bg-[#fbfbf8] content-stretch flex flex-col items-start left-0 top-[754px] w-[390px]" data-name="bottom-toolbar-root">
      <div className="h-0 relative shrink-0 w-full" data-name="toolbar-divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 390 1">
            <line id="toolbar-divider" stroke="var(--stroke-0, #EDE8DC)" x2="390" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <ToolbarContent />
      <HomeIndicatorArea />
    </div>
  );
}

export default function AiStoryInterviewer() {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[64px] items-center overflow-clip relative rounded-[20px] size-full" data-name="AI Story Interviewer">
      <div className="content-stretch flex h-[47px] items-start justify-center relative shrink-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame1 />
        <Right />
      </div>
      <div className="absolute h-[3px] left-0 overflow-clip top-[47px] w-[390px]" data-name="Progress Bar">
        <div className="absolute bg-[#dbe3e9] h-[3px] left-0 top-0 w-[390px]" data-name="Background" />
        <div className="absolute bg-[#4a6fa5] h-[3px] left-0 top-0 w-[195px]" data-name="Foreground" />
      </div>
      <Text />
      <WritingArea />
      <TopBar />
      <BottomToolbarRoot />
    </div>
  );
}