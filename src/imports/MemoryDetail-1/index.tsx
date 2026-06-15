import svgPaths from "./svg-fqos4pwiw0";
import imgPhoto from "./30464055259ae729c8fcef02508db202dbe5e192.png";

function Overlay() {
  return <div className="absolute bg-gradient-to-b from-[rgba(17,17,17,0)] h-[120px] left-0 to-[rgba(17,17,17,0.3)] top-[216px] w-[390px]" data-name="Overlay" />;
}

function Photo() {
  return (
    <div className="absolute h-[336px] left-0 overflow-clip rounded-bl-[14px] rounded-br-[14px] top-0 w-[390px]" data-name="Photo">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[14px] rounded-br-[14px] size-full" src={imgPhoto} />
      <Overlay />
    </div>
  );
}

function IconBack() {
  return (
    <div className="absolute left-[16px] size-[24px] top-[14px]" data-name="Icon/Back">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon/Back">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconMore() {
  return (
    <div className="absolute left-[350px] size-[24px] top-[14px]" data-name="Icon/More">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon/More">
          <path d={svgPaths.p30aafc00} fill="var(--fill-0, #FBFBF8)" id="Vector" />
          <path d={svgPaths.p3d728000} fill="var(--fill-0, #FBFBF8)" id="Vector_2" />
          <path d={svgPaths.p1ca5c380} fill="var(--fill-0, #FBFBF8)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute h-[52px] left-0 overflow-clip top-[44px] w-[390px]" data-name="Top Bar">
      <IconBack />
      <IconMore />
    </div>
  );
}

function Avatar() {
  return (
    <div className="bg-[#4a6fa5] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">A</p>
    </div>
  );
}

function Avatar1() {
  return (
    <div className="bg-[#f4845f] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">A</p>
    </div>
  );
}

function Avatar2() {
  return (
    <div className="bg-[#6aa6da] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar">
      <p className="[word-break:break-word] font-['Scholar:Italic',sans-serif] italic leading-[1.3] relative shrink-0 text-[#fbfbf8] text-[18px] whitespace-nowrap">A</p>
    </div>
  );
}

function Avatars() {
  return (
    <div className="absolute h-[52px] left-[24px] overflow-clip top-[466px] w-[342px]" data-name="Avatars">
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-0 p-[4px] top-0" data-name="Person Avatar">
        <Avatar />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[64px] p-[4px] top-0" data-name="Person Avatar">
        <Avatar1 />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[6px] items-center justify-center left-[128px] p-[4px] top-0" data-name="Person Avatar">
        <Avatar2 />
      </div>
    </div>
  );
}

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

function ActionButtons() {
  return (
    <div className="absolute content-stretch flex gap-[24px] items-center left-[24px] overflow-clip top-[780px]" data-name="Action Buttons">
      <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[28px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Add more photos</p>
      </div>
      <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[28px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#4a6fa5] text-[13px] whitespace-nowrap">Add voice note</p>
      </div>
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

function Left() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Left">
      <div className="flex flex-row items-end justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[4px] items-end justify-center px-[42px] py-[12px] relative size-full">
          <div className="h-[14px] relative shrink-0 w-[35px]" data-name="Time">
            <div className="absolute h-[14px] left-0 top-0 w-[35px]" data-name="9:41">
              <div className="[word-break:break-word] absolute flex flex-col font-['SF_Pro:Semibold',sans-serif] font-[590] inset-0 justify-center leading-[0] overflow-hidden text-[17px] text-center text-ellipsis text-white tracking-[-0.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[14px]">9:41</p>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 size-[14px]" data-name="Location">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[12px] top-1/2" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                <path d={svgPaths.pd277f80} fill="var(--fill-0, white)" id="Vector" />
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
          <path d={svgPaths.p32b81f0} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.pa041880} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p29615c00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.pdcf4a00} fill="var(--fill-0, white)" id="Vector_4" />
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
                  <path d={svgPaths.p33bfc700} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p22fc8780} fill="var(--fill-0, white)" />
                </g>
              </svg>
            </div>
          </div>
          <div className="h-[14px] relative shrink-0 w-[27px]" data-name="Battery">
            <div className="absolute h-[14px] left-0 top-0 w-[27px]" data-name="Exclude">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 14">
                <path d={svgPaths.p380fe600} fill="var(--fill-0, white)" id="Exclude" opacity="0.3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MemoryDetail() {
  return (
    <div className="bg-[#fbfbf8] overflow-clip relative rounded-[20px] size-full" data-name="Memory Detail">
      <Photo />
      <TopBar />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[24px] text-[#111] text-[24px] top-[356px] w-[342px]">Christmas morning, 2019</p>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[24px] not-italic text-[#6b7280] text-[12px] top-[401px] whitespace-nowrap">Dec 25, 2019</p>
      <div className="absolute bg-[#e1e5ac] content-stretch flex items-center justify-center left-[106px] px-[10px] py-[6px] rounded-[6px] top-[397px]" data-name="Delivery Badge">
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#111] text-[10px] whitespace-nowrap">Happy</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.3] left-[24px] not-italic text-[#6b7280] text-[11px] top-[442px] whitespace-nowrap">Who was there?</p>
      <Avatars />
      <p className="[word-break:break-word] absolute font-['Scholar:Italic',sans-serif] italic leading-[1.85] left-[24px] text-[#111] text-[16px] top-[538px] w-[342px]">The smell of pine and cinnamon always takes me back. Emma was four years old and convinced that she had heard reindeer on the roof the night before. Her face when she came downstairs and saw the presents — pure, unfiltered joy. Thomas was still half-asleep on the sofa but managed to get the camera in time.</p>
      <div className="absolute bg-white content-stretch flex gap-[10px] h-[56px] items-center left-[24px] px-[14px] py-[10px] rounded-[14px] top-[708px] w-[342px]" data-name="Voice Note Player">
        <div aria-hidden className="absolute border border-[#dbe3e9] border-solid inset-0 pointer-events-none rounded-[14px]" />
        <PlayButton />
        <Waveform />
        <p className="[word-break:break-word] font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">0:32</p>
      </div>
      <ActionButtons />
      <div className="absolute h-[76px] left-0 top-[768px] w-[390px]" data-name="Navigation Bar">
        <Bar />
        <CenterButton />
      </div>
      <div className="absolute content-stretch flex h-[47px] items-start justify-center left-0 top-0 w-[390px]" data-name="Status bar">
        <Left />
        <Frame />
        <Right />
      </div>
    </div>
  );
}