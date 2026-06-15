function IconStop() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="icon-stop">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="icon-stop">
          <path d="M1 0.5L9 5L1 9.5V0.5Z" fill="var(--fill-0, #FBFBF8)" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinejoin="round" strokeWidth="0.5" />
        </g>
      </svg>
    </div>
  );
}

function PlayButton() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-name="Play Button">
      <IconStop />
    </div>
  );
}

function Waveform() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[3px] items-center justify-center min-w-px overflow-clip relative" data-name="Waveform">
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[3px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[5px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[8px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[4px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[6px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[9px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[3px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[7px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[5px]" data-name="Bar" />
      <div className="bg-[#6b7280] h-[12px] relative rounded-[1px] shrink-0 w-[4px]" data-name="Bar" />
    </div>
  );
}

function FloatingCard() {
  return (
    <div className="absolute bg-white h-[382px] left-[25px] rounded-[20px] top-[231px] w-[340px]" data-name="Floating Card">
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[28px] not-italic text-[#6b7280] text-[12px] top-[28px] whitespace-nowrap">A letter for you</p>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.2] left-[28px] text-[#111] text-[32px] top-[51px] whitespace-nowrap">From Surya</p>
      <div className="absolute bg-[#dbe3e9] h-px left-[28px] top-[107px] w-[284px]" data-name="Divider" />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.85] left-[28px] text-[#111] text-[16px] top-[126px] w-[284px]">The morning I sat down to write this, the light came through the kitchen window just so — that winter sun you know so well. I have been meaning to tell you something for a long time, and I am so glad you are reading this now.</p>
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[56px] items-center left-[28px] px-[14px] py-[10px] rounded-[14px] top-[298px] w-[284px]" data-name="Voice Note Player">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <PlayButton />
        <Waveform />
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">0:32</p>
      </div>
    </div>
  );
}

export default function CarePackageReveal() {
  return (
    <div className="bg-[#111] overflow-clip relative rounded-[20px] size-full" data-name="Care Package Reveal">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[195px] text-[18px] text-[rgba(251,251,248,0.4)] text-center top-[36px] whitespace-nowrap">Afterword</p>
      <FloatingCard />
      <div className="absolute bg-[#fbfbf8] content-stretch flex h-[56px] items-center justify-center left-[24px] px-[16px] rounded-[28px] top-[754px] w-[342px]" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[15px] text-center whitespace-nowrap">Open your package →</p>
      </div>
    </div>
  );
}