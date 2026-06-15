import { useState, useRef } from 'react';

interface Story { id: string; title: string; body: string; created_at: string; mood?: string; }
interface Memory { id: string; title: string; photo_urls?: string[]; body?: string; created_at: string; }
interface Capsule { id: string; body: string | null; trigger_type: string | null; trigger_date: string | null; trigger_event: string | null; voice_note_url?: string | null; }
interface Recipient { id: string; name: string; personal_message: string | null; voice_note_url: string | null; }
interface Owner { full_name: string | null; vault_status?: string; }

interface RecipientViewData {
  owner: Owner;
  recipient: Recipient;
  stories: Story[];
  memories: Memory[];
  capsules: Capsule[];
}

interface RecipientViewProps {
  data: RecipientViewData;
  isPreview?: boolean;
  token?: string;
  vaultUnlocked?: boolean;
}

// ── Capsule timing ──────────────────────────────────────────────
function isCapsuleOpen(capsule: Capsule, vaultUnlocked: boolean): boolean {
  if (capsule.trigger_type === 'on_passing') return vaultUnlocked;
  if (capsule.trigger_type === 'date' || capsule.trigger_type === 'on_date') {
    if (!capsule.trigger_date) return false;
    return new Date() >= new Date(capsule.trigger_date + 'T00:00:00');
  }
  // 'event' — not auto-detectable for most events
  if (capsule.trigger_type === 'event') {
    // Already manually unlocked by trusted contact
    if ((capsule as any).manually_unlocked) return true;
    
    const event = capsule.trigger_event?.toLowerCase() ?? '';
    
    // Birthday — check if today is recipient's birthday (need recipient birthdate in DB)
    // For now: not auto-detectable, stays sealed until manual unlock
    if (event.includes('birthday') || event.includes('anniversary')) {
      // Could compute here if you store the date
      return false; // sealed until trusted contact unlocks
    }
    
    return false; // all other life events: sealed
  }
  return false;
}

function getTriggerLabel(capsule: Capsule): string {
  if (capsule.trigger_type === 'on_passing') return 'Upon my passing';
  if ((capsule.trigger_type === 'date' || capsule.trigger_type === 'on_date') && capsule.trigger_date) {
    return new Date(capsule.trigger_date + 'T00:00:00').toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric',
    });
  }
  return capsule.trigger_event ?? 'A life event';
}

// ── Parchment full letter ────────────────────────────────────────
function ParchmentSheet({ recipient, owner, onClose }: {
  recipient: Recipient;
  owner: Owner;
  onClose: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const RULING = Array.from({ length: 18 }, (_, i) => i * 28);

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: '#2C1810', maxWidth: 390, margin: '0 auto', left: 0, right: 0 }}>
      {/* Top bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-5 pt-12 pb-3">
        <button onClick={onClose}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M16 5L5 17M5 5L16 17" stroke="#FBFBF8" strokeOpacity="0.6" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </button>
        <p className="text-canvas/40 text-[13px]">Letter from {owner.full_name?.split(' ')[0]}</p>
        <div className="w-8" />
      </div>

      {/* Parchment card */}
      <div className="flex-1 min-h-0 mx-4 mb-4 rounded-[20px] overflow-hidden flex flex-col" style={{ backgroundColor: '#F7EDD8' }}>
        {/* Header strip */}
        <div className="flex-shrink-0 h-[44px] border-b flex items-center justify-center" style={{ borderColor: '#D4B896' }}>
          <p className="text-[10px] font-medium tracking-[0.2em] uppercase" style={{ color: '#8B5E3C' }}>
            A LETTER FOR {recipient?.name?.toUpperCase() ?? 'YOU'}
          </p>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-4">
          <p className="font-scholar italic text-[24px]" style={{ color: '#4A2C1A' }}>
            Dear {recipient?.name ?? 'you'},
          </p>

          {/* Ruling lines + text */}
          <div className="relative mt-4">
            {RULING.map((top) => (
              <div key={top} className="absolute left-0 right-0 h-[0.75px]" style={{ top, backgroundColor: 'rgba(212,184,150,0.55)' }} />
            ))}
            <p
              className="font-scholar italic text-[15px] leading-[28px] whitespace-pre-wrap relative z-10"
              style={{ color: '#4A2C1A' }}
            >
              {recipient.personal_message}
            </p>
          </div>

          {/* Voice note player */}
          {recipient.voice_note_url && (
            <div className="mt-6 pt-4 border-t" style={{ borderColor: '#D4B896' }}>
              <audio ref={audioRef} src={recipient.voice_note_url} onEnded={() => setPlaying(false)} />
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    if (playing) { audioRef.current?.pause(); setPlaying(false); }
                    else { audioRef.current?.play(); setPlaying(true); }
                  }}
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: '#F4845F' }}
                >
                  {playing
                    ? <div className="flex gap-[2px]"><div className="w-1 h-3.5 bg-white rounded-full" /><div className="w-1 h-3.5 bg-white rounded-full" /></div>
                    : <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1L9 6L1 11V1Z" fill="white" /></svg>
                  }
                </button>
                <div className="flex flex-1 gap-[2px] items-center">
                  {[3,5,8,4,6,9,3,7,5,4,8,3,6,5,7].map((h, i) => (
                    <div key={i} className="rounded-full w-[3px]" style={{ height: h * 1.8, backgroundColor: 'rgba(139,94,60,0.35)' }} />
                  ))}
                </div>
                <p className="text-[10px]" style={{ color: 'rgba(139,94,60,0.5)' }}>Voice note</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 flex items-center justify-between px-5 py-3" style={{ borderTop: '0.75px solid #D4B896' }}>
          <p className="text-[10px]" style={{ color: 'rgba(139,94,60,0.5)' }}>
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ border: '1px dashed rgba(139,94,60,0.3)' }}>
            <p className="text-[6px] text-center leading-tight" style={{ color: 'rgba(139,94,60,0.4)' }}>AFTER{'\n'}WORD</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Sealed Capsule Card ──────────────────────────────────────────
