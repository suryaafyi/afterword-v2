import svgPaths from "./svg-h4r294ar7b";

function Envelope() {
  return (
    <div className="absolute h-[80px] left-[135px] top-[88px] w-[120px]" data-name="Envelope">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 80">
        <g id="Envelope" opacity="0.25">
          <path d={svgPaths.p3f09600} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
          <path d="M1 79L60 50" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" />
          <path d="M119 79L60 50" id="Vector_3" stroke="var(--stroke-0, #FBFBF8)" />
          <path d="M1 22L60 50" id="Vector_4" stroke="var(--stroke-0, #FBFBF8)" />
          <path d="M119 22L60 50" id="Vector_5" stroke="var(--stroke-0, #FBFBF8)" />
          <path d="M1 22L60 4L119 22" id="Vector_6" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
          <path d="M6 20L60 8L114 20" id="Vector_7" opacity="0.5" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="0.7" />
        </g>
      </svg>
    </div>
  );
}

function TextFade() {
  return <div className="absolute bg-gradient-to-b from-[rgba(251,251,248,0)] h-[80px] left-0 to-[#fbfbf8] top-[116px] w-[340px]" data-name="Text Fade" />;
}

function EmergingCard() {
  return (
    <div className="absolute bg-[#fbfbf8] h-[196px] left-[25px] overflow-clip rounded-[20px] top-[241px] w-[340px]" data-name="Emerging Card">
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[28px] text-[#111] text-[20px] top-[28px] whitespace-nowrap">My darling Emma,</p>
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.65] left-[28px] text-[#111] text-[14px] top-[68px] w-[284px]">There are things I have always wanted to say to you, things that never seemed to find quite the right moment or the right words. Today, as you begin this beautiful new chapter, I want you to know — truly know — that I am with you.</p>
      <TextFade />
    </div>
  );
}

function CardEmergence() {
  return <div className="absolute bg-gradient-to-b from-[#111] h-[48px] left-[25px] to-[rgba(17,17,17,0)] top-[241px] w-[340px]" data-name="Card Emergence" />;
}

function ContinueReadingBtn() {
  return (
    <div className="absolute bg-[#4a6fa5] content-stretch flex h-[48px] items-center justify-center left-[105px] overflow-clip rounded-[24px] top-[740px] w-[180px]" data-name="Continue Reading Btn">
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#fbfbf8] text-[14px] whitespace-nowrap">Continue reading</p>
    </div>
  );
}

export default function CapsuleOpening() {
  return (
    <div className="bg-[#111] overflow-clip relative rounded-[20px] size-full" data-name="Capsule Opening">
      <Envelope />
      <div className="absolute h-[18px] left-[177px] top-[94px] w-[36px]" data-name="Flap Glow">
        <div className="absolute inset-[-66.67%_-33.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 42">
            <g filter="url(#filter0_f_56_6902)" id="Flap Glow">
              <ellipse cx="30" cy="21" fill="var(--fill-0, #4A6FA5)" fillOpacity="0.15" rx="18" ry="9" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="42" id="filter0_f_56_6902" width="60" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_56_6902" stdDeviation="6" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[195px] text-[#fbfbf8] text-[18px] text-center top-[190px] w-[300px]">From Surya, on your wedding day</p>
      <EmergingCard />
      <CardEmergence />
      <ContinueReadingBtn />
    </div>
  );
}