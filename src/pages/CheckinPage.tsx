import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

function formatDate(d: Date) {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const nth = (n: number) => {
    if (n > 3 && n < 21) return `${n}th`;
    switch (n % 10) { case 1: return `${n}st`; case 2: return `${n}nd`; case 3: return `${n}rd`; default: return `${n}th`; }
  };
  return `${days[d.getDay()]}, ${months[d.getMonth()]} ${nth(d.getDate())}`;
}

export default function CheckinPage() {
  const navigate = useNavigate();
  const [daysSince, setDaysSince] = useState<number | null>(null);
  const [daysUntilDue, setDaysUntilDue] = useState<number | null>(null);
  const [checking, setChecking] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from('users')
        .select('last_checkin_at, checkin_interval_days')
        .eq('id', user.id)
        .single();
      if (data?.last_checkin_at) {
        const last = new Date(data.last_checkin_at);
        const now = new Date();
        const diff = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
        setDaysSince(diff);
        if (data.checkin_interval_days) {
          setDaysUntilDue(Math.max(0, data.checkin_interval_days - diff));
        }
      }
    };
    load();
  }, []);

  const handleCheckin = async () => {
    if (checked) return;
    setChecking(true);
    const { data: { user } } = await supabase.auth.getUser();
    const { error } = await supabase
      .from('users')
      .update({ last_checkin_at: new Date().toISOString() })
      .eq('id', user!.id);
    if (!error) {
      setChecked(true);
      setTimeout(() => navigate('/home'), 1500);
    }
    setChecking(false);
  };

  const suggestions = [
    { label: 'Add a story', onClick: () => navigate('/legacy/interview') },
    { label: 'Record a voice note', onClick: () => navigate('/legacy/interview') },
    { label: 'Update your vault', onClick: () => navigate('/vault') },
  ];

  return (
    <div className="h-full bg-canvas flex flex-col items-center justify-center px-6 relative overflow-x-hidden">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="absolute top-14 left-5 w-[24px] h-[24px] flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Heading */}
      <p className="font-scholar italic text-[38px] text-night text-center leading-tight">Good to see you.</p>
      <p className="text-mid-grey text-[14px] text-center mt-2">{formatDate(new Date())}</p>

      <div className="h-10" />

      {/* Check-in circle */}
      <button
        onClick={handleCheckin}
        disabled={checking}
        className={`w-[88px] h-[88px] rounded-full flex items-center justify-center mx-auto active:scale-95 transition-all duration-200 ${
          checked ? 'bg-pear' : 'bg-deep-blue'
        }`}
      >
        <Check size={36} className={checked ? 'text-night' : 'text-pear'} strokeWidth={3.5} />
      </button>
      <p className="font-scholar italic text-[18px] text-night text-center mt-4">
        {checked ? 'Checked in!' : "I'm here"}
      </p>
      <p className="text-mid-grey text-[12px] text-center mt-1">
        {checked ? 'See you next time.' : 'Tap to check in'}
      </p>

      <div className="h-10" />

      {/* Stat line */}
      {daysSince !== null && (
        <p className="text-mid-grey text-[12px] text-center max-w-[280px] leading-[1.4]">
          Last checked in {daysSince} day{daysSince !== 1 ? 's' : ''} ago
          {daysUntilDue !== null && ` · Next due in ${daysUntilDue} day${daysUntilDue !== 1 ? 's' : ''}`}
        </p>
      )}

      <div className="h-6" />

      {/* Suggestion card */}
      <div className="bg-white border border-mist rounded-2xl p-4 w-full max-w-[342px]">
        <p className="font-scholar italic text-[15px] text-night">While you're here</p>
        <div className="flex flex-col gap-1 mt-2">
          {suggestions.map(({ label, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="flex items-center justify-between h-[36px] w-full text-left"
            >
              <span className="text-mid-grey text-[12px]">{label}</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                <path d="M5 11L9 7L5 3" stroke="#111111" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" opacity="0.35" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
