import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { PersonAvatar } from '../components/ui/PersonAvatar';

interface Story { id: string; title: string; created_at: string; }
interface Memory { id: string; title: string; photo_urls?: string[]; created_at: string; }
interface Recipient { id: string; name: string; relationship: string | null; color: string | null; }

const AVATAR_COLORS = ['deep-blue', 'coral', 'cornflower', 'pear'] as const;

export default function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [stories, setStories] = useState<Story[]>([]);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [recentTitles, setRecentTitles] = useState<string[]>([]);
  const [searching, setSearching] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const loadRecent = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from('stories').select('title').eq('user_id', user.id).order('created_at', { ascending: false }).limit(3);
      setRecentTitles((data ?? []).map((s: { title: string }) => s.title));
    };
    loadRecent();
  }, []);

  useEffect(() => {
    clearTimeout(timerRef.current);
    if (query.length < 2) { setStories([]); setMemories([]); setRecipients([]); return; }
    timerRef.current = setTimeout(async () => {
      setSearching(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { setSearching(false); return; }
      const [sRes, mRes, rRes] = await Promise.all([
        supabase.from('stories').select('id, title, created_at').eq('user_id', user.id).ilike('title', `%${query}%`).limit(5),
        supabase.from('memories').select('id, title, photo_urls, created_at').eq('user_id', user.id).ilike('title', `%${query}%`).limit(5),
        supabase.from('recipients').select('id, name, relationship, color').eq('user_id', user.id).ilike('name', `%${query}%`).limit(5),
      ]);
      setStories(sRes.data ?? []);
      setMemories(mRes.data ?? []);
      setRecipients(rRes.data ?? []);
      setSearching(false);
    }, 300);
    return () => clearTimeout(timerRef.current);
  }, [query]);

  const hasResults = stories.length > 0 || memories.length > 0 || recipients.length > 0;

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      <div className="px-[24px] pt-[56px]">
        <p className="font-scholar italic text-[32px] text-night">Search</p>

        {/* Search input */}
        <div className="flex items-center gap-3 bg-white border-2 rounded-full h-12 px-4 mt-4" style={{ borderColor: query.length >= 2 ? '#4A6FA5' : '#DBE3E9' }}>
          <Search size={18} className="text-mid-grey shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Stories, memories, people…"
            className="flex-1 bg-transparent outline-none text-[14px] text-night placeholder:text-mid-grey"
          />
          {query && <button onClick={() => setQuery('')}><X size={16} className="text-mid-grey" /></button>}
        </div>

        {/* Empty state */}
        {query.length < 2 && (
          <>
            {recentTitles.length > 0 && (
              <>
                <p className="text-[12px] text-mid-grey uppercase tracking-wide font-medium px-0 mt-5 mb-2">Recent</p>
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {recentTitles.map((t) => (
                    <button key={t} onClick={() => setQuery(t)}
                      className="bg-white border border-mist rounded-full px-4 py-2 text-[13px] text-night shrink-0">
                      {t}
                    </button>
                  ))}
                </div>
              </>
            )}
            <p className="font-scholar italic text-[20px] text-mid-grey/60 text-center mt-20 max-w-[240px] mx-auto leading-[1.3]">
              Start typing to search your story
            </p>
          </>
        )}

        {/* Results */}
        {query.length >= 2 && !searching && (
          <>
            {stories.length > 0 && (
              <>
                <div className="flex items-center justify-between mt-5">
                  <p className="font-scholar italic text-[20px] text-night">Stories ({stories.length})</p>
                  <button onClick={() => navigate('/legacy/stories')} className="text-deep-blue text-[13px]">See all</button>
                </div>
                <div className="flex flex-col gap-2 mt-2">
                  {stories.map((s) => (
                    <button key={s.id} onClick={() => navigate(`/legacy/stories/${s.id}`)}
                      className="bg-white border border-mist rounded-[14px] p-[14px] flex items-center gap-[10px] text-left w-full">
                      <div className="w-8 h-8 rounded-full bg-mist flex items-center justify-center shrink-0">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path d="M12.5 1.5H5.5C4.39543 1.5 3.5 2.39543 3.5 3.5V14.5C3.5 15.6046 4.39543 16.5 5.5 16.5H12.5C13.6046 16.5 14.5 15.6046 14.5 14.5V3.5C14.5 2.39543 13.6046 1.5 12.5 1.5Z" stroke="#6B7280" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-scholar italic text-[15px] text-night truncate">{s.title}</p>
                        <p className="text-mid-grey text-[11px]">{new Date(s.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                      </div>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5.5 3L9.5 7L5.5 11" stroke="#6B7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
                    </button>
                  ))}
                </div>
              </>
            )}

            {memories.length > 0 && (
              <>
                <div className="flex items-center justify-between mt-5">
                  <p className="font-scholar italic text-[20px] text-night">Memories ({memories.length})</p>
                  <button onClick={() => navigate('/legacy/memories')} className="text-deep-blue text-[13px]">See all</button>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {memories.slice(0, 4).map((m) => (
                    <div key={m.id} onClick={() => navigate('/legacy/memories')}
                      className="h-[100px] rounded-xl overflow-hidden cursor-pointer" style={{ backgroundColor: m.photo_urls?.[0] ? undefined : '#DBE3E9' }}>
                      {m.photo_urls?.[0] && <img src={m.photo_urls[0]} alt={m.title} className="w-full h-full object-cover" />}
                    </div>
                  ))}
                </div>
              </>
            )}

            {recipients.length > 0 && (
              <>
                <p className="font-scholar italic text-[20px] text-night mt-5">People ({recipients.length})</p>
                <div className="flex gap-4 mt-2">
                  {recipients.map((r, i) => (
                    <button key={r.id} onClick={() => navigate(`/people/${r.id}`)}>
                      <PersonAvatar name={r.name} color={(AVATAR_COLORS[i % 4]) as typeof AVATAR_COLORS[number]} showLabels={true} relationship={r.relationship ?? undefined} />
                    </button>
                  ))}
                </div>
              </>
            )}

            {!hasResults && (
              <p className="font-scholar italic text-[18px] text-mid-grey/60 text-center mt-20 max-w-[240px] mx-auto leading-[1.3]">
                No results for '{query}'
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
