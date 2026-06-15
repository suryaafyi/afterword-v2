import svgPaths from "./svg-3mu651w0v6";

function Frame() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[normal] relative shrink-0 w-[900px] whitespace-nowrap" data-name="Frame">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[#111] text-[48px]">Afterword Design System</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic relative shrink-0 text-[#6b7280] text-[16px]">Components and styles for the legacy preservation app.</p>
    </div>
  );
}

function DeliveryBadge({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#4a6fa5] content-stretch flex items-center justify-center px-[10px] py-[6px] relative rounded-[6px] shrink-0"} data-name="Delivery Badge">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#fbfbf8] text-[10px] whitespace-nowrap">Label</p>
    </div>
  );
}

function ProgressBar({ className }: { className?: string }) {
  return (
    <div className={className || "h-[3px] overflow-clip relative shrink-0 w-[390px]"} data-name="Progress Bar">
      <div className="absolute bg-[#dbe3e9] h-[3px] left-0 top-0 w-[390px]" data-name="Background" />
      <div className="absolute bg-[#4a6fa5] h-[3px] left-0 top-0 w-[195px]" data-name="Foreground" />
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
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-name="Content">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[15px]">Title</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6b7280] text-[11px]">Subtitle</p>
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

function StandardListCard({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white content-stretch flex gap-[10px] h-[64px] items-center p-[14px] relative rounded-[14px] shrink-0 w-[342px]"} data-name="Standard List Card">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <IconCircle />
      <Content />
      <IconChevronRight />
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

function Content1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.3] min-w-px overflow-clip relative text-[#fbfbf8] whitespace-nowrap" data-name="Content">
      <p className="font-['Scholar:Italic',sans-serif] italic relative shrink-0 text-[15px]">AI Suggestion</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] not-italic opacity-45 relative shrink-0 text-[11px]">Tap to explore</p>
    </div>
  );
}

function IconChevronRight1() {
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

function AiNudgeCard({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#111] content-stretch flex gap-[12px] items-center p-[14px] relative rounded-[16px] shrink-0 w-[342px]"} data-name="AI Nudge Card">
      <IconSparkle />
      <Content1 />
      <IconChevronRight1 />
    </div>
  );
}

function StatCardHero({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] bg-[#4a6fa5] content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[14px] relative rounded-[16px] shrink-0 text-[#fbfbf8] w-[342px] whitespace-nowrap"} data-name="Stat Card / Hero">
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic opacity-55 relative shrink-0 text-[11px]">Category</p>
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.2] relative shrink-0 text-[64px]">1,234</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic opacity-55 relative shrink-0 text-[12px]">memories shared</p>
    </div>
  );
}

function BottomSheetHandle({ className }: { className?: string }) {
  return <div className={className || "bg-[#dbe3e9] h-[4px] relative rounded-[2px] shrink-0 w-[40px]"} data-name="Bottom Sheet Handle" />;
}

export default function AfterwordComponents() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col gap-[48px] items-start p-[80px] relative size-full" data-name="afterword components">
      <Frame />
      <DeliveryBadge />
      <ProgressBar />
      <StandardListCard />
      <AiNudgeCard />
      <StatCardHero />
      <BottomSheetHandle />
    </div>
  );
}