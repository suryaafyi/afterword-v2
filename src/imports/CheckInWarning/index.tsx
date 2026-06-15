function IconBack() {
  return (
    <div className="absolute left-[16px] size-[24px] top-[56px]" data-name="Icon/Back">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon/Chevron Left">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CountdownCard() {
  return (
    <div className="[word-break:break-word] absolute bg-[#111] content-stretch flex flex-col gap-[6px] items-center justify-center left-[24px] overflow-clip p-[24px] rounded-[16px] text-center top-[362px] w-[342px] whitespace-nowrap" data-name="Countdown Card">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.2] relative shrink-0 text-[#fbfbf8] text-[32px]">2:00:00</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[12px] text-[rgba(251,251,248,0.45)]">hours remaining</p>
    </div>
  );
}

export default function CheckInWarning() {
  return (
    <div className="bg-[#fbfbf8] relative size-full" data-name="Check-in Warning">
      <IconBack />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[195px] text-[#111] text-[20px] text-center top-[262px] w-[300px]">{`We haven't heard from you.`}</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195px] not-italic text-[#6b7280] text-[13px] text-center top-[298px] w-[300px]">Your check-in is overdue. Please confirm you are okay.</p>
      <CountdownCard />
      <div className="absolute bg-[#111] content-stretch flex h-[56px] items-center justify-center left-[24px] px-[16px] rounded-[28px] top-[499px] w-[342px]" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#fbfbf8] text-[15px] text-center whitespace-nowrap">{`I'm here — check in now`}</p>
      </div>
      <div className="absolute bg-white content-stretch flex h-[56px] items-center justify-center left-[24px] px-[16px] rounded-[28px] top-[567px] w-[342px]" data-name="Button">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[28px]" />
        <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[15px] text-center whitespace-nowrap">This is a mistake — cancel</p>
      </div>
    </div>
  );
}