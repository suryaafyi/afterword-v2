import svgPaths from "./svg-jmlaq2bsti";

function Avatar() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">S</p>
    </div>
  );
}

function Labels() {
  return (
    <div className="content-stretch flex flex-col gap-px items-center justify-center overflow-clip relative shrink-0" data-name="Labels">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[12px] whitespace-nowrap">Your legacy</p>
    </div>
  );
}

function Component34Chapters() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0" data-name="34 chapters">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center leading-[1.3] overflow-clip px-[14px] py-[8px] relative rounded-[inherit] size-full whitespace-nowrap">
        <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[#111] text-[20px]">34</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic relative shrink-0 text-[#6b7280] text-[11px]">chapters</p>
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Component127Entries() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0" data-name="127 entries">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center leading-[1.3] overflow-clip px-[14px] py-[8px] relative rounded-[inherit] size-full whitespace-nowrap">
        <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[#111] text-[20px]">127</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic relative shrink-0 text-[#6b7280] text-[11px]">entries</p>
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Component8LovedOnes() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0" data-name="8 loved ones">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center leading-[1.3] overflow-clip px-[14px] py-[8px] relative rounded-[inherit] size-full whitespace-nowrap">
        <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[#111] text-[20px]">8</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic relative shrink-0 text-[#6b7280] text-[11px]">loved ones</p>
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function StatChips() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-name="Stat Chips">
      <Component34Chapters />
      <Component127Entries />
      <Component8LovedOnes />
    </div>
  );
}

function ProfileCard() {
  return (
    <div className="absolute bg-white left-[24px] rounded-[14px] top-[114px] w-[342px]" data-name="Profile Card">
      <div className="content-stretch flex flex-col gap-[14px] items-center justify-center overflow-clip p-[20px] relative rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[6px] items-center justify-center p-[4px] relative shrink-0" data-name="Person Avatar">
          <Avatar />
          <Labels />
        </div>
        <StatChips />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Manage loved ones</p>
    </div>
  );
}

function IconChevronRight() {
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

function ManageLovedOnes() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Manage loved ones">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle />
        <Content />
        <IconChevronRight />
      </div>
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
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Delivery and check-in</p>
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

function DeliveryAndCheckIn() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Delivery and check-in">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle1 />
        <Content1 />
        <IconChevronRight1 />
      </div>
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
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Privacy and security</p>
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

function PrivacyAndSecurity() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Privacy and security">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle2 />
        <Content2 />
        <IconChevronRight2 />
      </div>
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
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Export my vault</p>
    </div>
  );
}

function IconChevronRight3() {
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

function ExportMyVault() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Export my vault">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle3 />
        <Content3 />
        <IconChevronRight3 />
      </div>
    </div>
  );
}

function IconDocument4() {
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

function IconCircle4() {
  return (
    <div className="bg-[#dbe3e9] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-name="Icon Circle">
      <IconDocument4 />
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Preview my vault</p>
    </div>
  );
}

function IconChevronRight4() {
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

function StandardListCard() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <IconCircle4 />
      <Content4 />
      <IconChevronRight4 />
    </div>
  );
}

function PreviewMyVault() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Preview my vault">
      <StandardListCard />
    </div>
  );
}

function IconDocument5() {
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

function IconCircle5() {
  return (
    <div className="bg-[#dbe3e9] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-name="Icon Circle">
      <IconDocument5 />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="Content">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Help and support</p>
    </div>
  );
}

function IconChevronRight5() {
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

function HelpAndSupport() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Help and support">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle5 />
        <Content5 />
        <IconChevronRight5 />
      </div>
    </div>
  );
}

function SettingsList() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[24px] overflow-clip rounded-[14px] top-[326px] w-[342px]" data-name="Settings List">
      <ManageLovedOnes />
      <DeliveryAndCheckIn />
      <PrivacyAndSecurity />
      <ExportMyVault />
      <PreviewMyVault />
      <HelpAndSupport />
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
    <div className="relative shrink-0 size-[24px]" data-name="people">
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

export default function Profile() {
  return (
    <div className="bg-[#fbfbf8] overflow-clip relative rounded-[20px] size-full" data-name="Profile">
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.2] left-[24px] text-[#111] text-[32px] top-[60px] whitespace-nowrap">Profile</p>
      <ProfileCard />
      <SettingsList />
      <div className="absolute h-[76px] left-0 top-[768px] w-[390px]" data-name="Navigation Bar">
        <Bar />
        <CenterButton />
      </div>
    </div>
  );
}