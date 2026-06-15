import svgPaths from "./svg-nm98ao9gzz";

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

function NudgeCard() {
  return (
    <div className="absolute bg-white h-[50px] left-[24px] rounded-[14px] top-[129px] w-[342px]" data-name="Nudge Card">
      <div className="content-stretch flex items-center justify-between overflow-clip px-[16px] py-[14px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">{`You've added 6 of 8 things.`}</p>
        <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[28px] shrink-0" data-name="Button">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Add more →</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function IconMedical() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/medical">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/medical">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d="M9 3.5V14.5M3.5 9H14.5" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.7" />
        </g>
      </svg>
    </div>
  );
}

function IcMedical() {
  return (
    <div className="absolute left-[11px] size-[32px] top-[9px]" data-name="IC/medical">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconMedical />
    </div>
  );
}

function Check() {
  return (
    <div className="absolute left-[134px] size-[16px] top-[9px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_45_5468)" id="check">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M4.5 8L7 10.5L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_5468">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function MedicalInfo() {
  return (
    <div className="absolute bg-white border border-[#dbe3e9] border-solid h-[80px] left-[28px] rounded-[14px] top-[195px] w-[163px]" data-name="Medical info">
      <IcMedical />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[11px] overflow-hidden right-[35px] text-[#111] text-[14px] text-ellipsis top-[47px] whitespace-nowrap">Medical info</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[11px] not-italic right-[114px] text-[#6b7280] text-[11px] top-[63px] whitespace-nowrap">3 items</p>
      <Check />
    </div>
  );
}

function IconLegal() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/legal">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/legal">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p236dba80} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d="M11 2V6H15" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d="M5 10H12" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M5 13H10" id="Vector_4" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
}

function IcLegal() {
  return (
    <div className="absolute left-[11px] size-[32px] top-[9px]" data-name="IC/legal">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconLegal />
    </div>
  );
}

