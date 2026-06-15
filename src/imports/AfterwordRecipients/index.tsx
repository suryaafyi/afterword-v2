function ChevronLeft() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12px]" data-name="chevron-left">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 20">
        <g id="chevron-left" opacity="0.4">
          <path d="M7.5 15L4.5 10L7.5 5" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
}

function BackArrow() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[20px] size-[20px] top-[56px]" data-name="back-arrow">
      <ChevronLeft />
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center pt-[100px] relative shrink-0 text-[#fbfbf8] text-center w-full" data-name="header-section">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.25] relative shrink-0 text-[34px] w-[300px]">Who are you building this for?</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic opacity-50 relative shrink-0 text-[14px] w-[270px]">{`Name the people you love most. They're the reason this exists.`}</p>
    </div>
  );
}

function AvatarCircle() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center relative rounded-[17px] shrink-0 size-[34px]" data-name="avatar-circle">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#fbfbf8] text-[14px] whitespace-nowrap">A</p>
    </div>
  );
}

function RecipientRow() {
  return (
    <div className="content-stretch flex gap-[12px] h-[54px] items-center opacity-90 relative shrink-0 w-full" data-name="recipient-row">
      <div aria-hidden className="absolute border-[#fbfbf8] border-b border-solid inset-0 pointer-events-none" />
      <AvatarCircle />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Scholar:Italic',sans-serif] italic leading-[normal] min-w-px opacity-70 relative text-[#fbfbf8] text-[15px]">Avantika, your wife</p>
    </div>
  );
}

function AvatarCircle1() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center relative rounded-[17px] shrink-0 size-[34px]" data-name="avatar-circle">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#fbfbf8] text-[14px] whitespace-nowrap">D</p>
    </div>
  );
}

function RecipientRow1() {
  return (
    <div className="content-stretch flex gap-[12px] h-[54px] items-center opacity-90 relative shrink-0 w-full" data-name="recipient-row">
      <div aria-hidden className="absolute border-[#fbfbf8] border-b border-solid inset-0 pointer-events-none" />
      <AvatarCircle1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Scholar:Italic',sans-serif] italic leading-[normal] min-w-px opacity-70 relative text-[#fbfbf8] text-[15px]">Deepak, your brother</p>
    </div>
  );
}

function AvatarCircle2() {
  return <div className="bg-[#fbfbf8] opacity-20 relative rounded-[17px] shrink-0 size-[34px]" data-name="avatar-circle" />;
}

function RecipientRow2() {
  return (
    <div className="content-stretch flex gap-[12px] h-[54px] items-center opacity-90 relative shrink-0 w-full" data-name="recipient-row">
      <div aria-hidden className="absolute border-[#fbfbf8] border-b border-solid inset-0 pointer-events-none" />
      <AvatarCircle2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Scholar:Italic',sans-serif] italic leading-[normal] min-w-px opacity-30 relative text-[#fbfbf8] text-[15px]">Add someone you love</p>
    </div>
  );
}

function RowsContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="rows-container">
      <div className="content-stretch flex flex-col gap-[14px] items-start pt-[40px] px-[24px] relative size-full">
        <RecipientRow />
        <RecipientRow1 />
        <RecipientRow2 />
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic opacity-35 relative shrink-0 text-[#fbfbf8] text-[13px] w-full">+ Add another</p>
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic opacity-28 relative shrink-0 text-[#fbfbf8] text-[11px] text-center w-full">These people will receive your gift someday.</p>
      </div>
    </div>
  );
}

function UpperContentStack() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="upper-content-stack">
      <BackArrow />
      <HeaderSection />
      <RowsContainer />
    </div>
  );
}

function ContinueButton() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" data-name="continue-button">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap">Continue</p>
    </div>
  );
}

function SkipAction() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0" data-name="skip-action">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic opacity-35 relative shrink-0 text-[#fbfbf8] text-[13px] whitespace-nowrap">{`I'll add them later`}</p>
    </div>
  );
}

function BottomControls() {
  return (
    <div className="relative shrink-0 w-full" data-name="bottom-controls">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[34px] px-[24px] relative size-full">
          <ContinueButton />
          <SkipAction />
        </div>
      </div>
    </div>
  );
}

export default function AfterwordRecipients() {
  return (
    <div className="bg-[#111] content-stretch flex flex-col items-start justify-between overflow-clip relative rounded-[20px] size-full" data-name="afterword-recipients">
      <UpperContentStack />
      <BottomControls />
    </div>
  );
}