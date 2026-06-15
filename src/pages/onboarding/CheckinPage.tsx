import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

const OPTIONS = [
  { days: 30, label: 'Dedicated' },
  { days: 60, label: 'Regular' },
  { days: 90, label: 'Occasional' },
  { days: 180, label: 'When inspired' },
];

export default function CheckinPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selected, setSelected] = useState(60);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setLoading(true);
    const { data: { user: freshUser } } = await supabase.auth.getUser();
    console.log('Saving checkin data for user:', freshUser?.id);
    if (freshUser?.id) {
      const { error: err } = await supabase
        .from('users')
        .update({ checkin_interval_days: selected, last_checkin_at: new Date().toISOString() })
        .eq('id', freshUser.id);
      if (err) console.error('Checkin update failed:', err.message);
      else console.log('Checkin data saved successfully');
    }
    setLoading(false);
    navigate('/onboarding/complete');
  };

  const displayDays = (d: number) => d === 180 ? '6 months' : `${d} days`;

  return (
    <div className="size-full bg-canvas flex flex-col items-start overflow-hidden">
      {/* Progress */}
      <div className="w-full h-[3px] bg-transparent shrink-0">
        <div className="bg-deep-blue h-full w-[80%]" />
      </div>
      <div className="h-[47px] w-full shrink-0" />

      <div className="flex flex-1 min-h-0 flex-col items-start justify-between w-full overflow-y-auto">
        <div className="flex flex-col items-start w-full">
          {/* Nav */}
          <div className="flex items-start pb-[32px] pl-[24px] pt-[12px] w-full">
            <button onClick={() => navigate(-1)} className="w-[24px] h-[24px] flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-[24px] items-start px-[24px] w-full">
            <p className="font-scholar italic text-[32px] text-night leading-[1.1]">
              How often do you want to add to your story?
            </p>
            <p className="text-mid-grey text-[14px] leading-[1.65] w-[320px]">
              We'll send you a gentle reminder to keep building. Think of it as a standing invitation to preserve something new.
            </p>
          </div>

          {/* Grid */}
          <div className="flex flex-col items-center w-full pt-[32px] px-[24px] gap-[8px]">
            <div className="flex gap-[8px] w-full">
              {OPTIONS.slice(0, 2).map(({ days, label }) => (
                <button
                  key={days}
                  onClick={() => setSelected(days)}
                  className={`flex-1 h-[88px] rounded-[16px] flex flex-col items-center justify-center gap-[4px] transition-all ${
                    selected === days
                      ? 'bg-pear border-2 border-night'
                      : 'bg-white border border-mist'
                  }`}
                >
                  <span className="font-scholar italic text-night text-[24px] leading-none">{displayDays(days)}</span>
                  <span className="text-mid-grey text-[11px]">{label}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-[8px] w-full">
              {OPTIONS.slice(2).map(({ days, label }) => (
                <button
                  key={days}
                  onClick={() => setSelected(days)}
                  className={`flex-1 h-[88px] rounded-[16px] flex flex-col items-center justify-center gap-[4px] transition-all ${
                    selected === days
                      ? 'bg-pear border-2 border-night'
                      : 'bg-white border border-mist'
                  }`}
                >
                  <span className="font-scholar italic text-night text-[22px] leading-none">{displayDays(days)}</span>
                  <span className="text-mid-grey text-[11px]">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Info card */}
          <div className="px-[24px] pt-[16px] w-full">
            <div className="bg-white border border-mist rounded-[14px] p-[12px]">
              <p className="text-mid-grey text-[12px] leading-[1.65]">
                You'll always get a heads-up first. Your trusted person only hears from us if we genuinely can't reach you.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center pb-[34px] px-[24px] w-full pt-[16px]">
          <button
            onClick={handleContinue}
            disabled={loading}
            className="w-full h-[56px] bg-night rounded-[28px] text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-60"
          >
            {loading ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" /> : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}
