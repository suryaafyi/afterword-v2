import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Mail, Mic, Camera, Lock } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { projectId } from '../../utils/supabase/info';

interface Capsule { id: string; trigger_type: string | null; trigger_date: string | null; trigger_event: string | null; body: string | null; }
interface Owner { full_name: string | null; }

export default function SealedCapsuleRecipientPage() {
  const navigate = useNavigate();
  const { token, capsuleId } = useParams<{ token: string; capsuleId: string }>();
  const [capsule, setCapsule] = useState<Capsule | null>(null);
  const [owner, setOwner] = useState<Owner | null>(null);
  const [recipientName, setRecipientName] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-ac7d5157/recipient/${token}`, {
          headers: { 'Content-Type': 'application/json' },
        });
        if (res.ok) {
          const data = await res.json();
          setOwner(data.owner);
          setRecipientName(data.recipient?.name ?? '');
          const found = [...(data.capsules ?? [])].find((c: Capsule) => c.id === capsuleId);
          setCapsule(found ?? null);
        }
      } catch {}
    };
    load();
  }, [token, capsuleId]);

  const triggerLabel = capsule?.trigger_type === 'date'
    ? (capsule.trigger_date ? new Date(capsule.trigger_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'A specific date')
    : capsule?.trigger_event ?? 'Upon my passing';

  return (
    <div className="h-full bg-night flex flex-col items-center justify-center relative overflow-hidden">
      <button onClick={() => navigate(-1)} className="absolute top-14 left-5">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="#FBFBF8" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Envelope with wax seal */}
      <div className="relative">
        <div className="relative w-[120px] h-[80px]">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 120 80">
            <g opacity="0.25">
              <path d="M117 22H3C1.89543 22 1 22.8954 1 24V77C1 78.1046 1.89543 79 3 79H117C118.105 79 119 78.1046 119 77V24C119 22.8954 118.105 22 117 22Z" stroke="#FBFBF8" strokeWidth="1.3" />
              <path d="M1 79L60 50" stroke="#FBFBF8" />
              <path d="M119 79L60 50" stroke="#FBFBF8" />
              <path d="M1 22L60 50" stroke="#FBFBF8" />
              <path d="M119 22L60 50" stroke="#FBFBF8" />
              <path d="M1 22L60 4L119 22" stroke="#FBFBF8" strokeWidth="1.3" />
              <path d="M6 20L60 8L114 20" opacity="0.5" stroke="#FBFBF8" strokeWidth="0.7" />
            </g>
          </svg>
        </div>
        {/* Wax seal */}
        <div className="absolute bg-deep-blue rounded-[11px] w-[22px] h-[22px] flex items-center justify-center"
          style={{ left: 'calc(50% - 11px)', top: -6 }}>
          <Lock size={11} color="white" />
        </div>
      </div>

      <p className="font-scholar italic text-[26px] text-canvas text-center mt-6">For {recipientName}</p>
      <p className="text-canvas/45 text-[13px] text-center mt-1">From {owner?.full_name ?? '…'}</p>

      {/* Trigger badge */}
      <div className="bg-deep-blue rounded-full px-5 py-2 mt-4">
        <p className="text-canvas text-[12px] font-medium">{triggerLabel}</p>
      </div>

      {/* Content icons */}
      <div className="flex gap-3 mt-6 justify-center">
        {[Mail, Mic, Camera].map((Icon, i) => (
          <div key={i} className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(251,251,248,0.1)' }}>
            <Icon size={14} style={{ color: 'rgba(251,251,248,0.6)' }} />
          </div>
        ))}
      </div>
      <p className="text-canvas/30 text-[11px] text-center mt-2">3 things inside</p>

      <p className="font-scholar italic text-[14px] text-center mt-8" style={{ color: 'rgba(251,251,248,0.25)' }}>
        Waiting for the right moment.
      </p>
    </div>
  );
}
