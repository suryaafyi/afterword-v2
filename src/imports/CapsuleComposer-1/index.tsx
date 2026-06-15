import svgPaths from "./svg-ho12aye4ka";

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

function Frame() {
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

function IconClose() {
  return (
    <div className="absolute left-[16px] size-[22px] top-[15px]" data-name="Icon/Close">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Icon/Close">
          <path d="M17 5L5 17M5 5L17 17" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function TopBar() {
  return (
    <div className="h-[52px] overflow-clip relative shrink-0 w-[390px]" data-name="Top Bar">
      <IconClose />
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[157px] not-italic text-[#fbfbf8] text-[13px] top-[17px] whitespace-nowrap">New capsule</p>
    </div>
  );
}

function Chevron() {
  return (
    <div className="absolute left-[358px] size-[16px] top-[18px]" data-name="chevron">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="chevron">
          <path d="M6 12L10 8L6 4" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

function Row() {
  return (
    <div className="h-[52px] overflow-clip relative shrink-0 w-[390px]" data-name="Row 1">
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[24px] not-italic text-[#fbfbf8] text-[13px] top-[17px] whitespace-nowrap">For:</p>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[312px] text-[#fbfbf8] text-[18px] top-[15px] whitespace-nowrap">Emma</p>
      <Chevron />
    </div>
  );
}

function Chevron1() {
  return (
    <div className="absolute left-[358px] size-[16px] top-[18px]" data-name="chevron">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="chevron">
          <path d="M6 12L10 8L6 4" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

function Row1() {
  return (
    <div className="h-[52px] overflow-clip relative shrink-0 w-[390px]" data-name="Row 2">
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[24px] not-italic text-[#fbfbf8] text-[13px] top-[17px] whitespace-nowrap">Open when:</p>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[272px] text-[#4a6fa5] text-[14px] top-[15px] whitespace-nowrap">Upon my passing</p>
      <Chevron1 />
    </div>
  );
}

function IconPhoto() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/photo14">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/photo14">
          <rect fill="#767A7D" height="14" width="14" />
          <path d={svgPaths.p31be6600} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.2" />
          <path d={svgPaths.p302fcf00} id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.1" />
          <path d={svgPaths.p30712a40} id="Vector_3" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function SlotPhoto() {
  return (
    <div className="absolute left-[350px] size-[24px] top-[14px]" data-name="Slot/photo14">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 opacity-50 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconPhoto />
    </div>
  );
}

function IconMic() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/mic14">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_26_1900)" id="icon/mic14">
          <rect fill="#767A7D" height="14" width="14" />
          <path d={svgPaths.pc29d80} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.2" />
          <path d={svgPaths.p384d780} id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.2" />
          <path d="M7 12.5V14" id="Vector_3" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_26_1900">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SlotMic() {
  return (
    <div className="absolute left-[318px] size-[24px] top-[14px]" data-name="Slot/mic14">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 opacity-50 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconMic />
    </div>
  );
}

function IconEnvelope() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/envelope">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/envelope">
          <rect fill="#767A7D" height="14" width="14" />
          <path d={svgPaths.p34eb490} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.2" />
          <path d="M1 4.5L7 8.5L13 4.5" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function SlotEnvelope() {
  return (
    <div className="absolute left-[286px] size-[24px] top-[14px]" data-name="Slot/envelope">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 opacity-50 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconEnvelope />
    </div>
  );
}

function Row2() {
  return (
    <div className="h-[52px] overflow-clip relative shrink-0 w-[390px]" data-name="Row 3">
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[24px] not-italic text-[#fbfbf8] text-[13px] top-[17px] whitespace-nowrap">Contains:</p>
      <SlotPhoto />
      <SlotMic />
      <SlotEnvelope />
    </div>
  );
}

function WritingArea() {
  return (
    <div className="h-[410px] relative shrink-0 w-[342px]" data-name="Writing Area">
      <div className="absolute bg-[#4a6fa5] h-[2px] left-0 top-0 w-[342px]" data-name="Top Border" />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.75] left-0 text-[16px] text-[rgba(251,251,248,0.22)] top-[16px] w-[342px]">Write your message to Emma…</p>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[716px] items-center relative shrink-0 w-[390px]" data-name="Content">
      <TopBar />
      <Row />
      <div className="bg-[rgba(251,251,248,0.15)] h-px relative shrink-0 w-[390px]" data-name="Divider" />
      <Row1 />
      <div className="bg-[rgba(251,251,248,0.15)] h-px relative shrink-0 w-[390px]" data-name="Divider" />
      <Row2 />
      <WritingArea />
    </div>
  );
}

function IconMic1() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/mic18">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_26_1890)" id="icon/mic18">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p290dcc00} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p11dee480} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M9 16V18" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M6 18H12" id="Vector_4" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
        </g>
        <defs>
          <clipPath id="clip0_26_1890">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SlotMic1() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Slot/mic18">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconMic1 />
    </div>
  );
}

function IconImage() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/image18">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/image18">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p36b75970} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.pc3ddb00} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d={svgPaths.pb367140} id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function SlotImage() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Slot/image18">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconImage />
    </div>
  );
}

function IconLink() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/link18">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_26_1878)" id="icon/link18">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p3d3b6f84} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
          <path d={svgPaths.p3d163900} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
        </g>
        <defs>
          <clipPath id="clip0_26_1878">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SlotLink() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Slot/link18">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconLink />
    </div>
  );
}

function ToolbarIcons() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Toolbar Icons">
      <SlotMic1 />
      <SlotImage />
      <SlotLink />
    </div>
  );
}

function Contents() {
  return (
    <div className="relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <ToolbarIcons />
          <div className="bg-[#fbfbf8] content-stretch flex h-[48px] items-center justify-center px-[16px] relative rounded-[28px] shrink-0 w-[120px]" data-name="Button">
            <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[15px] text-center whitespace-nowrap">Seal capsule</p>
          </div>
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
    <div className="bg-[#fbfbf8] content-stretch flex flex-col items-start relative shrink-0 w-[390px]" data-name="bottom-toolbar-root">
      <div className="h-0 relative shrink-0 w-full" data-name="toolbar-divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 390 1">
            <line id="toolbar-divider" stroke="var(--stroke-0, #EDE8DC)" x2="390" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Contents />
      <HomeIndicatorArea />
    </div>
  );
}

export default function CapsuleComposer() {
  return (
    <div className="bg-[#111] content-stretch flex flex-col items-center overflow-clip relative rounded-[20px] size-full" data-name="Capsule Composer">
      <div className="content-stretch flex h-[47px] items-start justify-center relative shrink-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <Content />
      <BottomToolbarRoot />
    </div>
  );
}