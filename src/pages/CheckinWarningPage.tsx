import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { supabase } from '../lib/supabase';

function formatTime(secs: number) {
  const h = Math.floor(secs / 3600).toString().padStart(1, '0');
  const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export default function CheckinWarningPage() {
  const navigate = useNavigate();
  const [seconds, setSeconds] = useState(7200);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const handleCheckin = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) await supabase.from('users').update({ last_checkin_at: new Date().toISOString() }).eq('id', user.id);
    navigate('/home', { replace: true });
  };

  return (
    <div className="h-full bg-canvas flex flex-col relative overflow-x-hidden">
      <button onClick={() => navigate(-1)} className="absolute top-14 left-5 w-[24px] h-[24px] flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <p className="font-scholar italic text-[32px] text-night text-center leading-tight max-w-[280px]">
          We haven't heard from you.
        </p>
        <p className="text-mid-grey text-[14px] text-center mt-2 max-w-[240px] leading-[1.4]">
          Your check-in is overdue. Please confirm you are okay.
        </p>

        {/* Countdown card */}
        <div className="mt-8 bg-night rounded-2xl px-8 py-6 mx-4 w-full max-w-[342px] flex flex-col items-center gap-2">
          <p className="font-scholar italic text-[52px] text-canvas leading-none">{formatTime(seconds)}</p>
          <p className="text-[12px] text-center" style={{ color: 'rgba(251,251,248,0.45)' }}>hours remaining</p>
        </div>

        {/* Buttons */}
        <div className="mt-6 w-full max-w-[342px] flex flex-col gap-3">
          <button onClick={handleCheckin}
            className="w-full h-14 bg-night text-canvas rounded-full text-[15px] font-medium">
            I'm here — check in now
          </button>
          <button onClick={() => navigate(-1)}
            className="w-full h-14 bg-white border border-mist text-night rounded-full text-[15px]">
            This is a mistake — cancel
          </button>
        </div>
      </div>
    </div>
  );
}
