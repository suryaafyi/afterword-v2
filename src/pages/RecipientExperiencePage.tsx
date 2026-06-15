import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import RecipientView from '../components/RecipientView';
import { projectId } from '../../utils/supabase/info';

type ViewData = Parameters<typeof RecipientView>[0]['data'];
type Phase = 'loading' | 'error' | 'holding' | 'reveal' | 'home';

// ─── Sub-screens ────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div className="h-full bg-night flex items-center justify-center">
      <span className="w-8 h-8 border-2 border-canvas/20 border-t-canvas rounded-full animate-spin" />
    </div>
  );
}

function ErrorScreen({ message }: { message: string }) {
  return (
    <div className="h-full bg-night flex flex-col items-center justify-center px-8 gap-3">
      <p className="font-scholar italic text-[24px] text-canvas text-center leading-[1.3]">{message}</p>
      <p className="text-canvas/40 text-[13px] text-center leading-[1.4]">
        The person who sent this may have deactivated the link.
      </p>
    </div>
  );
}

// Recipient_Holding_Screen — Image 7
function HoldingScreen({ ownerName, unlocked, onContinue }: {
  ownerName: string | null;
  unlocked: boolean;
  onContinue: () => void;
}) {
  const first = ownerName?.split(' ')[0] ?? 'Someone';
  return (
    <div className="h-full bg-night flex flex-col items-center justify-between py-16 px-8">
      {/* Top wordmark */}
      <p className="font-scholar italic text-[18px] text-canvas/30">Afterword</p>

      {/* Center message */}
      <div className="flex flex-col items-center gap-6 text-center">
        <p className="font-scholar italic text-[48px] text-canvas/10 leading-none">&amp;</p>
        <p className="font-scholar italic text-[28px] leading-[1.3]">
          <span className="text-deep-blue">{first}</span>
          <span className="text-canvas"> has something waiting for you.</span>
        </p>
      </div>

      {/* Bottom */}
      <div className="w-full flex flex-col items-center gap-4">
        {unlocked ? (
          <button
            onClick={onContinue}
            className="w-full h-14 bg-canvas text-night rounded-full text-[15px] font-medium"
          >
            Continue →
          </button>
        ) : (
          <p className="text-canvas/30 text-[13px] text-center">You'll know when it's time.</p>
        )}
      </div>
    </div>
  );
}

// Care_Package_Reveal — Image 5
function RevealScreen({ data, onOpen }: { data: ViewData; onOpen: () => void }) {
  const ownerName = data.owner?.full_name ?? '…';
  const ownerFirst = ownerName.split(' ')[0];
  const message = data.recipient?.personal_message;
  const [playingVoice, setPlayingVoice] = useState(false);
  const [fading, setFading] = useState(false);

  const handleOpen = () => {
    setFading(true);
    setTimeout(onOpen, 400);
  };

  return (
    <div
      className="h-full bg-night flex flex-col overflow-hidden transition-opacity duration-400"
      style={{ opacity: fading ? 0 : 1 }}
    >
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5">
        {/* Wordmark */}
        <p className="font-scholar italic text-[20px] text-canvas/40 text-center pt-16">Afterword</p>
        {data.owner?.full_name && (
          <p className="text-canvas/30 text-[12px] text-center mt-1">From {data.owner.full_name}, for you</p>
        )}

        {/* Letter card */}
        <div className="bg-white rounded-2xl mt-8 p-5">
          <p className="text-mid-grey text-[11px] uppercase tracking-widest">A letter for you</p>
          <p className="font-scholar italic text-[32px] text-night leading-tight mt-1">From {ownerFirst}</p>
          <div className="border-t border-mist my-3" />
          {message ? (
            <p className="font-scholar italic text-[15px] text-night leading-[1.85]">
              {message.substring(0, 240)}{message.length > 240 ? '…' : ''}
            </p>
          ) : (
            <p className="font-scholar italic text-[14px] text-night/50 leading-[1.85]">
              Your package is waiting for you.
            </p>
          )}

          {/* Voice note */}
          {data.recipient?.voice_note_url && (
            <div className="bg-white border border-mist rounded-[14px] h-[52px] flex items-center gap-3 px-3 mt-4">
              <button
                onClick={() => setPlayingVoice(!playingVoice)}
                className="w-9 h-9 rounded-full bg-deep-blue flex items-center justify-center shrink-0"
              >
                {playingVoice
                  ? <div className="flex gap-[2px]"><div className="w-[3px] h-3 bg-canvas rounded-full" /><div className="w-[3px] h-3 bg-canvas rounded-full" /></div>
                  : <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1L9 6L1 11V1Z" fill="#FBFBF8" /></svg>}
              </button>
              <div className="flex flex-1 gap-[2px] items-center">
                {[3,5,8,4,6,9,3,7,5,4,8,3,6,5].map((h, i) => (
                  <div key={i} className="bg-mid-grey/50 rounded-full w-[3px]" style={{height: h * 1.6}} />
                ))}
              </div>
              <p className="text-mid-grey text-[11px] shrink-0">0:32</p>
              {playingVoice && <audio src={data.recipient.voice_note_url} autoPlay onEnded={() => setPlayingVoice(false)} />}
            </div>
          )}
        </div>
      </div>

      {/* Fixed CTA */}
      <div className="flex-shrink-0 px-5 pb-12 pt-4 bg-night">
        <button onClick={handleOpen} className="w-full h-14 bg-canvas text-night rounded-full text-[15px] font-medium">
          Open your package →
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────

export default function RecipientExperiencePage() {
  const { token } = useParams<{ token: string }>();
  const [phase, setPhase] = useState<Phase>('loading');
  const [data, setData] = useState<ViewData | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const res = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-ac7d5157/recipient/${token}`,
          { headers: { 'Content-Type': 'application/json' } }
        );
        if (!res.ok) {
          setErrorMsg('This link is no longer active.');
          setPhase('error');
          return;
        }
        const json = await res.json();
        setData(json);
        // Always show holding screen first — CTA only appears if vault is unlocked
        setPhase('holding');
      } catch {
        setErrorMsg('Unable to load. Please check your connection.');
        setPhase('error');
      }
    })();
  }, [token]);

  if (phase === 'loading') return <LoadingScreen />;
  if (phase === 'error') return <ErrorScreen message={errorMsg} />;

  const vaultUnlocked = (data?.owner as any)?.vault_status === 'unlocked';

  if (phase === 'holding') {
    return (
      <HoldingScreen
        ownerName={data?.owner?.full_name ?? null}
        unlocked={vaultUnlocked}
        onContinue={() => setPhase('reveal')}
      />
    );
  }

  if (phase === 'reveal') {
    return (
      <RevealScreen
        data={data!}
        onOpen={() => setPhase('home')}
      />
    );
  }

  // Home — full recipient experience
  return (
    <div className="h-full overflow-hidden">
      {data && (
        <RecipientView
          data={data}
          isPreview={false}
          token={token}
          vaultUnlocked={vaultUnlocked}
        />
      )}
    </div>
  );
}