function SealedCapsuleCard({ capsule, ownerName }: { capsule: Capsule; ownerName: string }) {
  const label = getTriggerLabel(capsule);
  return (
    <div className="bg-canvas/10 rounded-2xl p-5 flex flex-col items-center gap-4 border border-canvas/20">
      {/* Envelope */}
      <div className="relative">
        <svg width="80" height="56" viewBox="0 0 80 56" fill="none" className="opacity-30">
          <rect x="1" y="1" width="78" height="54" rx="4" stroke="#FBFBF8" strokeWidth="1.2" />
          <path d="M1 15L40 35L79 15" stroke="#FBFBF8" strokeWidth="1.2" />
          <path d="M1 55L40 35" stroke="#FBFBF8" strokeWidth="0.8" />
          <path d="M79 55L40 35" stroke="#FBFBF8" strokeWidth="0.8" />
        </svg>
        {/* Wax seal */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-deep-blue flex items-center justify-center">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
            <rect x="1" y="2" width="8" height="5" rx="1" stroke="#FBFBF8" strokeWidth="1" />
            <path d="M3 7V9" stroke="#FBFBF8" strokeWidth="1" />
            <path d="M7 7V9" stroke="#FBFBF8" strokeWidth="1" />
            <path d="M2 9H8" stroke="#FBFBF8" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <div className="text-center">
        <p className="font-scholar italic text-[18px] text-canvas">From {ownerName}</p>
        <div className="bg-deep-blue rounded-full px-4 py-1.5 mt-2 inline-block">
          <p className="text-canvas text-[11px] font-medium">Opens {label}</p>
        </div>
      </div>

      <p className="font-scholar italic text-[13px] text-canvas/30 text-center">Waiting for the right moment.</p>
    </div>
  );
}

// ── Opened Capsule Card ──────────────────────────────────────────
function OpenedCapsuleCard({ capsule, ownerName, recipientName }: {
  capsule: Capsule;
  ownerName: string;
  recipientName: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const body = capsule.body ?? '';
  const preview = body.substring(0, 200);

  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-3">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect x="1" y="1" width="14" height="12" rx="2" stroke="#4A6FA5" strokeWidth="1.2" />
          <path d="M1 4L8 8.5L15 4" stroke="#4A6FA5" strokeWidth="1.2" />
        </svg>
        <p className="text-mid-grey text-[11px] uppercase tracking-widest">From {ownerName}</p>
      </div>
      <p className="font-scholar italic text-[22px] text-night leading-tight mb-3">
        My darling {recipientName},
      </p>
      <div className="border-t border-mist mb-3" />
      <p className="font-scholar italic text-[14px] text-night leading-[1.85]">
        {expanded ? body : preview}
        {!expanded && body.length > 200 && '…'}
      </p>
      {body.length > 200 && !expanded && (
        <button onClick={() => setExpanded(true)} className="text-deep-blue text-[12px] font-medium mt-2">
          Continue reading →
        </button>
      )}
    </div>
  );
}

// ── Tab icons ────────────────────────────────────────────────────
const TABS = [
  { key: 0, label: 'Home' },
  { key: 1, label: 'Stories' },
  { key: 2, label: 'Memories' },
  { key: 3, label: 'Capsules' },
] as const;

function TabIcon({ tabKey, active }: { tabKey: number; active: boolean }) {
  const c = active ? '#FBFBF8' : '#6B7280';
  if (tabKey === 0) return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 8L10 2L17 8V17C17 17.6 16.6 18 16 18H12V13H8V18H4C3.4 18 3 17.6 3 17V8Z" stroke={c} strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
  if (tabKey === 1) return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="2" width="10" height="16" rx="1.5" stroke={c} strokeWidth="1.3" />
      <path d="M7 6H11M7 9H11M7 12H9" stroke={c} strokeLinecap="round" strokeWidth="1.2" />
      <rect x="11" y="7" width="6" height="9" rx="1" stroke={c} strokeWidth="1.2" />
    </svg>
  );
  if (tabKey === 2) return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="4" width="16" height="13" rx="2" stroke={c} strokeWidth="1.3" />
      <circle cx="10" cy="10" r="3" stroke={c} strokeWidth="1.2" />
      <path d="M7 4V3C7 2.4 7.4 2 8 2H12C12.6 2 13 2.4 13 3V4" stroke={c} strokeWidth="1.2" />
    </svg>
  );
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 2H12L17 7V17C17 17.6 16.6 18 16 18H5C4.4 18 4 17.6 4 17V3C4 2.4 4.4 2 5 2Z" stroke={c} strokeWidth="1.3" />
      <path d="M12 2V7H17" stroke={c} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M10 11V15M8 13H12" stroke={c} strokeLinecap="round" strokeWidth="1.2" />
    </svg>
  );
}

