import svgPaths from "./svg-4i6wk3usvu";

function InitialCircle() {
  return (
    <div className="bg-[#111] content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 size-[48px]" data-name="InitialCircle">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[20px] whitespace-nowrap">E</p>
    </div>
  );
}

function TopSection() {
  return (
    <div className="content-stretch flex items-center justify-between overflow-clip pb-[10px] relative shrink-0 w-full" data-name="TopSection">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[18px] whitespace-nowrap">To: Emma</p>
      <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center px-[10px] py-[6px] relative rounded-[6px] shrink-0" data-name="Delivery Badge">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#fbfbf8] text-[10px] whitespace-nowrap">Upon my passing</p>
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <div aria-hidden className="absolute border-[0.5px] border-[rgba(219,227,233,0.6)] border-dashed inset-0 pointer-events-none" />
    </div>
  );
}

function IconEnvelope() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/envelope">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/envelope">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.p34eb490} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d="M1 4.5L7 8.5L13 4.5" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function SlotEnvelope() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/envelope">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconEnvelope />
    </div>
  );
}

function IconMic() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/mic">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_26_1840)" id="icon/mic">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.pc29d80} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d={svgPaths.p384d780} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.2" />
          <path d="M7 12.5V14" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_26_1840">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SlotMic() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/mic">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconMic />
    </div>
  );
}

function IconCamera() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/camera">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/camera">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.pd34e6f0} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.1" />
          <path d={svgPaths.p3af48bf0} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function SlotCamera() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/camera">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconCamera />
    </div>
  );
}

function Icons() {
  return (
    <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-name="Icons">
      <SlotEnvelope />
      <SlotMic />
      <SlotCamera />
    </div>
  );
}

function BottomSection() {
  return (
    <div className="content-stretch flex items-center justify-between overflow-clip pt-[10px] relative shrink-0 w-full" data-name="BottomSection">
      <Icons />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">Written Oct 12</p>
    </div>
  );
}

function RightCol() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="RightCol">
      <TopSection />
      <Divider />
      <BottomSection />
    </div>
  );
}

function CapsuleToEmma() {
  return (
    <div className="absolute bg-white left-[24px] rounded-[16px] top-[150px] w-[342px]" data-name="Capsule · To: Emma">
      <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <InitialCircle />
        <RightCol />
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function InitialCircle1() {
  return (
    <div className="bg-[#111] content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 size-[48px]" data-name="InitialCircle">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[20px] whitespace-nowrap">L</p>
    </div>
  );
}

function TopSection1() {
  return (
    <div className="content-stretch flex items-center justify-between overflow-clip pb-[10px] relative shrink-0 w-full" data-name="TopSection">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[18px] whitespace-nowrap">To: Leo</p>
      <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center px-[10px] py-[6px] relative rounded-[6px] shrink-0" data-name="Delivery Badge">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#fbfbf8] text-[10px] whitespace-nowrap">Upon my passing</p>
      </div>
    </div>
  );
}

function Divider1() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <div aria-hidden className="absolute border-[0.5px] border-[rgba(219,227,233,0.6)] border-dashed inset-0 pointer-events-none" />
    </div>
  );
}

function IconMic1() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/mic">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_26_1840)" id="icon/mic">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.pc29d80} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d={svgPaths.p384d780} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.2" />
          <path d="M7 12.5V14" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_26_1840">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SlotMic1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/mic">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconMic1 />
    </div>
  );
}

function IconCamera1() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/camera">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/camera">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.pd34e6f0} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.1" />
          <path d={svgPaths.p3af48bf0} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function SlotCamera1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/camera">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconCamera1 />
    </div>
  );
}

function IconEnvelope1() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/envelope">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/envelope">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.p34eb490} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d="M1 4.5L7 8.5L13 4.5" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function SlotEnvelope1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/envelope">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconEnvelope1 />
    </div>
  );
}

function Icons1() {
  return (
    <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-name="Icons">
      <SlotMic1 />
      <SlotCamera1 />
      <SlotEnvelope1 />
    </div>
  );
}

function BottomSection1() {
  return (
    <div className="content-stretch flex items-center justify-between overflow-clip pt-[10px] relative shrink-0 w-full" data-name="BottomSection">
      <Icons1 />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">Written Sep 28</p>
    </div>
  );
}

function RightCol1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="RightCol">
      <TopSection1 />
      <Divider1 />
      <BottomSection1 />
    </div>
  );
}

