import { useNavigate } from 'react-router';

type ChapterType = 'my-story' | 'memories' | 'letters' | 'timeline' | 'capsules' | 'practical';
type CardSize = 'full' | 'mini';

const CHAPTER_CONFIG: Record<ChapterType, { label: string; miniLabel?: string; bg: string; text: string; path: string }> = {
  'my-story':   { label: 'My Story',              bg: 'bg-deep-blue',   text: 'text-canvas', path: '/legacy/stories'  },
  'memories':   { label: 'Memories',              bg: 'bg-pear',        text: 'text-night',  path: '/legacy/memories' },
  'letters':    { label: 'Letters to Loved Ones', miniLabel: 'Letters', bg: 'bg-coral',      text: 'text-canvas', path: '/legacy/letters'  },
  'timeline':   { label: 'Life Timeline',         bg: 'bg-cornflower', text: 'text-canvas', path: '/legacy/timeline' },
  'capsules':   { label: 'Capsules',              bg: 'bg-night',       text: 'text-canvas', path: '/legacy/capsules' },
  'practical':  { label: 'Practical Info',        bg: 'bg-mist',      text: 'text-night',  path: '/vault'          },
};

interface ChapterCardProps {
  chapter: ChapterType;
  size?: CardSize;
  count?: number;
  onClick?: () => void;
}

export function ChapterCard({ chapter, size = 'full', count, onClick }: ChapterCardProps) {
  const navigate = useNavigate();
  const { label, miniLabel, bg, text, path } = CHAPTER_CONFIG[chapter];

  const handleClick = onClick ?? (() => navigate(path));
  const displayLabel = size === 'mini' && miniLabel ? miniLabel : label;

  if (size === 'mini') {
    return (
      <button
        onClick={handleClick}
        className={`${bg} ${text} w-[116px] h-[60px] rounded-[14px] flex flex-col items-start justify-between p-3 shrink-0`}
      >
        <span className="font-scholar italic text-[13px] leading-tight">{displayLabel}</span>
        {count !== undefined && (
          <span className="text-[10px] opacity-65">{count}</span>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`${bg} ${text} w-full h-[72px] rounded-[14px] flex items-center justify-between px-4`}
    >
      <span className="font-scholar italic text-[17px]">{label}</span>
      {count !== undefined && (
        <span className="text-[12px] opacity-65">{count} entries</span>
      )}
    </button>
  );
}
