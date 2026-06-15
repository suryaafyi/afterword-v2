import { useNavigate } from 'react-router';
import { BottomSheet } from '../ui/BottomSheet';
import svgPaths from '../../imports/BottomSheet/svg-taohz70ija';

interface QuickAddSheetProps {
  open: boolean;
  onClose: () => void;
}

function IconStory() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path clipRule="evenodd" d={svgPaths.p38f53c00} fill="#FBFBF8" fillRule="evenodd" />
      <path d={svgPaths.p3e2e1a80} fill="#FBFBF8" />
    </svg>
  );
}

function IconMemory() {
  return (
    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" className="shrink-0">
      <path d={svgPaths.p384d4e00} fill="#111111" />
      <path d={svgPaths.p789500} fill="#111111" />
    </svg>
  );
}

function IconVoice() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[8.33%_18.75%]">
        <div className="absolute inset-[-5%_-6.67%]">
          <svg className="block size-full" fill="none" viewBox="0 0 17 22">
            <path d={svgPaths.p3ff37a00} stroke="#FBFBF8" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p1150b400} stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IconLetter() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d={svgPaths.p1a7154f0} stroke="#FBFBF8" strokeWidth="1.5" />
      <path d="M3 9L12 15L21 9" stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function IconCapsule() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d={svgPaths.p1b592880} stroke="#FBFBF8" strokeWidth="1.5" />
      <path d="M16 13.5H8" stroke="#FBFBF8" strokeLinecap="round" strokeWidth="1.5" />
      <path d="M2.5 8L6 4H18L21.5 8" stroke="#FBFBF8" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function IconVault() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d={svgPaths.p2f65ea00} stroke="#111111" strokeWidth="1.5" />
      <path d={svgPaths.p372f1680} stroke="#111111" strokeLinecap="round" strokeWidth="1.5" />
      <path d={svgPaths.p23d86d00} fill="#111111" />
    </svg>
  );
}

export function QuickAddSheet({ open, onClose }: QuickAddSheetProps) {
  const navigate = useNavigate();

  const go = (path: string) => { onClose(); navigate(path); };

  return (
    <BottomSheet open={open} onClose={onClose}>
      <div className="relative" style={{ height: 336 }}>
        <p className="absolute font-scholar italic leading-[1.3] left-[20px] text-night text-[20px] top-[32px] whitespace-nowrap">
          What do you want to add?
        </p>

        {/* Row 1 */}
        <button onClick={() => go('/legacy/interview')}
          className="absolute bg-deep-blue flex flex-col gap-[8px] h-[72px] items-start left-[28px] p-[12px] rounded-[14px] top-[80px] w-[163px]">
          <IconStory />
          <span className="font-scholar italic text-canvas text-[14px] leading-[1.65]">Story</span>
        </button>
        <button onClick={() => go('/legacy/memories/new')}
          className="absolute bg-pear flex flex-col gap-[8px] h-[72px] items-start left-[199px] p-[12px] rounded-[14px] top-[80px] w-[163px]">
          <IconMemory />
          <span className="font-scholar italic text-night text-[14px] leading-[1.65]">Memory</span>
        </button>

        {/* Row 2 */}
        <button onClick={() => go('/legacy/interview')}
          className="absolute bg-cornflower flex flex-col gap-[8px] h-[72px] items-start left-[28px] p-[12px] rounded-[14px] top-[160px] w-[163px]">
          <IconVoice />
          <span className="font-scholar italic text-canvas text-[14px] leading-[1.65]">Voice Note</span>
        </button>
        <button onClick={() => go('/legacy/capsule/new')}
          className="absolute bg-coral flex flex-col gap-[8px] h-[72px] items-start left-[199px] p-[12px] rounded-[14px] top-[160px] w-[163px]">
          <IconLetter />
          <span className="font-scholar italic text-canvas text-[14px] leading-[1.65]">Letter</span>
        </button>

        {/* Row 3 */}
        <button onClick={() => go('/legacy/capsule/new')}
          className="absolute bg-night flex flex-col gap-[8px] h-[72px] items-start left-[28px] p-[12px] rounded-[14px] top-[240px] w-[163px]">
          <IconCapsule />
          <span className="font-scholar italic text-canvas text-[14px] leading-[1.65]">Capsule</span>
        </button>
        <button onClick={() => go('/vault')}
          className="absolute bg-mist flex flex-col gap-[8px] h-[72px] items-start left-[199px] p-[12px] rounded-[14px] top-[240px] w-[163px]">
          <IconVault />
          <span className="font-scholar italic text-night text-[14px] leading-[1.65]">Vault Item</span>
        </button>
      </div>
    </BottomSheet>
  );
}
