import svgPaths from "./svg-5i1hll6d0i";

function IconHome() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon-Home">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-Home">
          <path d={svgPaths.pf5d6c00} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
          <path d="M13.5 12H6.5V19H13.5V12Z" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function TabHome() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative shrink-0 w-[97px]" data-name="Tab/Home">
      <IconHome />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#fbfbf8] text-[10px] whitespace-nowrap">Home</p>
    </div>
  );
}

function IconStories() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon-Stories">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-Stories">
          <path d={svgPaths.p20ecd800} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.3" />
          <path d="M6 9H14" id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.2" />
          <path d="M6 12H11" id="Vector_3" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function TabStories() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative shrink-0 w-[97px]" data-name="Tab/Stories">
      <IconStories />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">Stories</p>
    </div>
  );
}

function IconMemories() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon-Memories">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-Memories">
          <path d={svgPaths.p3ed85a00} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.3" />
          <path d={svgPaths.p24354e80} id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.2" />
          <path d={svgPaths.p2fefd300} id="Vector_3" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function TabMemories() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative shrink-0 w-[97px]" data-name="Tab/Memories">
      <IconMemories />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">Memories</p>
    </div>
  );
}

function IconCapsules() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon-Capsules">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-Capsules">
          <path d={svgPaths.p364b1c40} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.3" />
          <path d="M10 7V13" id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function TabCapsules() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative shrink-0 w-[99px]" data-name="Tab/Capsules">
      <IconCapsules />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">Capsules</p>
    </div>
  );
}

function RecipientNav() {
  return (
    <div className="absolute bg-[#111] content-stretch flex h-[56px] items-center justify-between left-0 overflow-clip pt-[4px] top-[788px] w-[390px]" data-name="Recipient Nav">
      <TabHome />
      <TabStories />
      <TabMemories />
      <TabCapsules />
    </div>
  );
}

function Spacer() {
  return <div className="h-[4px] relative shrink-0 w-px" data-name="Spacer" />;
}

function Spacer1() {
  return <div className="h-[14px] relative shrink-0 w-px" data-name="Spacer" />;
}

function Spacer2() {
  return <div className="h-[14px] relative shrink-0 w-px" data-name="Spacer" />;
}

function Spacer3() {
  return <div className="h-[14px] relative shrink-0 w-px" data-name="Spacer" />;
}

function IconStop() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="icon-stop">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon-stop">
          <path d={svgPaths.p1a3ab00} fill="var(--fill-0, #FBFBF8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PlayButton() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-name="Play Button">
      <IconStop />
    </div>
  );
}

function Waveform() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[3px] items-center justify-center min-w-px overflow-clip relative" data-name="Waveform">
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[3px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[5px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[8px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[4px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[6px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[9px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[3px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[7px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[5px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[4px]" data-name="Bar" />
    </div>
  );
}

function Spacer4() {
  return <div className="h-[10px] relative shrink-0 w-px" data-name="Spacer" />;
}

function BtnRow() {
  return (
    <div className="content-stretch flex h-[18px] items-start justify-end overflow-clip relative shrink-0 w-full" data-name="Btn Row">
      <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[28px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Read full letter →</p>
      </div>
    </div>
  );
}

function LetterCard() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[24px] overflow-clip p-[20px] rounded-[16px] top-[114px] w-[342px]" data-name="Letter Card">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">A letter for you</p>
      <Spacer />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[20px] whitespace-nowrap">From Margaret</p>
      <Spacer1 />
      <div className="bg-[#dbe3e9] h-px relative shrink-0 w-full" data-name="Divider" />
      <Spacer2 />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] min-w-full relative shrink-0 text-[#111] text-[14px] w-[min-content]">There are things I have always wanted to say to you — things I have carried quietly for many years. I am so glad you are finally reading these words today.</p>
      <Spacer3 />
      <div className="bg-white h-[56px] relative rounded-[14px] shrink-0 w-full" data-name="Voice Note Player">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[14px] py-[10px] relative size-full">
            <PlayButton />
            <Waveform />
            <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">0:32</p>
          </div>
        </div>
      </div>
      <Spacer4 />
      <BtnRow />
    </div>
  );
}

function Content() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[18px]">My Story</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-65 relative shrink-0 text-[11px]">24 entries</p>
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="arrow-right" opacity="0.4">
          <path d="M2 9H15M10 13L15 9L10 5" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Content1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#111] whitespace-nowrap" data-name="content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[18px]">Memories</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-65 relative shrink-0 text-[11px]">18 entries</p>
    </div>
  );
}

function ArrowRight1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="arrow-right" opacity="0.4">
          <path d="M2 9H15M10 13L15 9L10 5" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Content2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[18px]">Letters to Loved Ones</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-65 relative shrink-0 text-[11px]">7 entries</p>
    </div>
  );
}

function ArrowRight2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="arrow-right" opacity="0.4">
          <path d="M2 9H15M10 13L15 9L10 5" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function RecipientHomePostUnlock() {
  return (
    <div className="absolute bg-[#111] h-[844px] left-0 overflow-clip rounded-[20px] top-[44px] w-[390px]" data-name="Recipient Home – Post-Unlock">
      <RecipientNav />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[195px] text-[18px] text-[rgba(251,251,248,0.4)] text-center top-[52px] whitespace-nowrap">Afterword</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195px] not-italic text-[12px] text-[rgba(251,251,248,0.3)] text-center top-[79px] whitespace-nowrap">From Margaret, for you</p>
      <LetterCard />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[24px] text-[20px] text-[rgba(251,251,248,0.7)] top-[421px] w-[342px]">Everything Margaret left for you</p>
      <div className="absolute bg-[#4a6fa5] content-stretch flex gap-[8px] h-[72px] items-center left-[24px] px-[16px] rounded-[16px] top-[459px] w-[342px]" data-name="Chapter Card / Full">
        <Content />
        <ArrowRight />
      </div>
      <div className="absolute bg-[#e1e5ac] content-stretch flex gap-[8px] h-[72px] items-center left-[24px] px-[16px] rounded-[16px] top-[541px] w-[342px]" data-name="Chapter Card / Full">
        <Content1 />
        <ArrowRight1 />
      </div>
      <div className="absolute bg-[#f4845f] content-stretch flex gap-[8px] h-[72px] items-center left-[24px] px-[16px] rounded-[16px] top-[623px] w-[342px]" data-name="Chapter Card / Full">
        <Content2 />
        <ArrowRight2 />
      </div>
    </div>
  );
}

function IconEye() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="icon/eye">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon/eye">
          <path d={svgPaths.p2864c880} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d={svgPaths.p3dca4a80} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Left() {
  return (
    <div className="content-stretch flex gap-[7px] items-center overflow-clip relative shrink-0" data-name="Left">
      <IconEye />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Previewing as Emma</p>
    </div>
  );
}

function PreviewBanner() {
  return (
    <div className="absolute bg-[#e1e5ac] content-stretch flex h-[44px] items-center justify-between left-0 overflow-clip pl-[16px] pr-[12px] top-0 w-[390px]" data-name="Preview Banner">
      <Left />
      <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[28px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#f4845f] text-[13px] whitespace-nowrap">Exit</p>
      </div>
    </div>
  );
}

export default function PreviewModeEmma() {
  return (
    <div className="bg-[#111] overflow-clip relative rounded-[20px] size-full" data-name="Preview Mode – Emma">
      <RecipientHomePostUnlock />
      <PreviewBanner />
    </div>
  );
}