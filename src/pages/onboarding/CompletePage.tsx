import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import svgPaths from '../../imports/OnboardingCompletionScreen/svg-019grrs850';

interface UserData {
  full_name: string | null;
  trusted_contact_name: string | null;
  checkin_interval_days: number | null;
}

export default function CompletePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadSummary = async () => {
      const { data: { user: freshUser } } = await supabase.auth.getUser();
      if (!freshUser?.id) return;
      const { data, error } = await supabase
        .from('users')
        .select('full_name, trusted_contact_name, checkin_interval_days')
        .eq('id', freshUser.id)
        .single();
      if (error) console.error('CompletePage load error:', error.message);
      else setUserData(data);
    };
    loadSummary();
  }, []);

  const handleBegin = async () => {
    setLoading(true);
    const { data: { user: freshUser } } = await supabase.auth.getUser();
    if (!freshUser?.id) { setLoading(false); return; }

    // Insert recipients from sessionStorage
    const stored = sessionStorage.getItem('onboarding_recipients');
    if (stored) {
      const recipients: { name: string; relationship: string }[] = JSON.parse(stored);
      if (recipients.length > 0) {
        const colors = ['deep-blue', 'coral', 'cornflower', 'pear'];
        await supabase.from('recipients').insert(
          recipients.map((r, i) => ({
            user_id: freshUser.id,
            name: r.name,
            relationship: r.relationship || null,
            color: colors[i % 4]
          }))
        );
      }
    }

    // Mark onboarding complete BEFORE navigating
    const { error } = await supabase
      .from('users')
      .update({ onboarding_complete: true })
      .eq('id', freshUser.id);
    if (error) console.error('onboarding_complete update failed:', error.message);

    sessionStorage.removeItem('onboarding_recipients');
    sessionStorage.removeItem('onboarding_user_id');
    setLoading(false);
    navigate('/home', { replace: true });
  };

  const displayInterval = (days: number | null) => {
    if (!days) return '—';
    return days === 180 ? '6 months' : `${days} days`;
  };

  return (
    <div className="size-full bg-night flex flex-col items-center relative">
      {/* Status bar */}
      <div className="flex h-[47px] items-start justify-center w-full shrink-0">
        <div className="flex-1 h-full flex items-end justify-start px-[42px] py-[12px]">
          <span className="text-white text-[17px] font-semibold tracking-[-0.5px] leading-[14px]">9:41</span>
        </div>
        <div className="w-[160px] h-full shrink-0" />
        <div className="flex-1 h-full flex items-end justify-end gap-[8px] px-[28px] py-[12px]">
          <div className="h-[14px] w-[18px] relative shrink-0">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 12.5">
              <path d={svgPaths.p32b81f0} fill="white" />
              <path d={svgPaths.pa041880} fill="white" />
              <path d={svgPaths.p29615c00} fill="white" />
              <path d={svgPaths.pdcf4a00} fill="white" />
            </svg>
          </div>
          <div className="h-[14px] w-[27px] relative shrink-0">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 14">
              <path d={svgPaths.p380fe600} fill="white" opacity="0.3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Center content */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center px-[24px] w-full">
        {/* Heading */}
        <div className="flex flex-col items-center w-full">
          <p className="font-scholar italic text-[40px] text-canvas leading-[1.15] text-center">
            Your vault is ready.
          </p>
          <div className="h-[12px]" />
          <p className="text-canvas/55 text-[15px] leading-[1.5] text-center w-[260px]">
            Everything you add here is a gift. Take your time.
          </p>
        </div>

        <div className="h-[32px]" />

        {/* Summary card */}
        <div className="bg-white rounded-[16px] w-[340px] p-[24px] shadow-[0px_8px_12px_rgba(0,0,0,0.25)]">
          {/* Vault owner row */}
          <div className="flex gap-[12px] items-center py-[12px] border-b border-[#E8E0D0]">
            <div className="w-[20px] h-[20px] shrink-0 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d={svgPaths.p39cc8800} stroke="#111111" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="flex-1 text-mid-grey text-[13px]">Vault owner</span>
            <span className="font-scholar italic text-night text-[14px] text-right">{userData?.full_name ?? '—'}</span>
          </div>

          {/* Trusted person row */}
          <div className="flex gap-[12px] items-center py-[12px] border-b border-[#E8E0D0]">
            <div className="w-[20px] h-[20px] shrink-0 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d={svgPaths.p6147300} stroke="#111111" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="flex-1 text-mid-grey text-[13px]">Trusted person</span>
            <span className="font-scholar italic text-night text-[14px] text-right">{userData?.trusted_contact_name ?? '—'}</span>
          </div>

          {/* Check-in row */}
          <div className="flex gap-[12px] items-center py-[12px]">
            <div className="w-[20px] h-[20px] shrink-0 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <g clipPath="url(#clip0_complete)">
                  <path d={svgPaths.p1dbb2580} stroke="#111111" strokeWidth="2" strokeLinecap="round" />
                </g>
                <defs><clipPath id="clip0_complete"><rect width="20" height="20" fill="white" /></clipPath></defs>
              </svg>
            </div>
            <span className="flex-1 text-mid-grey text-[13px]">Check-in every</span>
            <span className="font-scholar italic text-night text-[14px] text-right">{displayInterval(userData?.checkin_interval_days ?? null)}</span>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="absolute bottom-[34px] left-0 right-0 flex items-start px-[24px]">
        <button
          onClick={handleBegin}
          disabled={loading}
          className="flex-1 h-[56px] bg-canvas rounded-[28px] text-night text-[16px] font-medium flex items-center justify-center disabled:opacity-60"
        >
          {loading ? <span className="w-5 h-5 border-2 border-night/20 border-t-night rounded-full animate-spin" /> : 'Begin your story'}
        </button>
      </div>
    </div>
  );
}
