import svgPaths from "./svg-4iri90jrak";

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

function IconBack() {
  return (
    <div className="absolute left-[16px] size-[24px] top-[14px]" data-name="Icon/Back">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon/Chevron Left">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function TopBar1() {
  return (
    <div className="h-[52px] overflow-clip relative shrink-0 w-[390px]" data-name="Top Bar">
      <IconBack />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.2] left-[144px] text-[#111] text-[32px] top-[7px] whitespace-nowrap">Financial</p>
      <div className="absolute bg-[#4a6fa5] content-stretch flex items-center justify-center left-[321px] px-[10px] py-[6px] rounded-[6px] top-[14px]" data-name="Delivery Badge">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#fbfbf8] text-[10px] whitespace-nowrap">5 items</p>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Top Bar">
      <TopBar1 />
      <div className="bg-[#dbe3e9] h-px relative shrink-0 w-[390px]" data-name="Divider" />
    </div>
  );
}

function Head() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Head">
      <div className="content-stretch flex h-[47px] items-start justify-center relative shrink-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <TopBar />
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
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic overflow-clip relative" data-name="Content">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">HDFC Bank</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[11px] whitespace-pre">{`Savings  •  ••••4521`}</p>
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

function IconCoin() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/coin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/financial">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p170ff900} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p37e98b00} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcCoin() {
  return (
    <div className="absolute left-[16px] size-[32px] top-[16px]" data-name="IC/coin">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconCoin />
    </div>
  );
}

function HdfcBank() {
  return (
    <div className="h-[64px] relative shrink-0 w-[342px]" data-name="HDFC Bank">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle />
        <Content />
        <IconChevronRight />
      </div>
      <IcCoin />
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
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic overflow-clip relative" data-name="Content">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">ICICI Bank</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[11px] whitespace-pre">{`Checking  •  ••••7834`}</p>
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

function IconCoin1() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/coin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/financial">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p170ff900} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p37e98b00} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcCoin1() {
  return (
    <div className="absolute left-[16px] size-[32px] top-[16px]" data-name="IC/coin">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconCoin1 />
    </div>
  );
}

function IciciBank() {
  return (
    <div className="h-[64px] relative shrink-0 w-[342px]" data-name="ICICI Bank">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle1 />
        <Content1 />
        <IconChevronRight1 />
      </div>
      <IcCoin1 />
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
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic overflow-clip relative" data-name="Content">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">Axis Bank</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[11px] whitespace-pre">{`Fixed Deposit  •  ••••2219`}</p>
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

function IconCoin2() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/coin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/financial">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p170ff900} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p37e98b00} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcCoin2() {
  return (
    <div className="absolute left-[16px] size-[32px] top-[16px]" data-name="IC/coin">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconCoin2 />
    </div>
  );
}

function AxisBank() {
  return (
    <div className="h-[64px] relative shrink-0 w-[342px]" data-name="Axis Bank">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle2 />
        <Content2 />
        <IconChevronRight2 />
      </div>
      <IcCoin2 />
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
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic overflow-clip relative" data-name="Content">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">LIC Mutual Fund</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[11px] whitespace-pre">{`Portfolio  •  ••••0087`}</p>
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

function IconCoin3() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/coin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/financial">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p170ff900} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p37e98b00} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcCoin3() {
  return (
    <div className="absolute left-[16px] size-[32px] top-[16px]" data-name="IC/coin">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconCoin3 />
    </div>
  );
}

function LicMutualFund() {
  return (
    <div className="h-[64px] relative shrink-0 w-[342px]" data-name="LIC Mutual Fund">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle3 />
        <Content3 />
        <IconChevronRight3 />
      </div>
      <IcCoin3 />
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
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic overflow-clip relative" data-name="Content">
      <p className="font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">SBI Bank</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] relative shrink-0 text-[#6b7280] text-[11px] whitespace-pre">{`NRE Account  •  ••••9934`}</p>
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

function IconCoin4() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/coin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/financial">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p170ff900} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p37e98b00} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcCoin4() {
  return (
    <div className="absolute left-[16px] size-[32px] top-[16px]" data-name="IC/coin">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconCoin4 />
    </div>
  );
}

function SbiBank() {
  return (
    <div className="h-[64px] relative shrink-0 w-[342px]" data-name="SBI Bank">
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[64px] items-center left-0 p-[14px] rounded-[14px] top-0 w-[342px]" data-name="Standard List Card">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <IconCircle4 />
        <Content4 />
        <IconChevronRight4 />
      </div>
      <IcCoin4 />
    </div>
  );
}

function AddAccount() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-[342px]" data-name="+ Add account">
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#4a6fa5] text-[14px] whitespace-nowrap">+ Add account</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(74,111,165,0.5)] border-dashed inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Contents() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Contents">
      <HdfcBank />
      <IciciBank />
      <AxisBank />
      <LicMutualFund />
      <SbiBank />
      <AddAccount />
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
    <div className="relative shrink-0 size-[24px]" data-name="vault">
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

function Fab() {
  return (
    <div className="absolute bg-[#4a6fa5] content-stretch flex items-center justify-center left-[310px] overflow-clip rounded-[28px] size-[56px] top-[698px]" data-name="FAB">
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#fbfbf8] text-[28px] whitespace-nowrap">+</p>
    </div>
  );
}

export default function FinancialFilled() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col gap-[24px] items-center overflow-clip relative rounded-[20px] size-full" data-name="Financial – Filled">
      <Head />
      <Contents />
      <div className="absolute h-[76px] left-0 top-[768px] w-[390px]" data-name="Navigation Bar">
        <Bar />
        <CenterButton />
      </div>
      <Fab />
    </div>
  );
}