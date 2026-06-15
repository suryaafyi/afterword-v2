function ProgressContainer() {
  return (
    <div className="bg-[rgba(0,0,0,0)] content-stretch flex h-[3px] items-start relative shrink-0 w-full" data-name="progress-container">
      <div className="bg-[#4a6fa5] h-[3px] relative shrink-0 w-[312px]" data-name="progress-fill" />
    </div>
  );
}

function StatusBar() {
  return <div className="h-[47px] relative shrink-0 w-[390px]" data-name="Status bar" />;
}

function ChevronLeft() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chevron-left">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chevron-left">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-name="Frame">
      <ChevronLeft />
    </div>
  );
}

function NavBar() {
  return (
    <div className="relative shrink-0 w-full" data-name="nav-bar">
      <div className="content-stretch flex items-start pb-[32px] pl-[24px] pt-[12px] relative size-full">
        <Frame1 />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Frame">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start px-[24px] relative size-full">
        <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.1] min-w-full relative shrink-0 text-[#111] text-[32px] w-[min-content]">How often do you want to add to your story?</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.65] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-[320px]">{`We'll send you a gentle reminder to keep building. Think of it as a standing invitation to preserve something new.`}</p>
      </div>
    </div>
  );
}

function Card30Days() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[4px] h-[88px] items-center justify-center relative rounded-[16px] shrink-0 w-[163px]" data-name="card-30-days">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#111] text-[24px] text-center whitespace-nowrap">30 days</p>
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center whitespace-nowrap">Dedicated</p>
    </div>
  );
}

function Card60Days() {
  return (
    <div className="bg-[#e1e5ac] content-stretch flex flex-col gap-[4px] h-[88px] items-center justify-center relative rounded-[16px] shrink-0 w-[163px]" data-name="card-60-days">
      <div aria-hidden className="absolute border-2 border-[#111] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#111] text-[24px] text-center whitespace-nowrap">60 days</p>
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center whitespace-nowrap">Regular</p>
    </div>
  );
}

function GridRow() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="grid-row-1">
      <Card30Days />
      <Card60Days />
    </div>
  );
}

function Card90Days() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[4px] h-[88px] items-center justify-center relative rounded-[16px] shrink-0 w-[163px]" data-name="card-90-days">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#111] text-[22px] text-center whitespace-nowrap">90 days</p>
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center whitespace-nowrap">Occasional</p>
    </div>
  );
}

function Card6Months() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[4px] h-[88px] items-center justify-center relative rounded-[16px] shrink-0 w-[163px]" data-name="card-6-months">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#111] text-[22px] text-center whitespace-nowrap">6 months</p>
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center whitespace-nowrap">When inspired</p>
    </div>
  );
}

function GridRow1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="grid-row-2">
      <Card90Days />
      <Card6Months />
    </div>
  );
}

function GridContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="grid-container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pt-[32px] px-[24px] relative size-full">
          <GridRow />
          <GridRow1 />
        </div>
      </div>
    </div>
  );
}

function InfoCard() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[14px]" data-name="info-card">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative size-full">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.65] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-full">{`You'll always get a heads-up first. Your trusted person only hears from us if we genuinely can't reach you.`}</p>
      </div>
    </div>
  );
}

function InfoCardContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="info-card-container">
      <div className="content-stretch flex items-start pt-[16px] px-[24px] relative size-full">
        <InfoCard />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Frame">
      <NavBar />
      <Frame2 />
      <GridContainer />
      <InfoCardContainer />
    </div>
  );
}

function PrimaryCta() {
  return (
    <div className="bg-[#111] content-stretch flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" data-name="primary-cta">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#fbfbf8] text-[16px] whitespace-nowrap">Continue</p>
    </div>
  );
}

function FooterSafeArea() {
  return (
    <div className="relative shrink-0 w-full" data-name="footer-safe-area">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[34px] px-[24px] relative size-full">
          <PrimaryCta />
        </div>
      </div>
    </div>
  );
}

function ScrollableContent() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px relative w-full" data-name="scrollable-content">
      <Frame />
      <FooterSafeArea />
    </div>
  );
}

export default function CheckinFrequencyScreen() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col items-start overflow-clip relative rounded-[20px] size-full" data-name="checkin-frequency-screen">
      <ProgressContainer />
      <StatusBar />
      <ScrollableContent />
    </div>
  );
}