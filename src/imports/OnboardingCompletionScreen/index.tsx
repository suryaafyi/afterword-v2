import svgPaths from "./svg-019grrs850";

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

function Frame12() {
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

function Frame1() {
  return <div className="h-[12px] relative shrink-0 w-px" data-name="Frame" />;
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Frame">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.15] min-w-full relative shrink-0 text-[#fbfbf8] text-[40px] text-center w-[min-content]">Your vault is ready.</p>
      <Frame1 />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[rgba(251,251,248,0.55)] text-center w-[260px]">Everything you add here is a gift. Take your time.</p>
    </div>
  );
}

function Frame2() {
  return <div className="h-[32px] relative shrink-0 w-px" data-name="Frame" />;
}

function User() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="user">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="user">
          <path d={svgPaths.p39cc8800} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Frame">
      <User />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[12px] items-center py-[12px] relative shrink-0 w-full" data-name="Frame">
      <Frame5 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] min-w-px not-italic relative text-[#6b7280] text-[13px]">Vault owner</p>
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#111] text-[14px] text-right whitespace-nowrap">Surya</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Frame">
      <Frame4 />
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 292 1">
            <line id="Line" stroke="var(--stroke-0, #E8E0D0)" x2="292" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Shield() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="shield">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="shield">
          <path d={svgPaths.p6147300} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Frame">
      <Shield />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[12px] items-center py-[12px] relative shrink-0 w-full" data-name="Frame">
      <Frame8 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#6b7280] text-[13px]">Trusted person</p>
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#111] text-[14px] text-right whitespace-nowrap">Avantika</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Frame">
      <Frame7 />
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 292 1">
            <line id="Line" stroke="var(--stroke-0, #E8E0D0)" x2="292" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Clock() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="clock">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_16_498)" id="clock">
          <path d={svgPaths.p1dbb2580} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_16_498">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Frame">
      <Clock />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[12px] items-center py-[12px] relative shrink-0 w-full" data-name="Frame">
      <Frame11 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#6b7280] text-[13px]">Check-in every</p>
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#111] text-[14px] text-right whitespace-nowrap">60 days</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Frame">
      <Frame10 />
    </div>
  );
}

function SummaryCard() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_8px_12px_rgba(0,0,0,0.25)] flex flex-col items-start p-[24px] relative rounded-[16px] shrink-0 w-[340px]" data-name="summary-card">
      <Frame3 />
      <Frame6 />
      <Frame9 />
    </div>
  );
}

function CenterContent() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="center-content">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[24px] relative size-full">
          <Frame />
          <Frame2 />
          <SummaryCard />
        </div>
      </div>
    </div>
  );
}

function ContinueButton() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-[1_0_0] h-[56px] items-center justify-center min-w-px relative rounded-[28px]" data-name="continue-button">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap">Continue</p>
    </div>
  );
}

function FooterCta() {
  return (
    <div className="absolute bottom-[34px] content-stretch flex items-start left-0 px-[24px] w-[390px]" data-name="footer-cta">
      <ContinueButton />
    </div>
  );
}

export default function OnboardingCompletionScreen() {
  return (
    <div className="bg-[#111] content-stretch flex flex-col items-center relative rounded-[20px] size-full" data-name="onboarding-completion-screen">
      <div className="content-stretch flex h-[47px] items-start justify-center relative shrink-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame12 />
        <Right />
      </div>
      <CenterContent />
      <FooterCta />
    </div>
  );
}