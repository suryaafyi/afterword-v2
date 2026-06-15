import svgPaths from "./svg-xgfdd0ca55";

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

function TopBar() {
  return (
    <div className="h-[52px] overflow-clip relative shrink-0 w-[390px]" data-name="Top Bar">
      <IconBack />
    </div>
  );
}

function Status() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Status">
      <div className="content-stretch flex h-[47px] items-start justify-center relative shrink-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
      <TopBar />
    </div>
  );
}

function Head() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Head">
      <p className="font-['Scholar:Italic',sans-serif] italic leading-[1.2] relative shrink-0 text-[#111] text-[32px] w-full">Nithyashri</p>
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[13px] w-full">Daughter</p>
    </div>
  );
}

function Eye() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="eye">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="eye">
          <path d={svgPaths.p1859bb40} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
          <path d={svgPaths.p37d52040} id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#111] flex-[1_0_0] h-[56px] min-w-px relative rounded-[28px]" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[6px] items-center justify-center px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#fbfbf8] text-[15px] text-center whitespace-nowrap">Preview as Emma</p>
          <Eye />
        </div>
      </div>
    </div>
  );
}

function PreviewAsEmma() {
  return (
    <div className="content-stretch flex h-[56px] items-center py-[21px] relative shrink-0 w-[167px]" data-name="Preview as Emma">
      <Button />
    </div>
  );
}

function Edit() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="edit">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="edit">
          <path d={svgPaths.p374f8480} id="Vector" stroke="var(--stroke-0, #111111)" strokeLinejoin="round" strokeWidth="1.3" />
          <path d="M8.5 3L11 5.5" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] h-[56px] items-center justify-center px-[16px] relative rounded-[28px] shrink-0 w-[167px]" data-name="Button">
      <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[15px] text-center whitespace-nowrap">Edit package</p>
      <Edit />
    </div>
  );
}

function EditPackage() {
  return (
    <div className="content-stretch flex h-[56px] items-center py-[21px] relative shrink-0 w-[167px]" data-name="Edit package">
      <Button1 />
    </div>
  );
}

function ButtonRow() {
  return (
    <div className="content-stretch flex gap-[8px] h-[56px] items-start overflow-clip relative shrink-0 w-full" data-name="Button Row">
      <PreviewAsEmma />
      <EditPackage />
    </div>
  );
}

function Check() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_45_4804)" id="check">
          <path d={svgPaths.p25566600} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M6 10L9 13L14 7" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_45_4804">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Left1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-name="Left">
      <Check />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">My life story</p>
    </div>
  );
}

function MyLifeStory() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between overflow-clip relative shrink-0 w-full" data-name="My life story">
      <Left1 />
    </div>
  );
}

function Check1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_45_4804)" id="check">
          <path d={svgPaths.p25566600} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M6 10L9 13L14 7" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_45_4804">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Left2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-name="Left">
      <Check1 />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Video message</p>
    </div>
  );
}

function VideoMessage() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Video message">
      <Left2 />
    </div>
  );
}

function Check2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_45_4804)" id="check">
          <path d={svgPaths.p25566600} fill="var(--fill-0, #4A6FA5)" id="Vector" />
          <path d="M6 10L9 13L14 7" id="Vector_2" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_45_4804">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Left3() {
  return (
    <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-name="Left">
      <Check2 />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Letter for milestones</p>
    </div>
  );
}

function LetterForMilestones() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Letter for milestones">
      <Left3 />
    </div>
  );
}

function HaveAccess() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[342px]" data-name="Have Access">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[20px] w-full">What Emma has</p>
      <MyLifeStory />
      <VideoMessage />
      <LetterForMilestones />
    </div>
  );
}

function Dash() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="dash">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_45_4796)" id="dash">
          <path d={svgPaths.p2ac3bc00} id="Vector" stroke="var(--stroke-0, #DBE3E9)" strokeWidth="1.2" />
          <path d="M6 10H14" id="Vector_2" stroke="var(--stroke-0, #DBE3E9)" strokeLinecap="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_4796">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Left4() {
  return (
    <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-name="Left">
      <Dash />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Voice notes</p>
    </div>
  );
}

function VoiceNotes() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Voice notes">
      <Left4 />
      <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[28px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Add →</p>
      </div>
    </div>
  );
}

function Dash1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="dash">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_45_4796)" id="dash">
          <path d={svgPaths.p2ac3bc00} id="Vector" stroke="var(--stroke-0, #DBE3E9)" strokeWidth="1.2" />
          <path d="M6 10H14" id="Vector_2" stroke="var(--stroke-0, #DBE3E9)" strokeLinecap="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_4796">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Left5() {
  return (
    <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-name="Left">
      <Dash1 />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Memory album</p>
    </div>
  );
}

function MemoryAlbum() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Memory album">
      <Left5 />
      <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[28px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Add →</p>
      </div>
    </div>
  );
}

function Dash2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="dash">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_45_4796)" id="dash">
          <path d={svgPaths.p2ac3bc00} id="Vector" stroke="var(--stroke-0, #DBE3E9)" strokeWidth="1.2" />
          <path d="M6 10H14" id="Vector_2" stroke="var(--stroke-0, #DBE3E9)" strokeLinecap="round" strokeWidth="1.6" />
        </g>
        <defs>
          <clipPath id="clip0_45_4796">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Left6() {
  return (
    <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-name="Left">
      <Dash2 />
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.65] relative shrink-0 text-[#111] text-[14px] whitespace-nowrap">Financial summary</p>
    </div>
  );
}

function FinancialSummary() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Financial summary">
      <Left6 />
      <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[28px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Add →</p>
      </div>
    </div>
  );
}

function HaveNotAccess() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[342px]" data-name="Have not access">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#111] text-[20px] w-full">What Emma is missing</p>
      <VoiceNotes />
      <MemoryAlbum />
      <FinancialSummary />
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
    <div className="relative shrink-0 size-[24px]" data-name="people">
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

export default function RecipientDetailEmma() {
  return (
    <div className="bg-[#fbfbf8] content-stretch flex flex-col gap-[24px] items-center overflow-clip px-[24px] relative rounded-[20px] size-full" data-name="Recipient Detail – Emma">
      <Status />
      <Head />
      <ButtonRow />
      <HaveAccess />
      <HaveNotAccess />
      <div className="absolute h-[76px] left-0 top-[768px] w-[390px]" data-name="Navigation Bar">
        <Bar />
        <CenterButton />
      </div>
    </div>
  );
}