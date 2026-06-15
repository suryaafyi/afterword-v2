import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { supabase } from '../lib/supabase';
import { projectId } from '../../utils/supabase/info';

interface Capsule { id: string; body: string | null; trigger_type: string | null; trigger_event: string | null; }
interface Owner { full_name: string | null; }

export default function CapsuleOpeningPage() {
  const navigate = useNavigate();
  const { token, capsuleId } = useParams<{ token: string; capsuleId: string }>();
  const [capsule, setCapsule] = useState<Capsule | null>(null);
  const [owner, setOwner] = useState<Owner | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
    const load = async () => {
      try {
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-ac7d5157/recipient/${token}`, {
          headers: { 'Content-Type': 'application/json' },
        });
        if (res.ok) {
          const data = await res.json();
          setOwner(data.owner);
          const found = [...(data.capsules ?? [])].find((c: Capsule) => c.id === capsuleId);
          setCapsule(found ?? null);
        }
      } catch {}
    };
    load();
  }, [token, capsuleId]);

  const occasion = capsule?.trigger_event ?? (capsule?.trigger_type === 'on_passing' ? 'this day' : 'this special day');
  const bodyPreview = capsule?.body?.substring(0, 200) ?? '';
  const fullBody = capsule?.body ?? '';

  return (
    <div className="h-full bg-night flex flex-col overflow-hidden relative">
      <button onClick={() => navigate(-1)} className="absolute top-14 left-5 z-10">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="#FBFBF8" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Envelope */}
      <div className="flex items-center justify-center pt-[88px]">
        <div className="relative w-[120px] h-[80px]">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 120 80">
            <g opacity="0.25">
              <path d="M117 22H3C1.89543 22 1 22.8954 1 24V77C1 78.1046 1.89543 79 3 79H117C118.105 79 119 78.1046 119 77V24C119 22.8954 118.105 22 117 22Z" stroke="#FBFBF8" strokeWidth="1.3" />
              <path d="M1 79L60 50" stroke="#FBFBF8" />
              <path d="M119 79L60 50" stroke="#FBFBF8" />
              <path d="M1 22L60 50" stroke="#FBFBF8" />
              <path d="M119 22L60 50" stroke="#FBFBF8" />
              <path d="M1 22L60 4L119 22" stroke="#FBFBF8" strokeWidth="1.3" />
            </g>
          </svg>
          {/* Glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-9 h-[18px] rounded-full" style={{ backgroundColor: 'rgba(74,111,165,0.15)', filter: 'blur(12px)' }} />
          </div>
        </div>
      </div>

      <p className="font-scholar italic text-[18px] text-canvas text-center mt-6 max-w-[300px] mx-auto leading-snug">
        From {owner?.full_name ?? '…'}, on {occasion}
      </p>

      {/* Emerging card */}
      <div className="mx-5 mt-6 bg-canvas rounded-2xl p-5 relative overflow-hidden transition-transform duration-600 ease-out"
        style={{ transform: mounted ? 'translateY(0)' : 'translateY(40px)', opacity: mounted ? 1 : 0, transition: 'transform 0.6s ease-out, opacity 0.6s ease-out' }}>
        {/* Gradient overlay if not expanded */}
        {!expanded && fullBody.length > 200 && (
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-canvas to-transparent z-10" />
        )}
        <p className="font-scholar italic text-[22px] text-night leading-tight">My darling {/* TODO: recipient name */},</p>
        <div className="border-t border-mist my-3" />
        <p className="font-scholar italic text-[15px] text-night leading-[1.9]">
          {expanded ? fullBody : bodyPreview}
        </p>
        {!expanded && fullBody.length > 200 && (
          <button onClick={() => setExpanded(true)}
            className="bg-deep-blue text-canvas rounded-full px-8 py-3 text-[14px] font-medium mx-auto flex mt-4 relative z-20">
            Continue reading
          </button>
        )}
      </div>
    </div>
  );
}
