import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Clock, Bell, Shield, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { PersonAvatar } from '../components/ui/PersonAvatar';

interface UserData {
  full_name: string | null;
  trusted_contact_name: string | null;
  trusted_contact_relationship: string | null;
  checkin_interval_days: number | null;
  last_checkin_at: string | null;
}

export default function DeliverySettingsPage() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from('users')
        .select('full_name, trusted_contact_name, trusted_contact_relationship, checkin_interval_days, last_checkin_at')
        .eq('id', user.id).single();
      setUserData(data);
    };
    load();
  }, []);

  const daysUntil = (() => {
    if (!userData?.last_checkin_at || !userData?.checkin_interval_days) return null;
    const last = new Date(userData.last_checkin_at);
    const due = new Date(last.getTime() + userData.checkin_interval_days * 86400000);
    return Math.max(0, Math.ceil((due.getTime() - Date.now()) / 86400000));
  })();

  const displayInterval = userData?.checkin_interval_days === 180 ? '6 months' : `${userData?.checkin_interval_days ?? 60} days`;

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      <div className="px-[24px] pt-[56px]">
        <button onClick={() => navigate('/settings')} className="w-[24px] h-[24px] flex items-center justify-center mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <p className="font-scholar italic text-[26px] text-night">Delivery and check-in</p>

        {/* Check-in section */}
        <p className="text-[11px] text-mid-grey uppercase tracking-wide font-medium mt-6 mb-2">Your check-in</p>
        <div className="bg-white border border-mist rounded-2xl overflow-hidden">
          <div className="flex items-center h-[60px] px-4">
            <div className="w-8 h-8 rounded-full bg-mist flex items-center justify-center shrink-0 mr-3">
              <Clock size={16} className="text-mid-grey" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-scholar italic text-[14px] text-night leading-[1.65]">{displayInterval}</p>
              {daysUntil !== null && <p className="text-mid-grey text-[11px]">Next due in {daysUntil} days</p>}
            </div>
            <ChevronRight size={14} className="text-mid-grey shrink-0" />
          </div>
        </div>

        {/* Trusted person section */}
        <p className="text-[11px] text-mid-grey uppercase tracking-wide font-medium mt-6 mb-2">Your trusted person</p>
        <div className="bg-white border border-mist rounded-2xl overflow-hidden">
          <div className="flex items-center h-[64px] px-4">
            <div className="shrink-0 mr-3">
              <PersonAvatar name={userData?.trusted_contact_name ?? '?'} color="deep-blue" showLabels={false} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-scholar italic text-[15px] text-night truncate">{userData?.trusted_contact_name ?? '—'}</p>
              <p className="text-mid-grey text-[11px] capitalize">{userData?.trusted_contact_relationship ?? ''}</p>
            </div>
            <ChevronRight size={14} className="text-mid-grey shrink-0" />
          </div>
        </div>

        {/* Notification timing section */}
        <p className="text-[11px] text-mid-grey uppercase tracking-wide font-medium mt-6 mb-2">Notification timing</p>
        <div className="bg-white border border-mist rounded-2xl overflow-hidden">
          <div className="flex items-center h-[52px] px-4 border-b border-mist">
            <div className="w-8 h-8 rounded-full bg-mist flex items-center justify-center shrink-0 mr-3">
              <Bell size={16} className="text-mid-grey" />
            </div>
            <p className="font-scholar italic text-[14px] text-night flex-1 leading-[1.65]">9am–7pm your timezone</p>
            <button className="text-deep-blue text-[13px] mr-2">Edit</button>
            <ChevronRight size={14} className="text-mid-grey shrink-0" />
          </div>
          <div className="flex items-center h-[52px] px-4">
            <div className="w-8 h-8 rounded-full bg-mist flex items-center justify-center shrink-0 mr-3">
              <Shield size={16} className="text-mid-grey" />
            </div>
            <p className="font-scholar italic text-[14px] text-night flex-1 leading-[1.65]">Emergency access settings</p>
            <ChevronRight size={14} className="text-mid-grey shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
