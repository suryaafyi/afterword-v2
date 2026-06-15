import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { ChapterCard } from '../../components/ui/ChapterCard';
import svgPaths from '../../imports/LegacyHome/svg-5fa3k62sd3';

export default function LegacyPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [storiesCount, setStoriesCount] = useState(0);
  const [memoriesCount, setMemoriesCount] = useState(0);
  const [capsulesCount, setCapsulesCount] = useState(0);

  useEffect(() => {
    if (!user?.id) return;
    Promise.all([
      supabase.from('stories').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
      supabase.from('memories').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
      supabase.from('capsules').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
    ]).then(([s, m, c]) => {
      setStoriesCount(s.count ?? 0);
      setMemoriesCount(m.count ?? 0);
      setCapsulesCount(c.count ?? 0);
    });
  }, [user?.id]);

  return (
    <div className="min-h-full bg-canvas pb-24">
      <div className="fake-status-bar flex h-[47px] items-start justify-center w-full">
        <div className="flex-1 h-full flex items-end px-[42px] py-[12px]">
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
        <div className="flex items-center justify-between mt-3">
          <p className="font-scholar italic text-[20px] text-night leading-[1.3]">Your legacy</p>
          <p className="text-mid-grey text-[11px]">{storiesCount} stories · {memoriesCount} memories</p>
        </div>

        {/* AI nudge — always goes to interview, never capsules */}
        <button
          onClick={() => navigate('/legacy/interview')}
          className="w-full bg-night rounded-[16px] p-[14px] mt-4 flex items-center gap-[12px] text-left"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
            <path d={svgPaths.p84d8af0} fill="#FBFBF8" />
            <path d={svgPaths.p5fd90c0} fill="#FBFBF8" />
          </svg>
          <div className="flex-1 min-w-0 flex flex-col gap-[4px] overflow-hidden">
            <p className="font-scholar italic text-canvas text-[15px] leading-[1.3]">Your story is waiting to be told</p>
            <p className="text-canvas/45 text-[11px]">Start with the AI Story Interviewer</p>
          </div>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 opacity-30">
            <path d="M5.5 3L9.5 7L5.5 11" stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </button>

        <p className="font-scholar italic text-[20px] text-night leading-[1.3] mt-5">Your chapters</p>
        <div className="flex flex-col gap-2 mt-2">
          <ChapterCard chapter="my-story"  size="full" count={storiesCount}   onClick={() => navigate('/legacy/stories')}   />
          <ChapterCard chapter="memories"  size="full" count={memoriesCount}  onClick={() => navigate('/legacy/memories')}  />
          <ChapterCard chapter="letters"   size="full" count={capsulesCount}  onClick={() => navigate('/legacy/letters')}   />
          <ChapterCard chapter="timeline"  size="full" count={0}              onClick={() => navigate('/legacy/timeline')}  />
          <ChapterCard chapter="capsules"  size="full" count={capsulesCount}  onClick={() => navigate('/legacy/capsules')}  />
        </div>
      </div>
    </div>
  );
}
