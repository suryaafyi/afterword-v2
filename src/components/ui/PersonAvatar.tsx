type AvatarColor = 'deep-blue' | 'coral' | 'cornflower' | 'pear';

const COLOR_MAP: Record<AvatarColor, { bg: string; text: string }> = {
  'deep-blue':  { bg: 'bg-deep-blue',  text: 'text-canvas' },
  'coral':      { bg: 'bg-coral',      text: 'text-canvas' },
  'cornflower': { bg: 'bg-cornflower', text: 'text-canvas' },
  'pear':       { bg: 'bg-pear',       text: 'text-night'  },
};

interface PersonAvatarProps {
  name: string;
  color?: AvatarColor;
  showLabels?: boolean;
  relationship?: string;
  photoUrl?: string;
}

export function PersonAvatar({ name, color = 'deep-blue', showLabels = false, relationship, photoUrl }: PersonAvatarProps) {
  const { bg, text } = COLOR_MAP[color];
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <div className="flex flex-col items-center gap-1 shrink-0">
      <div className={`w-11 h-11 rounded-full ${bg} flex items-center justify-center overflow-hidden`}>
        {photoUrl ? (
          <img src={photoUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span className={`font-scholar italic text-lg ${text}`}>{initial}</span>
        )}
      </div>
      {showLabels && (
        <>
          <span className="text-night text-[12px] font-medium leading-tight text-center max-w-[60px] truncate">{name}</span>
          {relationship && (
            <span className="text-mid-grey text-[10px] leading-tight text-center">{relationship}</span>
          )}
        </>
      )}
    </div>
  );
}
