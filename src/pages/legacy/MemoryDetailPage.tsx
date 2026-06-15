import { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { PersonAvatar } from '../../components/ui/PersonAvatar';

interface Memory {
  id: string;
  title: string;
  body: string | null;
  photo_urls: string[] | null;
  people: string[] | null;
  mood: string | null;
  memory_date: string | null;
  voice_note_url: string | null;
  created_at: string;
}

interface Recipient {
  id: string;
  name: string;
  color: string | null;
}

const AVATAR_COLORS = ['deep-blue', 'coral', 'cornflower', 'pear'] as const;

const MOOD_COLORS: Record<string, string> = {
  Happy:       'bg-pear text-night',
  Nostalgic:   'bg-cornflower text-canvas',
  Joyful:      'bg-pear text-night',
  Tender:      'bg-coral text-canvas',
  Hopeful:     'bg-deep-blue text-canvas',
  Peaceful:    'bg-pear text-night',
  Bittersweet: 'bg-coral text-canvas',
};

function parsePhotoUrls(raw: string[] | string | null | undefined): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  try { return JSON.parse(raw as string); } catch { return []; }
}

export default function MemoryDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const [memory, setMemory] = useState<Memory | null>(null);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!user?.id || !id) return;
    const load = async () => {
      const { data: mem } = await supabase
        .from('memories')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

      setMemory(mem);

      // Fetch recipients for people[] IDs
      if (mem?.people && mem.people.length > 0) {
        const { data: recs } = await supabase
          .from('recipients')
          .select('id, name, color')
          .in('id', mem.people);
        setRecipients(recs ?? []);
      }

      setLoading(false);
    };
    load();
  }, [user?.id, id]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  if (loading) {
    return (
      <div className="size-full bg-canvas flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-mist border-t-deep-blue rounded-full animate-spin" />
      </div>
    );
  }

  if (!memory) {
    return (
      <div className="size-full bg-canvas flex flex-col items-center justify-center gap-3">
        <p className="font-scholar italic text-xl text-mid-grey">Memory not found</p>
        <button onClick={() => navigate('/legacy/memories')} className="text-deep-blue text-sm">← Back to Memories</button>
      </div>
    );
  }

  const photos = parsePhotoUrls(memory.photo_urls);
  const dateStr = memory.memory_date
    ? new Date(memory.memory_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : new Date(memory.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const moodClass = memory.mood ? (MOOD_COLORS[memory.mood] ?? 'bg-mist text-night') : '';

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      {/* Hero image */}
      {photos.length > 0 ? (
        <div className="relative w-full" style={{ height: 280 }}>
          <img src={photos[0]} alt={memory.title} className="w-full h-full object-cover" />
          {/* Gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-canvas to-transparent" />
          {/* Back button overlaid */}
          <button
            onClick={() => navigate('/legacy/memories')}
            className="absolute top-14 left-5 w-9 h-9 rounded-full bg-black/30 flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      ) : (
        /* No photo — plain top with back button */
        <div className="flex items-center px-6 pt-14 pb-2">
          <button onClick={() => navigate('/legacy/memories')} className="w-8 h-8 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      <div className="px-6 pt-4">
        {/* Title */}
        <p className="font-scholar italic text-[28px] text-night leading-tight">{memory.title}</p>

        {/* Date + mood */}
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <p className="text-mid-grey text-[12px]">{dateStr}</p>
          {memory.mood && (
            <span className={`text-[11px] px-3 py-1 rounded-full font-medium ${moodClass}`}>
              {memory.mood}
            </span>
          )}
        </div>

        {/* Who was there? */}
        {recipients.length > 0 && (
          <div className="mt-5">
            <p className="text-mid-grey text-[11px] uppercase tracking-widest mb-3">Who was there?</p>
            <div className="flex gap-3 flex-wrap">
              {recipients.map((r, i) => {
                const color = (r.color as typeof AVATAR_COLORS[number]) ?? AVATAR_COLORS[i % 4];
                return (
                  <PersonAvatar key={r.id} name={r.name} color={color} showLabels={true} />
                );
              })}
            </div>
          </div>
        )}

        {/* Additional photos grid */}
        {photos.length > 1 && (
          <div className="mt-5 grid grid-cols-3 gap-1 rounded-[14px] overflow-hidden">
            {photos.slice(1).map((url, i) => (
              <div key={i} className="h-[100px]">
                <img src={url} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}

        {/* Body text */}
        {memory.body && (
          <p className="font-scholar italic text-[17px] text-night leading-[1.85] mt-5 whitespace-pre-wrap">
            {memory.body}
          </p>
        )}

        {/* Voice note */}
        {memory.voice_note_url && (
          <>
            {/* Hidden audio element */}
            <audio
              ref={audioRef}
              src={memory.voice_note_url}
              onEnded={() => setPlaying(false)}
            />
            <div className="bg-white border border-mist rounded-2xl p-4 flex items-center gap-3 mt-6">
              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-deep-blue flex items-center justify-center shrink-0"
              >
                {playing ? (
                  <div className="flex gap-[3px]">
                    <div className="w-1 h-4 bg-canvas rounded-full" />
                    <div className="w-1 h-4 bg-canvas rounded-full" />
                  </div>
                ) : (
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
                    <path d="M1 1L11 7L1 13V1Z" fill="#FBFBF8" />
                  </svg>
                )}
              </button>
              <div className="flex flex-1 gap-[3px] items-center">
                {[3,5,8,4,7,9,3,6,5,4,8,3,7,5,6,4,8,3,5,7].map((h, i) => (
                  <div
                    key={i}
                    className={`rounded-full w-1 transition-colors ${playing ? 'bg-deep-blue' : 'bg-mid-grey/50'}`}
                    style={{ height: h * 1.8 }}
                  />
                ))}
              </div>
              <p className="text-mid-grey text-[12px] shrink-0">Voice note</p>
            </div>
          </>
        )}

        {/* Action buttons */}
        <div className="flex gap-2 mt-6">
          <button
            onClick={() => navigate('/legacy/capsule/new')}
            className="flex-1 h-11 rounded-full border border-mist flex items-center justify-center gap-2 text-night text-[13px]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Add to capsule
          </button>
          <button className="flex-1 h-11 rounded-full border border-mist flex items-center justify-center gap-2 text-night text-[13px]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
