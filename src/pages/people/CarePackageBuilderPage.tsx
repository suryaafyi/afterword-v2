import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { BookOpen, ImageIcon, Archive, Package, Pencil, Mic } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { BottomSheet } from '../../components/ui/BottomSheet';

interface Recipient {
  id: string;
  name: string;
  personal_message: string | null;
  voice_note_url: string | null;
  shared_content_flags?: {
    memories: boolean;
    stories: boolean;
    vault: boolean;
    capsules: boolean;
  };
}

interface Story { id: string; title: string; created_at: string; }
interface Memory { id: string; title: string; photo_urls?: string[]; created_at: string; }
interface Capsule { id: string; body: string | null; trigger_type: string | null; trigger_event: string | null; }

const DEFAULT_FLAGS = { memories: true, stories: true, vault: false, capsules: true };

export default function CarePackageBuilderPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [recipient, setRecipient] = useState<Recipient | null>(null);
  const [capsules, setCapsules] = useState<Capsule[]>([]);
  const [stories, setStories] = useState<Story[]>([]);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [toggles, setToggles] = useState(DEFAULT_FLAGS);
  const [saving, setSaving] = useState(false);

  // View content sheets
  const [viewingContent, setViewingContent] = useState<'memories' | 'stories' | 'capsules' | null>(null);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const [rRes, cRes, sRes, mRes] = await Promise.all([
        supabase.from('recipients').select('*').eq('id', id).single(),
        supabase.from('capsules').select('*').eq('recipient_id', id).eq('user_id', user.id),
        supabase.from('stories').select('id, title, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('memories').select('id, title, photo_urls, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
      ]);
      setRecipient(rRes.data);
      setCapsules(cRes.data ?? []);
      setStories(sRes.data ?? []);
      setMemories(mRes.data ?? []);

      // Load saved flags from DB or localStorage fallback
      const dbFlags = rRes.data?.shared_content_flags;
      const localFlags = localStorage.getItem(`package_flags_${id}`);
      if (dbFlags && Object.keys(dbFlags).length > 0) {
        setToggles({ ...DEFAULT_FLAGS, ...dbFlags });
      } else if (localFlags) {
        setToggles({ ...DEFAULT_FLAGS, ...JSON.parse(localFlags) });
      }
    };
    load();
  }, [id]);

  const toggle = (key: keyof typeof toggles) =>
    setToggles((t) => ({ ...t, [key]: !t[key] }));

  const handleSave = async () => {
    if (!id) return;
    setSaving(true);

    // Save to localStorage immediately
    localStorage.setItem(`package_flags_${id}`, JSON.stringify(toggles));

    // Save to DB (shared_content_flags column)
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('recipients')
        .update({ shared_content_flags: toggles })
        .eq('id', id)
        .eq('user_id', user.id);
    }

    setSaving(false);
    navigate(`/people/${id}`);
  };

  const name = recipient?.name ?? '…';

  const getCapsuleLabel = (c: Capsule) => {
    if (c.trigger_type === 'on_passing') return 'Upon my passing';
    if (c.trigger_event) return c.trigger_event;
    return c.trigger_type ?? 'Sealed';
  };

  const ROWS: { key: keyof typeof toggles; label: string; Icon: React.ElementType; count: number; contentKey: 'memories' | 'stories' | 'capsules' | null }[] = [
    { key: 'memories', label: 'Memories',       Icon: ImageIcon,  count: memories.length, contentKey: 'memories' },
    { key: 'stories',  label: 'Stories',         Icon: BookOpen,   count: stories.length,  contentKey: 'stories'  },
    { key: 'vault',    label: 'Vault items',     Icon: Archive,    count: 0,               contentKey: null       },
    { key: 'capsules', label: 'Capsules',        Icon: Package,    count: capsules.length, contentKey: 'capsules' },
  ];

  return (
    <div className="min-h-full bg-canvas overflow-x-hidden">
      <div className="px-5 pt-14 pb-32">
        {/* Back */}
        <button onClick={() => navigate(`/people/${id}`)} className="w-6 h-6 flex items-center justify-center mb-4">
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M8.5 1.5L1.5 8.5L8.5 15.5" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <p className="font-scholar italic text-[28px] text-night leading-tight">{name}'s package</p>
        <p className="text-mid-grey text-[13px] mt-1">A curated collection of memories for {name}.</p>

        {/* Personal message card */}
        <div className="bg-white border border-mist rounded-2xl mt-5 p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="font-scholar italic text-[15px] text-night">Message to {name}</p>
            <button
              onClick={() =>
                navigate(`/legacy/letters/${id}`, {
                  state: { returnTo: `/people/${id}/package` },  // ← tells LetterComposerPage where to return
                })
              }
            >
              <Pencil size={15} className="text-deep-blue" />
            </button>
          </div>

          {recipient?.personal_message ? (
            <p className="font-scholar italic text-[13px] text-night/70 leading-[1.65] line-clamp-2">
              "{recipient.personal_message}"
            </p>
          ) : (
            <p className="font-scholar italic text-[13px] text-mid-grey">No message yet — tap the pencil to write one.</p>
          )}

          {/* Voice note indicator */}
          <div className="flex items-center gap-2 mt-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${recipient?.voice_note_url ? 'bg-coral' : 'bg-mist'}`}>
              <Mic size={14} color={recipient?.voice_note_url ? 'white' : '#6B7280'} />
            </div>
            <p className="text-night text-[12px]">
              {recipient?.voice_note_url ? 'Voice note added' : 'No voice note yet'}
            </p>
          </div>
        </div>

        {/* Shared content toggles */}
        <p className="font-scholar italic text-[20px] text-night mt-6 mb-2">Shared content</p>
        <div className="bg-white border border-mist rounded-2xl overflow-hidden">
          {ROWS.map(({ key, label, Icon, count, contentKey }, i) => (
            <div
              key={key}
              className={`flex items-center gap-3 h-[64px] px-4 ${i < ROWS.length - 1 ? 'border-b border-mist' : ''}`}
            >
              <div className="w-8 h-8 rounded-full bg-mist flex items-center justify-center shrink-0">
                <Icon size={15} className="text-mid-grey" />
              </div>

              {/* Label — tappable if there's content to view */}
              <button
                className="flex-1 text-left"
                onClick={() => contentKey && count > 0 && setViewingContent(contentKey)}
              >
                <span className="font-scholar italic text-[14px] text-night">{label}</span>
                {count > 0 && toggles[key] && (
                  <p className="text-deep-blue text-[10px] mt-0.5">
                    {count} {count === 1 ? label.slice(0, -1).toLowerCase() : label.toLowerCase()} shared
                    {contentKey ? ' · View →' : ''}
                  </p>
                )}
              </button>

              {/* Toggle */}
              <button
                onClick={() => toggle(key)}
                className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${toggles[key] ? 'bg-deep-blue' : 'bg-mist'}`}
              >
                <div className={`absolute top-[3px] w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${toggles[key] ? 'translate-x-[23px]' : 'translate-x-[3px]'}`} />
              </button>
            </div>
          ))}
        </div>

        {/* Capsules list — clickable */}
        {capsules.length > 0 && (
          <>
            <p className="font-scholar italic text-[20px] text-night mt-6 mb-2">Capsules</p>
            <div className="flex flex-col gap-2">
              {capsules.map((c) => (
                <div key={c.id} className="bg-white border border-mist rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-mist flex items-center justify-center shrink-0">
                    <Package size={14} className="text-mid-grey" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-scholar italic text-[14px] text-night truncate">
                      {c.body?.substring(0, 40) ?? 'Sealed message'}
                    </p>
                    <p className="text-mid-grey text-[11px] mt-0.5">{getCapsuleLabel(c)}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Fixed save button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-canvas border-t border-mist px-5 py-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full h-14 bg-night text-canvas rounded-full text-[16px] font-medium flex items-center justify-center disabled:opacity-60"
        >
          {saving
            ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
            : 'Save Package'}
        </button>
      </div>

      {/* ── View memories sheet ── */}
      <BottomSheet open={viewingContent === 'memories'} onClose={() => setViewingContent(null)}>
        <div className="px-5 pt-4 pb-8">
          <p className="font-scholar italic text-[20px] text-night mb-4">Shared memories</p>
          {memories.length === 0 ? (
            <p className="text-mid-grey text-[13px]">No memories yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {memories.slice(0, 6).map((m) => {
                const url = Array.isArray(m.photo_urls) ? m.photo_urls[0] : null;
                return (
                  <div key={m.id} className="h-[100px] rounded-[12px] overflow-hidden relative">
                    {url ? <img src={url} alt={m.title} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-mist" />}
                    <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/60" />
                    <p className="absolute bottom-1.5 left-2 font-scholar italic text-canvas text-[11px] truncate right-2">{m.title}</p>
                  </div>
                );
              })}
            </div>
          )}
          {memories.length > 6 && (
            <p className="text-mid-grey text-[12px] text-center mt-3">+{memories.length - 6} more memories</p>
          )}
        </div>
      </BottomSheet>

      {/* ── View stories sheet ── */}
      <BottomSheet open={viewingContent === 'stories'} onClose={() => setViewingContent(null)}>
        <div className="px-5 pt-4 pb-8">
          <p className="font-scholar italic text-[20px] text-night mb-4">Shared stories</p>
          {stories.length === 0 ? (
            <p className="text-mid-grey text-[13px]">No stories yet.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {stories.slice(0, 8).map((s) => (
                <div key={s.id} className="flex items-center gap-3 h-[44px] border-b border-mist last:border-0">
                  <div className="w-6 h-6 rounded-full bg-mist flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <rect x="1" y="1" width="7" height="10" rx="1" stroke="#6B7280" strokeWidth="1" />
                      <path d="M3 4H6M3 6H6M3 8H5" stroke="#6B7280" strokeWidth="0.8" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="font-scholar italic text-[14px] text-night flex-1 truncate">{s.title}</p>
                  <p className="text-mid-grey text-[10px] shrink-0">
                    {new Date(s.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </BottomSheet>

      {/* ── View capsules sheet ── */}
      <BottomSheet open={viewingContent === 'capsules'} onClose={() => setViewingContent(null)}>
        <div className="px-5 pt-4 pb-8">
          <p className="font-scholar italic text-[20px] text-night mb-4">Capsules for {name}</p>
          {capsules.length === 0 ? (
            <p className="text-mid-grey text-[13px]">No capsules yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {capsules.map((c) => (
                <div key={c.id} className="bg-white border border-mist rounded-[14px] p-3 flex items-start gap-3">
                  <Package size={14} className="text-mid-grey shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="font-scholar italic text-[13px] text-night leading-[1.5] line-clamp-2">
                      {c.body?.substring(0, 80) ?? 'A sealed message'}
                    </p>
                    <p className="text-mid-grey text-[10px] mt-1">{getCapsuleLabel(c)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </BottomSheet>
    </div>
  );
}
