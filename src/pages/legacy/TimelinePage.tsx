import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { BottomSheet } from '../../components/ui/BottomSheet';

interface TimelineEvent {
  id: string;
  title: string;
  description?: string;
  year: number;
  type: 'born' | 'joined' | 'manual';
}

const QUICK_TEMPLATES = [
  'Got married', 'Had a child', 'Moved to a new city',
  'Started a new job', 'Graduated', 'Started a business',
  'Bought first home', 'Lost a loved one', 'Major travel',
  'Health milestone', 'Retired', 'Award or recognition',
];

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="3" width="14" height="13" rx="2" stroke="#6B7280" strokeWidth="1.3" />
      <path d="M2 7H16" stroke="#6B7280" strokeWidth="1.3" />
      <path d="M6 1V4M12 1V4" stroke="#6B7280" strokeLinecap="round" strokeWidth="1.3" />
    </svg>
  );
}
function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 2L10.5 6.8L15.5 6.8L11.4 9.6L12.9 14.4L9 11.6L5.1 14.4L6.6 9.6L2.5 6.8L7.5 6.8L9 2Z" fill="#4A6FA5" />
    </svg>
  );
}

export default function TimelinePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);

  // Add sheet
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newYear, setNewYear] = useState(String(new Date().getFullYear()));
  const [newDesc, setNewDesc] = useState('');

  // Detail / edit / delete sheet
  const [detailEvent, setDetailEvent] = useState<TimelineEvent | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editYear, setEditYear] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const buildEvents = async () => {
    if (!user?.id) return;
    setLoading(true);

    const { data: userData } = await supabase
      .from('users')
      .select('year_of_birth, city, created_at')
      .eq('id', user.id)
      .single();

    const all: TimelineEvent[] = [];

    if (userData?.year_of_birth) {
      const cityLabel = userData.city ? ` in ${userData.city}` : '';
      all.push({ id: 'born', title: `Born${cityLabel}`, description: 'Where your story begins', year: userData.year_of_birth, type: 'born' });
    }
    if (userData?.created_at) {
      all.push({ id: 'joined', title: 'Started Afterword', description: 'Your legacy begins here', year: new Date(userData.created_at).getFullYear(), type: 'joined' });
    }

    const raw = localStorage.getItem(`timeline_events_${user.id}`);
    if (raw) {
      try { all.push(...(JSON.parse(raw) as TimelineEvent[])); } catch {}
    }

    all.sort((a, b) => a.year - b.year);
    setEvents(all);
    setLoading(false);
  };

  useEffect(() => { buildEvents(); }, [user?.id]);

  const handleAddEvent = () => {
    if (!newTitle.trim() || !user?.id) return;
    const event: TimelineEvent = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      description: newDesc.trim() || undefined,
      year: parseInt(newYear) || new Date().getFullYear(),
      type: 'manual',
    };
    const key = `timeline_events_${user.id}`;
    const existing: TimelineEvent[] = JSON.parse(localStorage.getItem(key) ?? '[]');
    existing.push(event);
    localStorage.setItem(key, JSON.stringify(existing));
    setNewTitle(''); setNewYear(String(new Date().getFullYear())); setNewDesc('');
    setAddOpen(false);
    buildEvents();
  };

  const openDetail = (event: TimelineEvent) => {
    setDetailEvent(event);
    setEditMode(false);
    setEditTitle(event.title);
    setEditYear(String(event.year));
    setEditDesc(event.description ?? '');
  };

  const handleSaveEdit = () => {
    if (!detailEvent || !user?.id || !editTitle.trim()) return;
    const key = `timeline_events_${user.id}`;
    const existing: TimelineEvent[] = JSON.parse(localStorage.getItem(key) ?? '[]');
    const updated = existing.map((e) =>
      e.id === detailEvent.id
        ? { ...e, title: editTitle.trim(), year: parseInt(editYear) || e.year, description: editDesc.trim() || undefined }
        : e
    );
    localStorage.setItem(key, JSON.stringify(updated));
    setDetailEvent(null);
    setEditMode(false);
    buildEvents();
  };

  const handleDeleteEvent = (id: string) => {
    if (!user?.id) return;
    const key = `timeline_events_${user.id}`;
    const existing: TimelineEvent[] = JSON.parse(localStorage.getItem(key) ?? '[]');
    localStorage.setItem(key, JSON.stringify(existing.filter((e) => e.id !== id)));
    setDetailEvent(null);
    buildEvents();
  };

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      <div className="px-6 pt-14 pb-2">
        <button onClick={() => navigate('/legacy')} className="mb-4 w-8 h-8 flex items-center justify-center">
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M8.5 1.5L1.5 8.5L8.5 15.5" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="font-scholar italic text-[36px] text-night leading-none">Life timeline</p>
        <p className="text-mid-grey text-[13px] mt-2">A journey told in moments.</p>
      </div>

      <div className="px-6 mt-6 pb-6">
        {loading ? (
          <div className="flex flex-col gap-3">
            {[0, 1, 2].map((i) => <div key={i} className="ml-[52px] h-[68px] bg-mist rounded-2xl animate-pulse" />)}
          </div>
        ) : (
          <div className="relative">
            {events.length > 1 && (
              <div className="absolute w-[1.5px] bg-night/15 rounded-full" style={{ left: 43, top: 18, bottom: 18 }} />
            )}
            <div className="flex flex-col gap-3">
              {events.map((event) => (
                <div key={event.id} className="flex items-start">
                  <div className="w-[36px] shrink-0 pt-[13px] text-right">
                    <span className="text-[11px] font-medium text-mid-grey">{event.year}</span>
                  </div>
                  <div className="w-[16px] shrink-0 flex justify-center pt-[18px]">
                    <div className={`w-[8px] h-[8px] rounded-full ${event.type === 'joined' ? 'bg-deep-blue' : 'bg-night'}`} />
                  </div>
                  <button
                    className="flex-1 min-w-0 bg-white border border-mist rounded-2xl p-3 flex items-center gap-3 text-left active:bg-mist/20"
                    onClick={() => event.type === 'manual' ? openDetail(event) : undefined}
                  >
                    <div className="w-9 h-9 rounded-full bg-mist flex items-center justify-center shrink-0">
                      {event.type === 'joined' ? <StarIcon /> : <CalendarIcon />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-scholar italic text-[15px] text-night leading-tight">{event.title}</p>
                      <p className="text-mid-grey text-[11px] mt-0.5">
                        {event.year}{event.description ? ` · ${event.description}` : ''}
                      </p>
                    </div>
                    {event.type === 'manual' && (
                      <svg width="7" height="12" viewBox="0 0 7 12" fill="none" className="shrink-0">
                        <path d="M1 1L6 6L1 11" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                </div>
              ))}
              <div className="flex items-start">
                <div className="w-[36px] shrink-0" /><div className="w-[16px] shrink-0" />
                <button onClick={() => setAddOpen(true)} className="flex-1 py-3 text-left">
                  <span className="text-deep-blue text-[13px] font-medium">+ Add a life moment</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <button onClick={() => setAddOpen(true)} className="fixed bottom-24 right-5 w-14 h-14 bg-deep-blue rounded-full flex items-center justify-center shadow-lg z-30">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 3V19" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M3 11H19" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Add sheet */}
      <BottomSheet open={addOpen} onClose={() => setAddOpen(false)}>
        <div className="px-5 pt-4 pb-8 flex flex-col gap-3">
          <p className="font-scholar italic text-[20px] text-night">Add a life moment</p>
          <div>
            <p className="text-mid-grey text-[11px] uppercase tracking-widest mb-2">Quick add</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_TEMPLATES.map((t) => (
                <button key={t} onClick={() => setNewTitle(t)}
                  className={`px-3 py-1.5 rounded-full text-[12px] transition-colors ${newTitle === t ? 'bg-night text-canvas' : 'bg-white border border-mist text-night'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="What happened?"
            className="bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night font-scholar italic text-[15px] placeholder:text-mid-grey outline-none w-full" />
          <input type="number" value={newYear} onChange={(e) => setNewYear(e.target.value)} placeholder={String(new Date().getFullYear())} min="1900" max={new Date().getFullYear()}
            className="bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] placeholder:text-mid-grey outline-none w-full" />
          <textarea value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="A short description… (optional)"
            className="bg-white border border-mist rounded-[14px] p-4 text-night text-[13px] placeholder:text-mid-grey outline-none resize-none h-[72px] w-full" />
          <button onClick={handleAddEvent} disabled={!newTitle.trim()} className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium disabled:opacity-40">
            Add to timeline
          </button>
        </div>
      </BottomSheet>

      {/* Detail / edit / delete sheet */}
      <BottomSheet open={!!detailEvent} onClose={() => { setDetailEvent(null); setEditMode(false); }}>
        {detailEvent && (
          <div className="px-5 pt-4 pb-8 flex flex-col gap-4">
            {!editMode ? (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-scholar italic text-[22px] text-night">{detailEvent.title}</p>
                    <p className="text-mid-grey text-[13px] mt-1">
                      {detailEvent.year}{detailEvent.description ? ` · ${detailEvent.description}` : ''}
                    </p>
                  </div>
                  <button onClick={() => setEditMode(true)} className="text-deep-blue text-[13px] font-medium mt-1">
                    Edit
                  </button>
                </div>
                <div className="border-t border-mist" />
                <button onClick={() => handleDeleteEvent(detailEvent.id)}
                  className="w-full h-12 rounded-full border border-coral text-coral text-[14px] font-medium">
                  Remove from timeline
                </button>
                <button onClick={() => setDetailEvent(null)} className="text-mid-grey text-[13px] text-center">Cancel</button>
              </>
            ) : (
              <>
                <p className="font-scholar italic text-[20px] text-night">Edit moment</p>
                <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="What happened?"
                  className="bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night font-scholar italic text-[15px] placeholder:text-mid-grey outline-none w-full" />
                <input type="number" value={editYear} onChange={(e) => setEditYear(e.target.value)} min="1900" max={new Date().getFullYear()}
                  className="bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] outline-none w-full" />
                <textarea value={editDesc} onChange={(e) => setEditDesc(e.target.value)} placeholder="A short description… (optional)"
                  className="bg-white border border-mist rounded-[14px] p-4 text-night text-[13px] placeholder:text-mid-grey outline-none resize-none h-[72px] w-full" />
                <div className="flex gap-3">
                  <button onClick={() => setEditMode(false)} className="flex-1 h-12 rounded-full border border-mist text-night text-[14px]">Cancel</button>
                  <button onClick={handleSaveEdit} disabled={!editTitle.trim()}
                    className="flex-1 h-12 bg-night rounded-full text-canvas text-[14px] font-medium disabled:opacity-40">
                    Save changes
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