function CapsuleToLeo() {
  return (
    <div className="absolute bg-white left-[24px] rounded-[16px] top-[264px] w-[342px]" data-name="Capsule · To: Leo">
      <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <InitialCircle1 />
        <RightCol1 />
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function InitialCircle2() {
  return (
    <div className="bg-[#111] content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 size-[48px]" data-name="InitialCircle">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[20px] whitespace-nowrap">F</p>
    </div>
  );
}

function TopSection2() {
  return (
    <div className="content-stretch flex items-center justify-between overflow-clip pb-[10px] relative shrink-0 w-full" data-name="TopSection">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[18px] whitespace-nowrap">To: Family</p>
      <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center px-[10px] py-[6px] relative rounded-[6px] shrink-0" data-name="Delivery Badge">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#fbfbf8] text-[10px] whitespace-nowrap">On my 80th birthday</p>
      </div>
    </div>
  );
}

function Divider2() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <div aria-hidden className="absolute border-[0.5px] border-[rgba(219,227,233,0.6)] border-dashed inset-0 pointer-events-none" />
    </div>
  );
}

function IconCamera2() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/camera">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/camera">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.pd34e6f0} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.1" />
          <path d={svgPaths.p3af48bf0} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function SlotCamera2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/camera">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconCamera2 />
    </div>
  );
}

function IconMic2() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/mic">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_26_1840)" id="icon/mic">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.pc29d80} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d={svgPaths.p384d780} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.2" />
          <path d="M7 12.5V14" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_26_1840">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SlotMic2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/mic">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconMic2 />
    </div>
  );
}

function IconEnvelope2() {
  return (
    <div className="absolute left-[5px] size-[14px] top-[5px]" data-name="icon/envelope">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon/envelope">
          <rect fill="#DBE3E9" height="14" width="14" />
          <path d={svgPaths.p34eb490} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.2" />
          <path d="M1 4.5L7 8.5L13 4.5" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function SlotEnvelope2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Slot/envelope">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[12px] size-[24px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[14px]" data-name="Icon" />
      </div>
      <IconEnvelope2 />
    </div>
  );
}

function Icons2() {
  return (
    <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-name="Icons">
      <SlotCamera2 />
      <SlotMic2 />
      <SlotEnvelope2 />
    </div>
  );
}

function BottomSection2() {
  return (
    <div className="content-stretch flex items-center justify-between overflow-clip pt-[10px] relative shrink-0 w-full" data-name="BottomSection">
      <Icons2 />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">Written Jul 4</p>
    </div>
  );
}

function RightCol2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="RightCol">
      <TopSection2 />
      <Divider2 />
      <BottomSection2 />
    </div>
  );
}

function CapsuleToFamily() {
  return (
    <div className="absolute bg-white left-[24px] rounded-[16px] top-[378px] w-[342px]" data-name="Capsule · To: Family">
      <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <InitialCircle2 />
        <RightCol2 />
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function CreateCapsule() {
  return (
    <div className="absolute h-[52px] left-[24px] rounded-[16px] top-[496px] w-[342px]" data-name="+ Create capsule">
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#4a6fa5] text-[14px] whitespace-nowrap">+ Create capsule</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(74,111,165,0.6)] border-dashed inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Fab() {
  return (
    <div className="absolute bg-[#4a6fa5] content-stretch flex items-center justify-center left-[310px] overflow-clip rounded-[28px] size-[56px] top-[696px]" data-name="FAB">
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#fbfbf8] text-[26px] whitespace-nowrap">+</p>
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
    <div className="opacity-50 relative shrink-0 size-[24px]" data-name="home">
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
    <div className="relative shrink-0 size-[24px]" data-name="legacy">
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

export default function CapsulesList() {
  return (
    <div className="bg-[#fbfbf8] overflow-clip relative rounded-[20px] size-full" data-name="Capsules List">
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.2] left-[24px] text-[#111] text-[32px] top-[60px] w-[342px]">Your capsules</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[24px] not-italic text-[#6b7280] text-[13px] top-[104px] whitespace-nowrap">Sealed stories for the people you love</p>
      <CapsuleToEmma />
      <CapsuleToLeo />
      <CapsuleToFamily />
      <CreateCapsule />
      <Fab />
      <div className="absolute h-[76px] left-0 top-[768px] w-[390px]" data-name="Navigation Bar">
        <Bar />
        <CenterButton />
      </div>
      <div className="absolute content-stretch flex h-[47px] items-start justify-center left-0 top-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
    </div>
  );
}