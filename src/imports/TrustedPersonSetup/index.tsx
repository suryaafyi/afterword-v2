import svgPaths from "./svg-a8pnj7m7rn";

function ProgressBarContainer() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex h-[4px] items-start overflow-clip relative shrink-0 w-full" data-name="progress-bar-container">
      <div className="bg-[#4a6fa5] h-full relative shrink-0 w-[234px]" data-name="progress-fill" />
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

function Nav() {
  return (
    <div className="relative shrink-0 w-full" data-name="nav">
      <div className="content-stretch flex items-start pb-[8px] pl-[24px] pt-[16px] relative size-full">
        <Frame1 />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Frame">
      <ProgressBarContainer />
      <StatusBar />
      <Nav />
    </div>
  );
}

function Lock() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="lock">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_16_469)" id="lock">
          <path d={svgPaths.p28fe0540} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_16_469">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[8px] items-end relative shrink-0 w-full" data-name="Frame">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.65] min-w-px not-italic relative text-[13px] text-white">When the time comes, this is the person who makes sure your story reaches everyone it was meant for.</p>
      <Lock />
    </div>
  );
}

function ExplanationCard() {
  return (
    <div className="bg-[#f4845f] relative rounded-[16px] shrink-0 w-full" data-name="explanation-card">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col items-start p-[14px] relative size-full">
        <Frame4 />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Frame">
      <ExplanationCard />
    </div>
  );
}

function InputField() {
  return (
    <div className="bg-white h-[56px] relative rounded-[14px] shrink-0 w-full" data-name="input-field">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Their full name</p>
        </div>
      </div>
    </div>
  );
}

function InputField1() {
  return (
    <div className="bg-white h-[56px] relative rounded-[14px] shrink-0 w-full" data-name="input-field">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Their email address</p>
        </div>
      </div>
    </div>
  );
}

function FormSection() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="form-section">
      <InputField />
      <InputField1 />
    </div>
  );
}

function ChipSpouse() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center px-[16px] py-[10px] relative rounded-[20px] shrink-0" data-name="chip-Spouse">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap">Spouse</p>
    </div>
  );
}

function ChipPartner() {
  return (
    <div className="bg-white content-stretch flex items-center px-[16px] py-[10px] relative rounded-[20px] shrink-0" data-name="chip-Partner">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[13px] whitespace-nowrap">Partner</p>
    </div>
  );
}

function ChipChild() {
  return (
    <div className="bg-white content-stretch flex items-center px-[16px] py-[10px] relative rounded-[20px] shrink-0" data-name="chip-Child">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[13px] whitespace-nowrap">Child</p>
    </div>
  );
}

function ChipSibling() {
  return (
    <div className="bg-white content-stretch flex items-center px-[16px] py-[10px] relative rounded-[20px] shrink-0" data-name="chip-Sibling">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[13px] whitespace-nowrap">Sibling</p>
    </div>
  );
}

function ChipParent() {
  return (
    <div className="bg-white content-stretch flex items-center px-[16px] py-[10px] relative rounded-[20px] shrink-0" data-name="chip-Parent">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[13px] whitespace-nowrap">Parent</p>
    </div>
  );
}

function ChipBestFriend() {
  return (
    <div className="bg-[#fffde8] content-stretch flex items-center px-[16px] py-[10px] relative rounded-[20px] shrink-0" data-name="chip-Best friend">
      <div aria-hidden className="absolute border border-[#ddd8c4] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#9c8e7e] text-[13px] whitespace-nowrap">Best friend</p>
    </div>
  );
}

function ChipOther() {
  return (
    <div className="bg-[#fffde8] content-stretch flex items-center px-[16px] py-[10px] relative rounded-[20px] shrink-0" data-name="chip-Other">
      <div aria-hidden className="absolute border border-[#ddd8c4] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#9c8e7e] text-[13px] whitespace-nowrap">Other</p>
    </div>
  );
}

function ChipsScroller() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="chips-scroller">
      <ChipSpouse />
      <ChipPartner />
      <ChipChild />
      <ChipSibling />
      <ChipParent />
      <ChipBestFriend />
      <ChipOther />
    </div>
  );
}

function SelectorSection() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="selector-section">
      <ChipsScroller />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-start justify-center pt-[16px] relative shrink-0 w-full" data-name="Frame">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center w-[300px]">{`They won't hear from us until you want them to, or until we can no longer reach you.`}</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Frame">
      <div className="content-stretch flex flex-col gap-[32px] items-start pb-[40px] pt-[24px] px-[24px] relative size-full">
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.1] relative shrink-0 text-[#1a1a00] text-[32px] w-[300px]">Who will carry this forward?</p>
        <Frame3 />
        <FormSection />
        <SelectorSection />
        <Frame5 />
      </div>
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

function Footer() {
  return (
    <div className="relative shrink-0 w-full" data-name="footer">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center pb-[34px] px-[24px] relative size-full">
          <PrimaryCta />
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] whitespace-nowrap">{`I'll add this later`}</p>
        </div>
      </div>
    </div>
  );
}

function ContentWrapper() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px relative w-full" data-name="content-wrapper">
      <Frame2 />
      <Footer />
    </div>
  );
}

export default function TrustedPersonSetup() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col items-start overflow-clip relative rounded-[20px] size-full" data-name="trusted-person-setup">
      <Frame />
      <ContentWrapper />
    </div>
  );
}