// ── Main Component ───────────────────────────────────────────────
export default function RecipientView({
  data, isPreview = false, token, vaultUnlocked = false,
}: RecipientViewProps) {
  const { owner, recipient, stories = [], memories = [], capsules = [] } = data ?? {};
  const [tabIndex, setTabIndex] = useState(0);
  const [showFullLetter, setShowFullLetter] = useState(false);

  // Story detail sheet
  const [viewingStory, setViewingStory] = useState<Story | null>(null);
  // Memory detail sheet
  const [viewingMemory, setViewingMemory] = useState<Memory | null>(null);

  if (!owner) return null;
  const ownerFirst = owner?.full_name?.split(' ')[0] ?? 'them';

  function parsePhotos(raw: string[] | string | null | undefined): string[] {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    try { return JSON.parse(raw as string); } catch { return []; }
  }

  // ── HOME TAB ──────────────────────────────────────────────────
  const HomeTab = () => (
    <div className="bg-night min-h-full flex flex-col">
      <p className="font-scholar italic text-[18px] text-canvas/40 text-center pt-10">Afterword</p>
      {owner?.full_name && (
        <p className="text-canvas/25 text-[12px] text-center mt-1">From {owner.full_name}, for you</p>
      )}

      <div className="px-5 mt-6 pb-8">
        {/* Letter card */}
        {recipient?.personal_message ? (
          <div className="bg-white rounded-2xl p-5 mb-5">
            <p className="text-mid-grey text-[10px] uppercase tracking-widest mb-1">A letter for you</p>
            <p className="font-scholar italic text-[26px] text-night leading-tight">From {ownerFirst}</p>
            <div className="border-t border-mist my-3" />
            <p className="font-scholar italic text-[14px] text-night leading-[1.85] line-clamp-4">
              {recipient.personal_message}
            </p>

            {/* Voice note */}
            {recipient.voice_note_url && (
              <div className="bg-white border border-mist rounded-[12px] h-[48px] flex items-center gap-3 px-3 mt-3">
                <div className="w-8 h-8 rounded-full bg-deep-blue flex items-center justify-center shrink-0">
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1L9 6L1 11V1Z" fill="#FBFBF8" /></svg>
                </div>
                <div className="flex flex-1 gap-[2px] items-center">
                  {[3,5,8,4,6,9,3,7,5,4].map((h, i) => (
                    <div key={i} className="bg-mid-grey/40 rounded-full w-[3px]" style={{height: h * 1.5}} />
                  ))}
                </div>
                <p className="text-mid-grey text-[11px]">0:32</p>
              </div>
            )}

            <button onClick={() => setShowFullLetter(true)} className="text-deep-blue text-[12px] font-medium mt-3">
              Read full letter →
            </button>
          </div>
        ) : isPreview ? (
          <div className="bg-canvas/10 rounded-2xl p-4 mb-5 border border-canvas/20">
            <p className="font-scholar italic text-[14px] text-canvas/40 text-center leading-[1.5]">
              No personal message written yet — add one in Letters
            </p>
          </div>
        ) : null}

        {/* Chapter navigation cards */}
        {(stories.length > 0 || memories.length > 0 || capsules.length > 0) && (
          <p className="font-scholar italic text-[22px] text-canvas/70 mb-4 leading-[1.3]">
            Everything {ownerFirst} left for you
          </p>
        )}

        {stories.length > 0 && (
          <button
            onClick={() => setTabIndex(1)}
            className="w-full bg-deep-blue rounded-[16px] p-5 mb-2 flex items-center justify-between text-left"
          >
            <div>
              <p className="font-scholar italic text-[22px] text-canvas">My Story</p>
              <p className="text-canvas/60 text-[12px] mt-0.5">{stories.length} {stories.length === 1 ? 'entry' : 'entries'}</p>
            </div>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="opacity-40 shrink-0">
              <path d="M4 9H14M10 5L14 9L10 13" stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </button>
        )}

        {memories.length > 0 && (
          <button
            onClick={() => setTabIndex(2)}
            className="w-full bg-pear rounded-[16px] p-5 mb-2 flex items-center justify-between text-left"
          >
            <div>
              <p className="font-scholar italic text-[22px] text-night">Memories</p>
              <p className="text-night/60 text-[12px] mt-0.5">{memories.length} {memories.length === 1 ? 'memory' : 'memories'}</p>
            </div>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="opacity-40 shrink-0">
              <path d="M4 9H14M10 5L14 9L10 13" stroke="#111111" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </button>
        )}

        {capsules.length > 0 && (
          <button
            onClick={() => setTabIndex(3)}
            className="w-full bg-coral rounded-[16px] p-5 mb-2 flex items-center justify-between text-left"
          >
            <div>
              <p className="font-scholar italic text-[22px] text-canvas">Letters to Loved Ones</p>
              <p className="text-canvas/60 text-[12px] mt-0.5">{capsules.length} sealed {capsules.length === 1 ? 'capsule' : 'capsules'}</p>
            </div>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="opacity-40 shrink-0">
              <path d="M4 9H14M10 5L14 9L10 13" stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </button>
        )}

        {stories.length === 0 && memories.length === 0 && capsules.length === 0 && (
          <p className="font-scholar italic text-[16px] text-canvas/25 text-center mt-12">
            {isPreview ? 'Nothing shared yet — add content and toggle it on in the package builder.' : 'More is on the way…'}
          </p>
        )}
      </div>
    </div>
  );

  // ── STORIES TAB ───────────────────────────────────────────────
  const StoriesTab = () => (
    <div className="bg-night min-h-full px-5 pt-8 pb-4">
      <p className="font-scholar italic text-[22px] text-canvas/70 mb-4">{ownerFirst}'s stories</p>
      {stories.length === 0 ? (
        <p className="font-scholar italic text-[15px] text-canvas/25 text-center mt-16">No stories yet</p>
      ) : (
        <div className="flex flex-col gap-2">
          {stories.map((s) => (
            <button
              key={s.id}
              onClick={() => setViewingStory(s)}
              className="bg-canvas/10 rounded-xl p-4 text-left border border-canvas/10 active:bg-canvas/20"
            >
              <p className="font-scholar italic text-[16px] text-canvas leading-tight">{s.title}</p>
              <p className="text-canvas/40 text-[11px] mt-1">
                {new Date(s.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                {s.mood ? ` · ${s.mood}` : ''}
              </p>
              {s.body && (
                <p className="text-canvas/50 text-[13px] mt-2 line-clamp-2 font-scholar italic leading-[1.5]">
                  {s.body.substring(0, 120)}
                </p>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  // ── MEMORIES TAB ──────────────────────────────────────────────
  const MemoriesTab = () => (
    <div className="bg-night min-h-full px-5 pt-8 pb-4">
      <p className="font-scholar italic text-[22px] text-canvas/70 mb-4">{ownerFirst}'s memories</p>
      {memories.length === 0 ? (
        <p className="font-scholar italic text-[15px] text-canvas/25 text-center mt-16">No memories yet</p>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {memories.map((m) => {
            const photos = parsePhotos(m.photo_urls);
            return (
              <button
                key={m.id}
                onClick={() => setViewingMemory(m)}
                className="h-[140px] rounded-xl overflow-hidden relative"
                style={{ backgroundColor: 'rgba(251,251,248,0.08)' }}
              >
                {photos[0] ? (
                  <img src={photos[0]} alt={m.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg width="28" height="24" viewBox="0 0 28 24" fill="none" className="opacity-20">
                      <rect x="1" y="3" width="26" height="20" rx="3" stroke="#FBFBF8" strokeWidth="1.5" />
                      <circle cx="14" cy="13" r="5" stroke="#FBFBF8" strokeWidth="1.5" />
                    </svg>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <p className="absolute bottom-2 left-2 right-2 font-scholar italic text-canvas text-[12px] leading-tight truncate">
                  {m.title}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  // ── CAPSULES TAB ──────────────────────────────────────────────
  const CapsulesTab = () => (
    <div className="bg-night min-h-full px-5 pt-8 pb-4">
      <p className="font-scholar italic text-[22px] text-canvas/70 mb-4">Capsules for you</p>
      {capsules.length === 0 ? (
        <p className="font-scholar italic text-[15px] text-canvas/25 text-center mt-16">No capsules yet</p>
      ) : (
        <div className="flex flex-col gap-3">
          {capsules.map((c) => {
            const open = isCapsuleOpen(c, vaultUnlocked);
            return open ? (
              <OpenedCapsuleCard
                key={c.id}
                capsule={c}
                ownerName={ownerFirst}
                recipientName={recipient?.name ?? 'you'}
              />
            ) : (
              <SealedCapsuleCard key={c.id} capsule={c} ownerName={ownerFirst} />
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-night overflow-hidden">
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {tabIndex === 0 && <HomeTab />}
        {tabIndex === 1 && <StoriesTab />}
        {tabIndex === 2 && <MemoriesTab />}
        {tabIndex === 3 && <CapsulesTab />}
      </div>

      {/* Bottom tab bar */}
      <div className="flex-shrink-0 bg-night border-t border-canvas/10 h-[60px] flex items-center justify-around px-4">
        {TABS.map(({ key, label }) => {
          const active = tabIndex === key;
          return (
            <button key={key} onClick={() => setTabIndex(key)} className="flex flex-col items-center gap-0.5">
              {active && <div className="w-5 h-[2.5px] bg-deep-blue rounded-full mb-0.5" />}
              {!active && <div className="h-[2.5px] mb-0.5" />}
              <TabIcon tabKey={key} active={active} />
              <p className="text-[10px]" style={{ color: active ? '#FBFBF8' : '#6B7280' }}>{label}</p>
            </button>
          );
        })}
      </div>

      {/* ── Parchment full letter sheet ── */}
      {showFullLetter && recipient?.personal_message && (
        <ParchmentSheet recipient={recipient} owner={owner} onClose={() => setShowFullLetter(false)} />
      )}

      {/* ── Story detail sheet ── */}
      {viewingStory && (
        <div className="fixed inset-0 z-40 bg-night flex flex-col" style={{ maxWidth: 390, margin: '0 auto', left: 0, right: 0 }}>
          <div className="flex items-center justify-between px-5 pt-12 pb-4 flex-shrink-0">
            <button onClick={() => setViewingStory(null)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="#FBFBF8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
              </svg>
            </button>
            <p className="text-canvas/40 text-[12px]">Story by {ownerFirst}</p>
            <div className="w-8" />
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-8">
            <p className="font-scholar italic text-[28px] text-canvas leading-tight">{viewingStory.title}</p>
            <p className="text-canvas/40 text-[12px] mt-2">
              {new Date(viewingStory.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              {viewingStory.mood ? ` · ${viewingStory.mood}` : ''}
            </p>
            <div className="border-t border-canvas/20 my-4" />
            <p className="font-scholar italic text-[16px] text-canvas leading-[1.85] whitespace-pre-wrap">
              {viewingStory.body}
            </p>
          </div>
        </div>
      )}

      {/* ── Memory detail sheet ── */}
      {viewingMemory && (
        <div className="fixed inset-0 z-40 bg-night flex flex-col" style={{ maxWidth: 390, margin: '0 auto', left: 0, right: 0 }}>
          {/* Hero photo */}
          {parsePhotos(viewingMemory.photo_urls)[0] ? (
            <div className="relative flex-shrink-0" style={{ height: 240 }}>
              <img src={parsePhotos(viewingMemory.photo_urls)[0]} alt={viewingMemory.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/80 to-transparent" />
              <button onClick={() => setViewingMemory(null)} className="absolute top-12 left-4 w-9 h-9 rounded-full bg-black/40 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between px-5 pt-12 pb-4 flex-shrink-0">
              <button onClick={() => setViewingMemory(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="#FBFBF8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" /></svg>
              </button>
            </div>
          )}
          <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-8">
            <p className="font-scholar italic text-[26px] text-canvas leading-tight">{viewingMemory.title}</p>
            {viewingMemory.body && (
              <p className="font-scholar italic text-[15px] text-canvas/70 leading-[1.85] mt-4 whitespace-pre-wrap">{viewingMemory.body}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
