import svgPaths from "./svg-w5x81217gn";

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

function IconClose() {
  return (
    <div className="absolute left-[16px] size-[22px] top-[15px]" data-name="Icon/Close">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Icon/Close">
          <path d="M17 5L5 17M5 5L17 17" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function TopBar() {
  return (
    <div className="h-[52px] overflow-clip relative shrink-0 w-[390px]" data-name="Top Bar">
      <IconClose />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[157px] text-[#111] text-[18px] top-[15px] whitespace-nowrap">Add account</p>
      <div className="absolute content-stretch flex items-center justify-center left-[313px] px-[16px] rounded-[28px] top-[17px]" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Save</p>
      </div>
    </div>
  );
}

function Head() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Head">
      <div className="content-stretch flex h-[47px] items-start justify-center relative shrink-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <TopBar />
    </div>
  );
}

function TrailingIcon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="trailing-icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="trailing-icon">
          <path d="M4 8.5L10 14.5L16 8.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" />
        </g>
      </svg>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Content">
      <div className="bg-white content-stretch flex h-[56px] items-center px-[16px] relative rounded-[14px] shrink-0 w-[342px]" data-name="Input Field">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] min-w-px not-italic relative text-[#6b7280] text-[12px]">Institution name</p>
      </div>
      <div className="bg-white content-stretch flex gap-[8px] h-[56px] items-center px-[16px] relative rounded-[14px] shrink-0 w-[342px]" data-name="Input Field">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] min-w-px not-italic relative text-[#6b7280] text-[12px]">Account type</p>
        <TrailingIcon />
      </div>
      <div className="bg-white content-stretch flex h-[56px] items-center px-[16px] relative rounded-[14px] shrink-0 w-[137px]" data-name="Input Field">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] min-w-px not-italic relative text-[#6b7280] text-[12px]">Last 4 digits</p>
      </div>
      <div className="bg-white content-stretch flex h-[88px] items-center px-[16px] relative rounded-[14px] shrink-0 w-[342px]" data-name="Input Field">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] min-w-px not-italic relative text-[#6b7280] text-[12px]">Access notes</p>
      </div>
    </div>
  );
}

function IconChevron() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon/Chevron">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon/Chevron">
          <path d="M6 12L10 8L6 4" id="Vector" stroke="var(--stroke-0, #4A6FA5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

function StoryRow() {
  return (
    <div className="relative shrink-0 w-full" data-name="Story Row">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[6px] items-center px-[24px] relative size-full">
          <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#4a6fa5] text-[14px] whitespace-nowrap">The story behind this</p>
          <IconChevron />
        </div>
      </div>
    </div>
  );
}

function IconMic() {
  return (
    <div className="absolute left-[9px] size-[22px] top-[9px]" data-name="icon/mic">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g clipPath="url(#clip0_45_5687)" id="icon/mic">
          <rect fill="#F4845F" height="22" width="22" />
          <path d={svgPaths.p11854a00} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.6" />
          <path d={svgPaths.p1de1bd00} id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.6" />
          <path d="M11 20V22" id="Vector_3" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.6" />
          <path d="M7.5 22H14.5" id="Vector_4" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_5687">
            <rect fill="white" height="22" width="22" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function MicIcon() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="MicIcon">
      <div className="absolute bg-[#f4845f] content-stretch flex items-center justify-center left-0 rounded-[20px] size-[40px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[22px]" data-name="Icon" />
      </div>
      <IconMic />
    </div>
  );
}

function VoiceText() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Helvetica_Neue:Regular',sans-serif] gap-[2px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="VoiceText">
      <p className="leading-[1.4] relative shrink-0 text-[#111] text-[13px]">Attach voice note</p>
      <p className="leading-[1.3] relative shrink-0 text-[11px] text-[rgba(107,114,128,0.5)]">No recording yet</p>
    </div>
  );
}

function VoiceNoteRow() {
  return (
    <div className="content-stretch flex gap-[14px] h-[48px] items-center overflow-clip relative shrink-0 w-[342px]" data-name="Voice Note Row">
      <MicIcon />
      <VoiceText />
    </div>
  );
}

function Story() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="Story">
      <StoryRow />
      <VoiceNoteRow />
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
        <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#fbfbf8] text-[15px] text-center whitespace-nowrap">Save</p>
      </div>
      <HomeIndicatorArea />
    </div>
  );
}

export default function AddItemForm() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col gap-[33px] items-center overflow-clip relative rounded-[20px] size-full" data-name="Add Item Form">
      <Head />
      <Content />
      <Story />
      <BottomToolbarRoot />
    </div>
  );
}