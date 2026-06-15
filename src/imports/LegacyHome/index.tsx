import svgPaths from "./svg-5fa3k62sd3";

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

function IconSparkle() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="icon-sparkle">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon-sparkle">
          <path d={svgPaths.p84d8af0} fill="var(--fill-0, #FBFBF8)" id="Vector" />
          <path d={svgPaths.p5fd90c0} fill="var(--fill-0, #FBFBF8)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Content() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="Content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[15px]">Your story is waiting to be told</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-45 relative shrink-0 text-[11px]">Start with the AI Story Interviewer</p>
    </div>
  );
}

function IconChevronRight() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="icon-chevron-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="icon-chevron-right">
          <path d="M5.5 3L9.5 7L5.5 11" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Content1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[18px]">My Story</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-65 relative shrink-0 text-[11px]">24 entries</p>
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="arrow-right" opacity="0.4">
          <path d="M2 9H15M10 13L15 9L10 5" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Content2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#111] whitespace-nowrap" data-name="content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[18px]">Memories</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-65 relative shrink-0 text-[11px]">18 entries</p>
    </div>
  );
}

function ArrowRight1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="arrow-right" opacity="0.4">
          <path d="M2 9H15M10 13L15 9L10 5" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Content3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[18px]">Letters to Loved Ones</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-65 relative shrink-0 text-[11px]">7 entries</p>
    </div>
  );
}

function ArrowRight2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="arrow-right" opacity="0.4">
          <path d="M2 9H15M10 13L15 9L10 5" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Content4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[18px]">Life Timeline</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-65 relative shrink-0 text-[11px]">31 entries</p>
    </div>
  );
}

function ArrowRight3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="arrow-right" opacity="0.4">
          <path d="M2 9H15M10 13L15 9L10 5" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Content5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[18px]">Capsules</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-65 relative shrink-0 text-[11px]">4 entries</p>
    </div>
  );
}

function ArrowRight4() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="arrow-right" opacity="0.4">
          <path d="M2 9H15M10 13L15 9L10 5" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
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

export default function LegacyHome() {
  return (
    <div className="bg-[#fbfbf8] overflow-clip relative rounded-[20px] size-full" data-name="Legacy Home">
      <div className="absolute content-stretch flex h-[47px] items-start justify-center left-0 top-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[24px] text-[#111] text-[20px] top-[71px] whitespace-nowrap">Your legacy</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[244px] not-italic text-[#6b7280] text-[11px] top-[77px] whitespace-nowrap">34 stories · 12 memories</p>
      <div className="absolute bg-[#111] content-stretch flex gap-[12px] items-center left-[24px] p-[14px] rounded-[16px] top-[113px] w-[342px]" data-name="AI Nudge Card">
        <IconSparkle />
        <Content />
        <IconChevronRight />
      </div>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[24px] text-[#111] text-[20px] top-[206px] whitespace-nowrap">Your chapters</p>
      <div className="absolute bg-[#4a6fa5] content-stretch flex gap-[8px] h-[72px] items-center left-[24px] px-[16px] rounded-[16px] top-[244px] w-[342px]" data-name="Chapter Card / Full">
        <Content1 />
        <ArrowRight />
      </div>
      <div className="absolute bg-[#e1e5ac] content-stretch flex gap-[8px] h-[72px] items-center left-[24px] px-[16px] rounded-[16px] top-[324px] w-[342px]" data-name="Chapter Card / Full">
        <Content2 />
        <ArrowRight1 />
      </div>
      <div className="absolute bg-[#f4845f] content-stretch flex gap-[8px] h-[72px] items-center left-[24px] px-[16px] rounded-[16px] top-[404px] w-[342px]" data-name="Chapter Card / Full">
        <Content3 />
        <ArrowRight2 />
      </div>
      <div className="absolute bg-[#6aa6da] content-stretch flex gap-[8px] h-[72px] items-center left-[24px] px-[16px] rounded-[16px] top-[484px] w-[342px]" data-name="Chapter Card / Full">
        <Content4 />
        <ArrowRight3 />
      </div>
      <div className="absolute bg-[#111] content-stretch flex gap-[8px] h-[72px] items-center left-[24px] px-[16px] rounded-[16px] top-[564px] w-[342px]" data-name="Chapter Card / Full">
        <Content5 />
        <ArrowRight4 />
      </div>
      <div className="absolute h-[76px] left-0 top-[768px] w-[390px]" data-name="Navigation Bar">
        <Bar />
        <CenterButton />
      </div>
    </div>
  );
}