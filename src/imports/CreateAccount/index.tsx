import svgPaths from "./svg-gqh4p3ffka";
import imgApple from "./c7b6afab5cc0a4ba59e2f6584b1f705f7b34a3b6.png";
import imgCircleX from "./749035e7d6e7bf5139179bbf01452444a19d9a26.png";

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

function NavBar() {
  return (
    <div className="h-[76px] relative shrink-0 w-full" data-name="nav-bar">
      <div className="content-stretch flex items-start pt-[52px] px-[20px] relative size-full">
        <Frame />
      </div>
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="header-section">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start pt-[12px] px-[24px] relative size-full">
        <p className="font-['Scholar:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#111] text-[32px] w-full">Create your account</p>
        <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">Everything here is yours alone. Private and permanent.</p>
      </div>
    </div>
  );
}

function Gap() {
  return <div className="h-[28px] opacity-0 relative shrink-0 w-full" data-name="gap" />;
}

function InputField() {
  return (
    <div className="bg-white h-[56px] relative rounded-[14px] shrink-0 w-full" data-name="input-field">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Email address</p>
        </div>
      </div>
    </div>
  );
}

function Eye() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="eye">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="eye">
          <path d={svgPaths.p197a0df0} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Frame">
      <Eye />
    </div>
  );
}

function InputField1() {
  return (
    <div className="bg-white h-[56px] relative rounded-[14px] shrink-0 w-full" data-name="input-field">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Password</p>
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function OrPill() {
  return (
    <div className="absolute bg-[#fbfbf8] content-stretch flex items-start left-0 px-[12px] top-0" data-name="or-pill">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">or</p>
    </div>
  );
}

function DividerContainer() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-center justify-center pt-[8px] relative shrink-0 w-full" data-name="divider-container">
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 342 1">
            <line id="Line" stroke="var(--stroke-0, #DBE3E9)" x2="342" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <OrPill />
    </div>
  );
}

function Apple() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="apple">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgApple} />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Frame">
      <Apple />
    </div>
  );
}

function ButtonContinueWithApple() {
  return (
    <div className="h-[52px] relative rounded-[14px] shrink-0 w-full" data-name="button-Continue with Apple">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] relative size-full">
          <Frame2 />
          <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] min-w-px not-italic relative text-[#111] text-[14px] text-center">Continue with Apple</p>
        </div>
      </div>
    </div>
  );
}

function CircleX() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="circle-x">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCircleX} />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Frame">
      <CircleX />
    </div>
  );
}

function ButtonContinueWithGoogle() {
  return (
    <div className="h-[52px] relative rounded-[14px] shrink-0 w-full" data-name="button-Continue with Google">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] relative size-full">
          <Frame3 />
          <p className="[word-break:break-word] flex-[1_0_0] font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] min-w-px not-italic relative text-[#111] text-[14px] text-center">Continue with Google</p>
        </div>
      </div>
    </div>
  );
}

function SocialActions() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="social-actions">
      <ButtonContinueWithApple />
      <ButtonContinueWithGoogle />
    </div>
  );
}

function FormSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="form-section">
      <div className="content-stretch flex flex-col gap-[12px] items-start px-[24px] relative size-full">
        <InputField />
        <InputField1 />
        <DividerContainer />
        <SocialActions />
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

function FooterLinkGroup() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[4px] items-start justify-center leading-[normal] not-italic relative shrink-0 text-[13px] whitespace-nowrap" data-name="footer-link-group">
      <p className="font-['Helvetica_Neue:Regular',sans-serif] relative shrink-0 text-[#6b7280]">Already have an account?</p>
      <p className="font-['Helvetica_Neue:Medium',sans-serif] relative shrink-0 text-[#4a6fa5]">Sign in</p>
    </div>
  );
}

function BottomActions() {
  return (
    <div className="absolute bottom-[34px] content-stretch flex flex-col gap-[12px] items-center left-0 px-[24px] w-[390px]" data-name="bottom-actions">
      <PrimaryCta />
      <FooterLinkGroup />
    </div>
  );
}

export default function CreateAccount() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col items-start overflow-clip relative rounded-[20px] size-full" data-name="create-account">
      <div className="absolute bg-[#4a6fa5] h-[3px] left-0 top-0 w-[78px]" data-name="progress-bar-fill" />
      <NavBar />
      <HeaderSection />
      <Gap />
      <FormSection />
      <BottomActions />
    </div>
  );
}