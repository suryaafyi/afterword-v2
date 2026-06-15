import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Users, Clock, Shield, Download, Eye, HelpCircle, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface UserProfile {
  full_name: string | null;
  avatar_url: string | null;
  year_of_birth: number | null;
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [storiesCount, setStoriesCount] = useState(0);
  const [memoriesCount, setMemoriesCount] = useState(0);
  const [recipientsCount, setRecipientsCount] = useState(0);
  const [firstRecipientId, setFirstRecipientId] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const [profileRes, storiesRes, memoriesRes, recipientsRes] = await Promise.all([
        supabase.from('users').select('full_name, avatar_url, year_of_birth').eq('id', user.id).single(),
        supabase.from('stories').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
        supabase.from('memories').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
        supabase.from('recipients').select('id').eq('user_id', user.id).order('created_at', { ascending: true }).limit(1),
      ]);
      setProfile(profileRes.data);
      setStoriesCount(storiesRes.count ?? 0);
      setMemoriesCount(memoriesRes.count ?? 0);
      setRecipientsCount((await supabase.from('recipients').select('id', { count: 'exact', head: true }).eq('user_id', user.id)).count ?? 0);
      setFirstRecipientId(recipientsRes.data?.[0]?.id ?? null);
    };
    load();
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate('/welcome', { replace: true });
  };

  const initial = profile?.full_name?.charAt(0).toUpperCase() ?? '?';
  const currentYear = new Date().getFullYear();
  const yearSpan = profile?.year_of_birth ? currentYear - profile.year_of_birth : null;

  const SETTINGS_ROWS = [
    { Icon: Users,      label: 'Manage loved ones',     onClick: () => navigate('/people'),                                      accent: false },
    { Icon: Clock,      label: 'Delivery and check-in', onClick: () => navigate('/settings/delivery'),                           accent: false },
    { Icon: Shield,     label: 'Privacy and security',  onClick: () => {},                                                       accent: false },
    { Icon: Download,   label: 'Export my vault',       onClick: () => {},                                                       accent: false },
    { Icon: Eye,        label: 'Preview my vault',      onClick: () => firstRecipientId ? navigate(`/people/${firstRecipientId}/preview`) : navigate('/people'), accent: true  },
    { Icon: HelpCircle, label: 'Help and support',      onClick: () => {},                                                       accent: false },
  ];

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      <div className="px-[24px] pt-[56px]">
        <p className="font-scholar italic text-[26px] text-night leading-tight">Profile</p>

        {/* Profile card */}
        <div className="bg-white border border-mist rounded-2xl p-4 flex items-center gap-4 mt-4">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-full bg-deep-blue flex items-center justify-center flex-shrink-0 overflow-hidden">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              <span className="font-scholar italic text-[22px] text-canvas">{initial}</span>
            )}
          </div>
          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="font-scholar italic text-[22px] text-night leading-tight truncate">
              {profile?.full_name ?? 'Your legacy'}
            </p>
            {yearSpan && (
              <p className="text-mid-grey text-[12px] mt-0.5 leading-[1.4]">
                Your story spans {yearSpan} years
              </p>
            )}
          </div>
        </div>

        {/* Stat chips */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {[
            { value: storiesCount,    label: 'chapters'    },
            { value: memoriesCount,   label: 'memories'    },
            { value: recipientsCount, label: 'loved ones'  },
          ].map(({ value, label }) => (
            <div key={label} className="bg-white border border-mist rounded-lg px-3 py-1.5 flex flex-col items-center gap-0.5">
              <span className="font-scholar italic text-[20px] text-night leading-[1.3]">{value}</span>
              <span className="text-mid-grey text-[11px]">{label}</span>
            </div>
          ))}
        </div>

        {/* Settings list */}
        <div className="bg-white border border-mist rounded-2xl mt-5 overflow-hidden">
          {SETTINGS_ROWS.map(({ Icon, label, onClick, accent }, i) => (
            <button
              key={label}
              onClick={onClick}
              className={`flex items-center gap-3 h-[54px] px-4 w-full text-left active:bg-mist/20 ${
                i < SETTINGS_ROWS.length - 1 ? 'border-b border-mist' : ''
              } ${accent ? 'border-l-[3px] border-l-deep-blue' : ''}`}
            >
              <div className="w-8 h-8 rounded-full bg-mist flex items-center justify-center shrink-0">
                <Icon size={16} className="text-mid-grey" />
              </div>
              <span className={`flex-1 font-scholar italic text-[15px] leading-[1.65] ${accent ? 'text-deep-blue' : 'text-night'}`}>
                {label}
              </span>
              <ChevronRight size={14} className="text-mid-grey shrink-0" />
            </button>
          ))}
        </div>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          className="text-coral text-[14px] text-center w-full mt-6 mb-8"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
