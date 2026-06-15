import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface Capsule {
  id: string;
  recipient_id?: string;
  recipient_name?: string;
  body?: string;
  trigger_type?: string;
  trigger_date?: string;
  trigger_event?: string;
  voice_note_url?: string;
  photo_urls?: string[];
  is_sealed?: boolean;
  created_at: string;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function getTriggerLabel(capsule: Capsule): string {
  if (capsule.trigger_type === 'on_passing') return 'Upon my passing';
  if (capsule.trigger_type === 'date' || capsule.trigger_type === 'on_date') {
    return capsule.trigger_date
      ? new Date(capsule.trigger_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : 'Specific date';
  }
  if (capsule.trigger_type === 'event' || capsule.trigger_type === 'custom') {
    return capsule.trigger_event ?? 'A life event';
  }
  return 'Upon my passing';
}

export default function CapsulesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [capsules, setCapsules] = useState<Capsule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    setLoading(true);
    supabase
      .from('capsules')
      .select('*, recipients(name)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        const mapped = (data ?? []).map((c: Record<string, unknown>) => ({
          ...c,
          recipient_name: (c.recipients as { name: string } | null)?.name ?? 'Unknown',
        }));
        setCapsules(mapped as Capsule[]);
        setLoading(false);
      });
  }, [user?.id]);

  return (
    <div className="min-h-full bg-canvas pb-28">
      {/* Status bar */}
      <div className="fake-status-bar flex h-[47px] items-start justify-center w-full">
        <div className="flex-1 h-full flex items-end px-[42px] py-[12px]">
          <span className="text-black text-[17px] font-semibold tracking-[-0.5px] leading-[14px]">9:41</span>
        </div>
        <div className="w-[160px] h-full shrink-0" />
        <div className="flex-1 h-full" />
      </div>

      {/* Header */}
      <div className="px-6 pt-2">
        <button onClick={() => navigate('/legacy')} className="w-[32px] h-[32px] flex items-center justify-center mb-2">
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M8.5 1.5L1.5 8.5L8.5 15.5" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="font-scholar italic text-[32px] text-night">Your capsules</p>
        <p className="text-mid-grey text-[13px] mt-1">Sealed stories for the people you love</p>
      </div>

      {loading ? (
        <div className="flex flex-col gap-3 px-6 mt-5">
          {[0, 1, 2].map((i) => <div key={i} className="h-[100px] bg-mist rounded-[16px] animate-pulse" />)}
        </div>
      ) : capsules.length === 0 ? (
        /* ── Empty state ── */
        <div className="flex flex-col items-center justify-center pt-16 gap-4 px-6">
          <div className="w-[56px] h-[56px] rounded-full bg-mist flex items-center justify-center">
            {/* Inline envelope SVG — no broken imports */}
            <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
              <rect x="1" y="1" width="26" height="20" rx="3" stroke="#B0A99A" strokeWidth="1.5" />
              <path d="M1 5L14 13L27 5" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="font-scholar italic text-xl text-mid-grey">No capsules yet</p>
          <p className="text-mid-grey text-[13px] text-center max-w-[240px] leading-[1.4]">
            Seal a message for someone you love - to be opened when the time is right.
          </p>
          <button
            onClick={() => navigate('/legacy/capsule/new')}
            className="bg-night text-canvas rounded-full px-6 py-3 text-[14px] font-medium mt-2"
          >
            Create your first capsule
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-6 mt-5">
          {capsules.map((capsule) => {
            const initial = capsule.recipient_name?.[0]?.toUpperCase() ?? '?';
            const hasBody = !!capsule.body?.trim();
            const hasVoice = !!capsule.voice_note_url;
            const hasPhoto = (capsule.photo_urls?.length ?? 0) > 0;

            return (
              <div key={capsule.id} className="bg-white border border-mist rounded-[16px] p-4 flex items-start gap-4">
                {/* Dark avatar circle */}
                <div className="w-[56px] h-[56px] rounded-full bg-night flex items-center justify-center shrink-0">
                  <span className="font-scholar italic text-[22px] text-canvas">{initial}</span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Name + trigger badge */}
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-scholar italic text-[16px] text-night leading-tight">
                      To: {capsule.recipient_name}
                    </p>
                    <span className="bg-deep-blue text-canvas text-[10px] px-[10px] py-[5px] rounded-full font-medium shrink-0 leading-tight">
                      {getTriggerLabel(capsule)}
                    </span>
                  </div>

                  {/* Content type icons */}
                  <div className="flex gap-2 mt-3">
                    {hasBody && (
                      <div className="w-7 h-7 rounded-full bg-mist flex items-center justify-center">
                        <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                          <rect x="0.5" y="0.5" width="13" height="11" rx="1.5" stroke="#6B7280" strokeWidth="1.1" />
                          <path d="M0.5 3L7 7L13.5 3" stroke="#6B7280" strokeWidth="1.1" strokeLinecap="round" />
                        </svg>
                      </div>
                    )}
                    {hasVoice && (
                      <div className="w-7 h-7 rounded-full bg-mist flex items-center justify-center">
                        <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
                          <rect x="3" y="0.5" width="4" height="7" rx="2" stroke="#6B7280" strokeWidth="1.1" />
                          <path d="M1 6.5C1 8.7 2.8 10.5 5 10.5C7.2 10.5 9 8.7 9 6.5" stroke="#6B7280" strokeWidth="1.1" strokeLinecap="round" />
                          <path d="M5 10.5V13.5" stroke="#6B7280" strokeWidth="1.1" strokeLinecap="round" />
                        </svg>
                      </div>
                    )}
                    {hasPhoto && (
                      <div className="w-7 h-7 rounded-full bg-mist flex items-center justify-center">
                        <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                          <rect x="0.5" y="1.5" width="13" height="10" rx="1.5" stroke="#6B7280" strokeWidth="1.1" />
                          <circle cx="7" cy="6.5" r="2" stroke="#6B7280" strokeWidth="1.1" />
                          <path d="M4.5 1.5V1C4.5 0.4 4.9 0 5.5 0H8.5C9.1 0 9.5 0.4 9.5 1V1.5" stroke="#6B7280" strokeWidth="1.1" />
                        </svg>
                      </div>
                    )}
                    {/* Show envelope if nothing yet */}
                    {!hasBody && !hasVoice && !hasPhoto && (
                      <div className="w-7 h-7 rounded-full bg-mist flex items-center justify-center opacity-40">
                        <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                          <rect x="0.5" y="0.5" width="13" height="11" rx="1.5" stroke="#6B7280" strokeWidth="1.1" />
                          <path d="M0.5 3L7 7L13.5 3" stroke="#6B7280" strokeWidth="1.1" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Date */}
                  <p className="text-mid-grey text-[10px] mt-2 text-right">
                    Written {formatDate(capsule.created_at)}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Dashed create link */}
          <button
            onClick={() => navigate('/legacy/capsule/new')}
            className="border-2 border-dashed border-deep-blue/40 rounded-[16px] h-[52px] flex items-center justify-center"
          >
            <span className="font-scholar italic text-[14px] text-deep-blue">+ Create capsule</span>
          </button>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => navigate('/legacy/capsule/new')}
        className="fixed bottom-24 right-5 w-14 h-14 bg-deep-blue rounded-full flex items-center justify-center shadow-lg z-30"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 3V19" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M3 11H19" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
