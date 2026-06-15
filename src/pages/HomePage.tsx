import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useVault } from '../contexts/VaultContext';
import { supabase } from '../lib/supabase';
import { ChapterCard } from '../components/ui/ChapterCard';
import { PersonAvatar } from '../components/ui/PersonAvatar';
import svgPaths from '../imports/HomeScreen-1/svg-dw2x8wpc6t';

const AVATAR_COLORS = ['deep-blue', 'coral', 'cornflower', 'pear'] as const;

function formatDate() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { storiesCount, memoriesCount, recipients, recentEntries, loading } = useVault();

  const [fullName, setFullName] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [recipientWithoutMessage, setRecipientWithoutMessage] = useState<{ id: string; name: string } | null>(null);
  const [capsulesCount, setCapsulesCount] = useState(0);

  useEffect(() => {
    if (!user?.id) return;
    supabase.from('users').select('full_name, avatar_url').eq('id', user.id).single()
      .then(({ data }) => {
        setFullName(data?.full_name ?? null);
        setAvatarUrl(data?.avatar_url ?? null);
      });
    supabase.from('recipients').select('id, name').eq('user_id', user.id).is('personal_message', null).limit(1)
      .then(({ data }) => setRecipientWithoutMessage(data?.[0] ?? null));
    supabase.from('capsules').select('id', { count: 'exact', head: true }).eq('user_id', user.id)
      .then(({ count }) => setCapsulesCount(count ?? 0));
  }, [user?.id]);

  const totalChapters = storiesCount + memoriesCount;
  const nudgeTitle = recipientWithoutMessage
    ? `Record a message for ${recipientWithoutMessage.name}`
    : 'Add a memory today';
  const nudgeSubtitle = recipientWithoutMessage
    ? `${recipientWithoutMessage.name} doesn't have a personal message yet`
    : 'Keep building your legacy';
  const nudgePath = recipientWithoutMessage ? '/legacy/capsule/new' : '/legacy/memories/new';

  // Avatar: photo > initial circle
  const initial = fullName?.trim().charAt(0).toUpperCase() ?? '?';

  return (
    <div className="min-h-full bg-canvas pb-6">
      {/* Status bar */}
      <div className="fake-status-bar flex h-[47px] items-start justify-center w-full">
        <div className="flex-1 h-full flex items-end justify-start px-[42px] py-[12px]">
          <span className="text-black text-[17px] font-semibold tracking-[-0.5px] leading-[14px]">9:41</span>
        </div>
        <div className="w-[160px] h-full shrink-0" />
        <div className="flex-1 h-full flex items-end justify-end gap-[8px] px-[28px] py-[12px]">
          <div className="h-[14px] w-[18px] relative shrink-0">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 12.5">
              <path d={svgPaths.p32b81f0} fill="black" />
              <path d={svgPaths.pa041880} fill="black" />
              <path d={svgPaths.p29615c00} fill="black" />
              <path d={svgPaths.pdcf4a00} fill="black" />
            </svg>
          </div>
          <div className="h-[14px] w-[27px] relative shrink-0">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 14">
              <path d={svgPaths.p380fe600} fill="black" opacity="0.3" />
            </svg>
          </div>
        </div>
      </div>

      <div className="px-[24px]">
        {/* Greeting row */}
        <div className="flex justify-between items-start mt-2">
          <div className="flex flex-col gap-[3px]">
            <p className="font-scholar italic text-[20px] text-night leading-[1.3]">
              {getGreeting()}, {fullName?.split(' ')[0] || 'there'}.
            </p>
            <p className="text-mid-grey text-[13px] leading-[1.4]">{formatDate()}</p>
          </div>

          {/* Right side: search + avatar → settings */}
          <div className="flex items-center gap-2 mt-1">
            <button onClick={() => navigate('/search')}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="#111111" strokeWidth="2" />
                <path d="M21 21l-4.35-4.35" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            {/* Profile avatar → settings */}
            <button
              onClick={() => navigate('/settings')}
              className="w-[32px] h-[32px] rounded-full bg-deep-blue flex items-center justify-center overflow-hidden shrink-0"
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt="profile" className="w-full h-full object-cover" />
              ) : (
                <span className="font-scholar italic text-[13px] text-canvas">{initial}</span>
              )}
            </button>
          </div>
        </div>

        {/* Hero stat card */}
        <button
          onClick={() => navigate('/legacy')}
          className="w-full bg-deep-blue rounded-[16px] p-[14px] mt-4 flex flex-col gap-[4px] items-start overflow-hidden relative text-left"
        >
          <p className="text-canvas/55 text-[11px] tracking-widest uppercase">chapters</p>
          <p className="font-scholar italic text-[64px] text-canvas leading-[1.2]">
            {loading ? '—' : totalChapters}
          </p>
          <p className="text-canvas/55 text-[12px] leading-[1.4]">of your story</p>
          <svg className="absolute right-[14px] bottom-[14px] opacity-35" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5.5 3L9.5 7L5.5 11" stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </button>

        {/* Two small stat cards — now clickable */}
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => navigate('/legacy/memories')}
            className="flex-1 bg-pear rounded-[16px] p-[12px] flex flex-col gap-[4px] items-start overflow-hidden text-left active:opacity-80"
          >
            <p className="font-scholar italic text-[44px] text-night leading-[1.2]">
              {loading ? '—' : memoriesCount}
            </p>
            <p className="text-night/55 text-[11px]">Memories</p>
          </button>
          <button
            onClick={() => navigate('/people')}
            className="flex-1 bg-coral rounded-[16px] p-[12px] flex flex-col gap-[4px] items-start overflow-hidden text-left active:opacity-80"
          >
            <p className="font-scholar italic text-[44px] text-canvas leading-[1.2]">
              {loading ? '—' : recipients.length}
            </p>
            <p className="text-canvas/60 text-[11px]">Loved Ones</p>
          </button>
        </div>

        {/* AI Nudge card */}
        <button
          onClick={() => navigate(nudgePath)}
          className="w-full bg-night rounded-[16px] p-[14px] mt-2 flex items-center gap-[12px] text-left"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0 opacity-90">
            <path d={svgPaths.p84d8af0} fill="#FBFBF8" />
            <path d={svgPaths.p5fd90c0} fill="#FBFBF8" />
          </svg>
          <div className="flex-1 min-w-0 flex flex-col gap-[4px] overflow-hidden">
            <p className="font-scholar italic text-canvas text-[15px] leading-[1.3] truncate">{nudgeTitle}</p>
            <p className="text-canvas/45 text-[11px] truncate">{nudgeSubtitle}</p>
          </div>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 opacity-30">
            <path d="M5.5 3L9.5 7L5.5 11" stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </button>

        {/* Your chapters */}
        <p className="font-scholar italic text-[20px] text-night leading-[1.3] mt-5">Your chapters</p>
        <div className="flex gap-2 overflow-x-auto pb-2 mt-2 no-scrollbar">
          <ChapterCard chapter="my-story"  size="mini" count={storiesCount}   onClick={() => navigate('/legacy/stories')}   />
          <ChapterCard chapter="memories"  size="mini" count={memoriesCount}  onClick={() => navigate('/legacy/memories')}  />
          <ChapterCard chapter="letters"   size="mini" count={capsulesCount}  onClick={() => navigate('/legacy/letters')}   />
          <ChapterCard chapter="timeline"  size="mini" count={0}              onClick={() => navigate('/legacy/timeline')}  />
          <ChapterCard chapter="capsules"  size="mini" count={capsulesCount}  onClick={() => navigate('/legacy/capsules')}  />
        </div>

        {/* Your people */}
        <div className="flex justify-between items-center mt-5">
          <p className="font-scholar italic text-[20px] text-night leading-[1.3]">Your people</p>
          <button onClick={() => navigate('/people')} className="text-deep-blue text-[13px]">See all</button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 mt-2 no-scrollbar">
          {recipients.length === 0 && !loading && (
            <p className="text-mid-grey text-[13px] py-2">No recipients yet.</p>
          )}
          {recipients.map((r, i) => (
            <button key={r.id} onClick={() => navigate(`/people/${r.id}`)} className="flex-shrink-0">
              <PersonAvatar
                name={r.name}
                color={AVATAR_COLORS[i % 4]}
                showLabels={true}
                relationship={r.relationship ?? undefined}
              />
            </button>
          ))}
        </div>

        {/* Recent */}
        <p className="font-scholar italic text-[20px] text-night leading-[1.3] mt-5">Recent</p>
        <div className="mt-2 flex flex-col gap-2 pb-28">
          {recentEntries.length === 0 && !loading && (
            <p className="text-mid-grey text-[13px] py-2">Nothing added yet.</p>
          )}
          {recentEntries.map((entry) => (
            <button
              key={entry.id}
              onClick={() => navigate(entry.type === 'story' ? `/legacy/stories` : `/legacy/memories`)}
              className="w-full bg-white border border-mist rounded-[14px] p-[14px] flex items-center gap-[10px] text-left"
            >
              <div className="bg-mist w-[32px] h-[32px] rounded-[16px] flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d={svgPaths.p1accb880} stroke="#6B7280" strokeWidth="1.5" />
                  <path d="M6.5 7H11.5" stroke="#6B7280" strokeLinecap="round" strokeWidth="1.5" />
                  <path d="M6.5 10H11.5" stroke="#6B7280" strokeLinecap="round" strokeWidth="1.5" />
                  <path d="M6.5 13H9.5" stroke="#6B7280" strokeLinecap="round" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="flex-1 min-w-0 flex flex-col gap-[4px] overflow-hidden">
                <p className="font-scholar italic text-[15px] text-night leading-[1.65] truncate">{entry.title}</p>
                <p className="text-mid-grey text-[11px] leading-[1.3]">
                  {new Date(entry.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  {' · '}{entry.type}
                </p>
              </div>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                <path d="M5.5 3L9.5 7L5.5 11" stroke="#6B7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
