import svgPaths from "./svg-oz09boxk0a";

function ProgressBarContainer() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex h-[3px] items-start relative shrink-0 w-[390px]" data-name="progress-bar-container">
      <div className="bg-[#4a6fa5] h-full relative shrink-0 w-[156px]" data-name="progress-fill" />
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

function Frame4() {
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

function StatusBar({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex h-[47px] items-start justify-center relative shrink-0 w-[390px]"} data-name="Status bar">
      <Left />
      <Frame4 />
      <Right />
    </div>
  );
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

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-name="Frame">
      <ChevronLeft />
    </div>
  );
}

function Nav() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="nav">
      <Frame />
    </div>
  );
}

function HeadingBlock() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start py-[24px] relative shrink-0 w-full" data-name="heading-block">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.1] relative shrink-0 text-[#111] text-[32px] w-full">A little about you</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">This is what makes your story yours.</p>
    </div>
  );
}

function User() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="user">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="user">
          <path d={svgPaths.p1cfa6f40} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AvatarCircle() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[44px] shrink-0 size-[88px]" data-name="avatar-circle">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-dashed inset-0 pointer-events-none rounded-[44px]" />
      <User />
    </div>
  );
}

function ProfileUpload() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center py-[20px] relative shrink-0 w-full" data-name="profile-upload">
      <AvatarCircle />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center whitespace-nowrap">Add photo</p>
    </div>
  );
}

function InputField() {
  return (
    <div className="bg-white h-[56px] relative rounded-[14px] shrink-0 w-full" data-name="input-field">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Your full name</p>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-start pl-[4px] relative shrink-0 w-[148px]" data-name="Frame">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] min-w-px not-italic relative text-[#6b7280] text-[11px]">This is how your story begins</p>
    </div>
  );
}

function FieldContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="field-container">
      <InputField />
      <Frame1 />
    </div>
  );
}

function InputField1() {
  return (
    <div className="bg-white h-[56px] relative rounded-[14px] shrink-0 w-full" data-name="input-field">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">year of birth</p>
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-start pl-[4px] relative shrink-0 w-[196px]" data-name="Frame">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] min-w-px not-italic relative text-[#6b7280] text-[11px]">Used to personalize your story timeline</p>
    </div>
  );
}

function FieldContainer1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="field-container">
      <InputField1 />
      <Frame2 />
    </div>
  );
}

function InputField2() {
  return (
    <div className="bg-white h-[56px] relative rounded-[14px] shrink-0 w-full" data-name="input-field">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Your city</p>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-start pl-[4px] relative shrink-0 w-[46px]" data-name="Frame">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] min-w-px not-italic relative text-[#6b7280] text-[11px]">Optional</p>
    </div>
  );
}

function FieldContainer2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="field-container">
      <InputField2 />
      <Frame3 />
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pt-[20px] relative shrink-0 w-full" data-name="form">
      <FieldContainer />
      <FieldContainer1 />
      <FieldContainer2 />
    </div>
  );
}

function ContentScroller() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="content-scroller">
      <div className="content-stretch flex flex-col items-start pb-[100px] pt-[16px] px-[24px] relative size-full">
        <Nav />
        <HeadingBlock />
        <ProfileUpload />
        <Form />
      </div>
    </div>
  );
}

function PrimaryCta() {
  return (
    <div className="bg-[#111] content-stretch flex flex-[1_0_0] h-[56px] items-center justify-center min-w-px relative rounded-[28px]" data-name="primary-cta">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#fbfbf8] text-[16px] whitespace-nowrap">Continue</p>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bottom-0 content-stretch flex items-start left-0 pb-[24px] pt-[16px] px-[24px] w-[390px]" data-name="footer">
      <PrimaryCta />
    </div>
  );
}

export default function PersonalInfoSetup() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col items-start overflow-clip relative rounded-[20px] size-full" data-name="personal-info-setup">
      <ProgressBarContainer />
      <StatusBar />
      <ContentScroller />
      <Footer />
    </div>
  );
}