function Check1() {
  return (
    <div className="absolute left-[134px] size-[16px] top-[9px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_45_5468)" id="check">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M4.5 8L7 10.5L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_5468">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LegalDocuments() {
  return (
    <div className="absolute bg-white border border-[#dbe3e9] border-solid h-[80px] left-[199px] rounded-[14px] top-[195px] w-[163px]" data-name="Legal documents">
      <IcLegal />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[11px] overflow-hidden text-[#111] text-[14px] text-ellipsis top-[47px] w-[115px] whitespace-nowrap">Legal documents</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[11px] not-italic text-[#6b7280] text-[11px] top-[63px] whitespace-nowrap">2 items</p>
      <Check1 />
    </div>
  );
}

function IconFinancial() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/financial">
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

function IcFinancial() {
  return (
    <div className="absolute left-[11px] size-[32px] top-[9px]" data-name="IC/financial">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconFinancial />
    </div>
  );
}

function Check2() {
  return (
    <div className="absolute left-[134px] size-[16px] top-[9px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_45_5468)" id="check">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M4.5 8L7 10.5L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_5468">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Financial() {
  return (
    <div className="absolute bg-white border border-[#dbe3e9] border-solid h-[80px] left-[28px] rounded-[14px] top-[283px] w-[163px]" data-name="Financial">
      <IcFinancial />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[11px] overflow-hidden text-[#111] text-[14px] text-ellipsis top-[47px] w-[115px] whitespace-nowrap">Financial</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[11px] not-italic text-[#6b7280] text-[11px] top-[63px] whitespace-nowrap">4 items</p>
      <Check2 />
    </div>
  );
}

function IconShield() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/shield">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/shield">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p3567c000} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
}

function IcShield() {
  return (
    <div className="absolute left-[11px] size-[32px] top-[9px]" data-name="IC/shield">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconShield />
    </div>
  );
}

function Empty() {
  return (
    <div className="absolute left-[134px] size-[16px] top-[9px]" data-name="empty">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_45_5449)" id="empty">
          <path d={svgPaths.p18fc8d80} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.2" />
          <path d="M8 5V11M5 8H11" id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.4" />
        </g>
        <defs>
          <clipPath id="clip0_45_5449">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Insurance() {
  return (
    <div className="absolute bg-white border border-[#dbe3e9] border-solid h-[80px] left-[199px] rounded-[14px] top-[283px] w-[163px]" data-name="Insurance">
      <IcShield />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[11px] overflow-hidden text-[#111] text-[14px] text-ellipsis top-[47px] w-[115px] whitespace-nowrap">Insurance</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[11px] not-italic text-[#6b7280] text-[11px] top-[63px] whitespace-nowrap">Empty</p>
      <Empty />
    </div>
  );
}

function IconHouse() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/house">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/house">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d="M2 8L9 2L16 8" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
          <path d="M4 7V15H14V7" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.4" />
          <path d="M11.5 11H6.5V15H11.5V11Z" id="Vector_3" stroke="var(--stroke-0, #111111)" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcHouse() {
  return (
    <div className="absolute left-[11px] size-[32px] top-[9px]" data-name="IC/house">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconHouse />
    </div>
  );
}

function Check3() {
  return (
    <div className="absolute left-[134px] size-[16px] top-[9px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_45_5468)" id="check">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M4.5 8L7 10.5L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_5468">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PropertyAssets() {
  return (
    <div className="absolute bg-white border border-[#dbe3e9] border-solid h-[80px] left-[28px] rounded-[14px] top-[371px] w-[163px]" data-name="Property & assets">
      <IcHouse />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[11px] overflow-hidden text-[#111] text-[14px] text-ellipsis top-[47px] w-[115px] whitespace-nowrap">{`Property & assets`}</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[11px] not-italic text-[#6b7280] text-[11px] top-[63px] whitespace-nowrap">1 item</p>
      <Check3 />
    </div>
  );
}

function IconLock() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/lock">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/lock">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p31458b00} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p17841780} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p3a285180} fill="var(--fill-0, #111111)" id="Vector_3" />
          <path d="M9 13.5V15" id="Vector_4" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
}

function IcLock() {
  return (
    <div className="absolute left-[11px] size-[32px] top-[9px]" data-name="IC/lock">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconLock />
    </div>
  );
}

function Check4() {
  return (
    <div className="absolute left-[134px] size-[16px] top-[9px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_45_5468)" id="check">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M4.5 8L7 10.5L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_5468">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Passwords() {
  return (
    <div className="absolute bg-white border border-[#dbe3e9] border-solid h-[80px] left-[199px] rounded-[14px] top-[371px] w-[163px]" data-name="Passwords">
      <IcLock />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[11px] overflow-hidden text-[#111] text-[14px] text-ellipsis top-[47px] w-[115px] whitespace-nowrap">Passwords</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[11px] not-italic text-[#6b7280] text-[11px] top-[63px] whitespace-nowrap">5 items</p>
      <Check4 />
    </div>
  );
}

function IconWishes() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/wishes">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/wishes">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.p36a7fc40} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function IcWishes() {
  return (
    <div className="absolute left-[11px] size-[32px] top-[9px]" data-name="IC/wishes">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconWishes />
    </div>
  );
}

function Check5() {
  return (
    <div className="absolute left-[134px] size-[16px] top-[9px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_45_5468)" id="check">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M4.5 8L7 10.5L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_5468">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LastWishes() {
  return (
    <div className="absolute bg-white border border-[#dbe3e9] border-solid h-[80px] left-[28px] rounded-[14px] top-[459px] w-[163px]" data-name="Last wishes">
      <IcWishes />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[11px] overflow-hidden text-[#111] text-[14px] text-ellipsis top-[47px] w-[115px] whitespace-nowrap">Last wishes</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[11px] not-italic text-[#6b7280] text-[11px] top-[63px] whitespace-nowrap">2 items</p>
      <Check5 />
    </div>
  );
}

function IconPerson() {
  return (
    <div className="absolute left-[7px] size-[18px] top-[7px]" data-name="icon/person">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="icon/person">
          <rect fill="#DBE3E9" height="18" width="18" />
          <path d={svgPaths.pe034900} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.4" />
          <path d={svgPaths.p1961180} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
}

function IcPerson() {
  return (
    <div className="absolute left-[11px] size-[32px] top-[9px]" data-name="IC/person">
      <div className="absolute bg-[#dbe3e9] content-stretch flex items-center justify-center left-0 rounded-[16px] size-[32px] top-0" data-name="Icon Circle">
        <div className="bg-[#6b7280] relative rounded-[2px] shrink-0 size-[18px]" data-name="Icon" />
      </div>
      <IconPerson />
    </div>
  );
}

function Empty1() {
  return (
    <div className="absolute left-[134px] size-[16px] top-[9px]" data-name="empty">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_45_5449)" id="empty">
          <path d={svgPaths.p18fc8d80} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeWidth="1.2" />
          <path d="M8 5V11M5 8H11" id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeWidth="1.4" />
        </g>
        <defs>
          <clipPath id="clip0_45_5449">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Contacts() {
  return (
    <div className="absolute bg-white border border-[#dbe3e9] border-solid h-[80px] left-[199px] rounded-[14px] top-[459px] w-[163px]" data-name="Contacts">
      <IcPerson />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[11px] overflow-hidden text-[#111] text-[14px] text-ellipsis top-[47px] w-[115px] whitespace-nowrap">Contacts</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[11px] not-italic text-[#6b7280] text-[11px] top-[63px] whitespace-nowrap">Empty</p>
      <Empty1 />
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

export default function VaultHome() {
  return (
    <div className="bg-[#fbfbf8] overflow-clip relative rounded-[20px] size-full" data-name="Vault Home">
      <div className="absolute content-stretch flex h-[47px] items-start justify-center left-0 top-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[24px] text-[#111] text-[20px] top-[63px] w-[342px]">For when they need it</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[24px] not-italic text-[#6b7280] text-[13px] top-[95px] w-[342px]">Store the essentials your family will need one day.</p>
      <NudgeCard />
      <MedicalInfo />
      <LegalDocuments />
      <Financial />
      <Insurance />
      <PropertyAssets />
      <Passwords />
      <LastWishes />
      <Contacts />
      <div className="absolute h-[76px] left-0 top-[768px] w-[390px]" data-name="Navigation Bar">
        <Bar />
        <CenterButton />
      </div>
    </div>
  );
}