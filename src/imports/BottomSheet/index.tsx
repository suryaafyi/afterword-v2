import svgPaths from "./svg-taohz70ija";

function BasilBookOpenOutline() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="basil:book-open-outline">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="basil:book-open-outline">
          <path clipRule="evenodd" d={svgPaths.p38f53c00} fill="var(--fill-0, #FBFBF8)" fillRule="evenodd" id="Vector" />
          <path d={svgPaths.p3e2e1a80} fill="var(--fill-0, #FBFBF8)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function LineiconsPhotos() {
  return (
    <div className="h-[24px] relative shrink-0 w-[25px]" data-name="lineicons:photos">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 24">
        <g id="lineicons:photos">
          <path d={svgPaths.p384d4e00} fill="var(--fill-0, #111111)" id="Vector" />
          <path d={svgPaths.p789500} fill="var(--fill-0, #111111)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[8.33%_18.75%]" data-name="Group">
      <div className="absolute inset-[-5%_-6.67%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 22">
          <g id="Group">
            <path d={svgPaths.p3ff37a00} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p1150b400} id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconParkOutlineVoice() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="icon-park-outline:voice">
      <Group />
    </div>
  );
}

function SolarLetterOutline() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="solar:letter-outline">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="solar:letter-outline">
          <path d={svgPaths.p1a7154f0} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.5" />
          <path d="M3 9L12 15L21 9" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function SolarArchiveOutline() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="solar:archive-outline">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="solar:archive-outline">
          <path d={svgPaths.p1b592880} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.5" />
          <g id="Vector_2">
            <path d="M16 13.5H8Z" fill="var(--fill-0, black)" />
            <path d="M16 13.5H8" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
          <path d="M2.5 8L6 4H18L21.5 8" id="Vector_3" stroke="var(--stroke-0, #FBFBF8)" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function SolarLockOutline() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="solar:lock-outline">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="solar:lock-outline">
          <path d={svgPaths.p2f65ea00} id="Vector" stroke="var(--stroke-0, #111111)" strokeWidth="1.5" />
          <path d={svgPaths.p372f1680} id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p23d86d00} fill="var(--fill-0, #111111)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

export default function BottomSheet() {
  return (
    <div className="bg-[#fbfbf8] relative rounded-tl-[20px] rounded-tr-[20px] size-full" data-name="Bottom Sheet">
      <div className="absolute bg-[#dbe3e9] h-[4px] left-[175px] rounded-[2px] top-[12px] w-[40px]" data-name="Bottom Sheet Handle" />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[20px] text-[#111] text-[20px] top-[32px] whitespace-nowrap">What do you want to add?</p>
      <div className="absolute bg-[#4a6fa5] content-stretch flex flex-col gap-[8px] h-[72px] items-start left-[28px] p-[12px] rounded-[14px] top-[80px] w-[163px]" data-name="Quick Add Option Card">
        <BasilBookOpenOutline />
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#fbfbf8] text-[14px] whitespace-nowrap">Story</p>
      </div>
      <div className="absolute bg-[#e1e5ac] content-stretch flex flex-col gap-[8px] h-[72px] items-start left-[199px] p-[12px] rounded-[14px] top-[80px] w-[163px]" data-name="Quick Add Option Card">
        <LineiconsPhotos />
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Memory</p>
      </div>
      <div className="absolute bg-[#6aa6da] content-stretch flex flex-col gap-[8px] h-[72px] items-start left-[28px] p-[12px] rounded-[14px] top-[160px] w-[163px]" data-name="Quick Add Option Card">
        <IconParkOutlineVoice />
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#fbfbf8] text-[14px] whitespace-nowrap">Voice Note</p>
      </div>
      <div className="absolute bg-[#f4845f] content-stretch flex flex-col gap-[8px] h-[72px] items-start left-[199px] p-[12px] rounded-[14px] top-[160px] w-[163px]" data-name="Quick Add Option Card">
        <SolarLetterOutline />
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#fbfbf8] text-[14px] whitespace-nowrap">Letter</p>
      </div>
      <div className="absolute bg-[#111] content-stretch flex flex-col gap-[8px] h-[72px] items-start left-[28px] p-[12px] rounded-[14px] top-[240px] w-[163px]" data-name="Quick Add Option Card">
        <SolarArchiveOutline />
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#fbfbf8] text-[14px] whitespace-nowrap">Capsule</p>
      </div>
      <div className="absolute bg-[#dbe3e9] content-stretch flex flex-col gap-[8px] h-[72px] items-start left-[199px] p-[12px] rounded-[14px] top-[240px] w-[163px]" data-name="Quick Add Option Card">
        <SolarLockOutline />
        <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Vault Item</p>
      </div>
    </div>
  );
}