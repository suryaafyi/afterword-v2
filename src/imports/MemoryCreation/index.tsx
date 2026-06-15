import svgPaths from "./svg-7febssjkel";

function IconClose() {
  return (
    <div className="absolute left-[16px] size-[24px] top-[14px]" data-name="Icon/Close">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon/Close">
          <path d="M18 6L6 18M6 6L18 18" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute h-[52px] left-0 overflow-clip top-[44px] w-[390px]" data-name="Top Bar">
      <IconClose />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[155px] text-[#111] text-[18px] top-[15px] whitespace-nowrap">New memory</p>
      <div className="absolute content-stretch flex items-center justify-center left-[313px] px-[16px] rounded-[28px] top-[17px]" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Save</p>
      </div>
    </div>
  );
}

function IconCamera() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="Icon/Camera">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Icon/Camera">
          <path d={svgPaths.p3545ff00} id="Vector" stroke="var(--stroke-0, #A0A0A0)" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p3e067c40} id="Vector_2" stroke="var(--stroke-0, #A0A0A0)" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function PhotoZone() {
  return (
    <div className="absolute bg-white left-[24px] rounded-[14px] top-[112px] w-[342px]" data-name="Photo Zone">
      <div className="content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <IconCamera />
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[13px] whitespace-nowrap">Add photos or video</p>
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-dashed inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Avatar() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">A</p>
    </div>
  );
}

function Avatar1() {
  return (
    <div className="bg-[#f4845f] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">A</p>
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

function AddPersonChip() {
  return (
    <div className="absolute left-[215px] rounded-[22px] size-[44px] top-[418px]" data-name="Add Person Chip">
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[20px] whitespace-nowrap">+</p>
      </div>
      <div aria-hidden className="absolute border-[1.5px] border-[rgba(107,114,128,0.5)] border-dashed inset-0 pointer-events-none rounded-[22px]" />
    </div>
  );
}

function IconVoiceNote() {
  return (
    <div className="absolute left-[30px] size-[18px] top-[499px]" data-name="Icon/Voice note">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_26_1775)" id="Icon/Voice note">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p290dcc00} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.pc5e4500} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M9 16V18" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M6 18H12" id="Vector_4" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
        </g>
        <defs>
          <clipPath id="clip0_26_1775">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconDate() {
  return (
    <div className="absolute left-[30px] size-[18px] top-[551px]" data-name="Icon/Date">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_26_1769)" id="Icon/Date">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p292c7580} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d="M1 8H17" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d="M5 1V5" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M13 1V5" id="Vector_4" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
        </g>
        <defs>
          <clipPath id="clip0_26_1769">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconAddTag() {
  return (
    <div className="absolute left-[30px] size-[18px] top-[603px]" data-name="Icon/Add tag">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_26_1765)" id="Icon/Add tag">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p173ad1c0} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.4" />
          <path d={svgPaths.pf5a5100} fill="var(--fill-0, #111111)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_26_1765">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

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

function HomeIndicatorArea() {
  return (
    <div className="content-stretch flex h-[34px] items-center justify-center relative shrink-0 w-full" data-name="home-indicator-area">
      <div className="bg-[#4a6fa5] h-[5px] opacity-30 relative rounded-[2.5px] shrink-0 w-[134px]" data-name="home-pill" />
    </div>
  );
}

function BottomToolbarRoot() {
  return (
    <div className="absolute bg-[#fbfbf8] content-stretch flex flex-col items-center left-0 top-[754px] w-[390px]" data-name="bottom-toolbar-root">
      <div className="bg-[#111] content-stretch flex h-[56px] items-center justify-center px-[16px] relative rounded-[28px] shrink-0 w-[342px]" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#fbfbf8] text-[15px] text-center whitespace-nowrap">Save memory</p>
      </div>
      <HomeIndicatorArea />
    </div>
  );
}

export default function MemoryCreation() {
  return (
    <div className="bg-[#fbfbf8] overflow-clip relative rounded-[20px] size-full" data-name="Memory Creation">
      <TopBar />
      <PhotoZone />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[25px] text-[#111] text-[14px] top-[214px] w-[342px]">What made this moment memorable?</p>
      <div className="absolute bg-white content-stretch flex h-[120px] items-center left-[25px] px-[16px] rounded-[14px] top-[244px] w-[342px]" data-name="Input Field">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] min-w-px not-italic relative text-[#6b7280] text-[12px]">​</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[23px] not-italic text-[#6b7280] text-[11px] top-[394px] whitespace-nowrap">Who was there?</p>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[23px] p-[4px] top-[414px]" data-name="Person Avatar">
        <Avatar />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[87px] p-[4px] top-[414px]" data-name="Person Avatar">
        <Avatar1 />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[151px] p-[4px] top-[414px]" data-name="Person Avatar">
        <Avatar2 />
      </div>
      <AddPersonChip />
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-[23px] rounded-[16px] size-[32px] top-[492px]" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconVoiceNote />
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[69px] not-italic text-[#111] text-[13px] top-[499px] whitespace-nowrap">Voice note</p>
      <div className="absolute bg-[#dbe3e9] h-px left-[23px] top-[533px] w-[342px]" data-name="Divider" />
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-[23px] rounded-[16px] size-[32px] top-[544px]" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconDate />
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[69px] not-italic text-[#111] text-[13px] top-[551px] whitespace-nowrap">Date</p>
      <div className="absolute bg-[#dbe3e9] h-px left-[23px] top-[585px] w-[342px]" data-name="Divider" />
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-[23px] rounded-[16px] size-[32px] top-[596px]" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconAddTag />
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[69px] not-italic text-[#111] text-[13px] top-[603px] whitespace-nowrap">Add tag</p>
      <div className="absolute content-stretch flex h-[47px] items-start justify-center left-0 top-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <BottomToolbarRoot />
    </div>
  );
}