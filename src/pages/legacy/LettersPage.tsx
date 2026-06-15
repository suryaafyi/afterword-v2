import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { PersonAvatar } from '../../components/ui/PersonAvatar';
import { BottomSheet } from '../../components/ui/BottomSheet';

interface Recipient {
  id: string;
  name: string;
  relationship: string | null;
  color: string | null;
  personal_message: string | null;
  voice_note_url: string | null;
  letter_photo_urls: string[] | null;
}

type AvatarColor = 'deep-blue' | 'coral' | 'cornflower' | 'pear';
const COLORS: AvatarColor[] = ['deep-blue', 'coral', 'cornflower', 'pear'];

export default function LettersPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewingRecipient, setViewingRecipient] = useState<Recipient | null>(null);
  const [playingVoice, setPlayingVoice] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    supabase
      .from('recipients')
      .select('id, name, relationship, color, personal_message, voice_note_url, letter_photo_urls')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        setRecipients(data ?? []);
        setLoading(false);
      });
  }, [user?.id]);

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      {/* Header */}
      <div className="flex items-start px-[24px] pt-[56px] pb-4 gap-3">
        <button onClick={() => navigate('/legacy')} className="w-[24px] h-[24px] flex items-center justify-center mt-2 shrink-0">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <div>
          <p className="font-scholar italic text-[34px] text-night leading-tight">Letters to Loved Ones</p>
          <p className="text-mid-grey text-sm mt-1">Personal messages for the people you love</p>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col gap-4 px-[24px] mt-2">
          {[1, 2].map((i) => <div key={i} className="h-[120px] bg-mist rounded-2xl animate-pulse" />)}
        </div>
      ) : recipients.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-[24px] pt-16 gap-4">
          <p className="font-scholar italic text-xl text-night">No loved ones added yet</p>
          <p className="text-mid-grey text-sm text-center">Add the people you love in the People tab</p>
          <button onClick={() => navigate('/people')} className="h-12 px-8 bg-night text-canvas rounded-full text-[15px] font-medium mt-2">
            Go to People
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4 px-[24px] mt-2">
          {recipients.map((r, i) => (
            <div key={r.id} className="bg-white border border-mist rounded-2xl p-4">
              {/* Top row */}
              <div className="flex items-center gap-3">
                <PersonAvatar name={r.name} color={COLORS[i % 4]} showLabels={false} />
                <div className="flex-1 min-w-0">
                  <p className="font-scholar italic text-lg text-night leading-tight">{r.name}</p>
                  {r.relationship && <p className="text-mid-grey text-[12px]">{r.relationship}</p>}
                </div>
                {r.personal_message ? (
                  <span className="bg-pear text-night text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0">Written</span>
                ) : (
                  <span className="bg-mist text-mid-grey text-[10px] px-2 py-0.5 rounded-full shrink-0">Not written</span>
                )}
              </div>

              {/* Preview snippet */}
              {r.personal_message && (
                <>
                  <div className="border-t border-mist my-3" />
                  <p
                    className="font-scholar italic text-sm text-night/70 line-clamp-2 leading-relaxed cursor-pointer"
                    onClick={() => setViewingRecipient(r)}
                  >
                    {r.personal_message}
                  </p>
                </>
              )}

              {/* Action buttons */}
              <div className="flex gap-2 mt-3">
                {r.personal_message ? (
                  <>
                    {/* View letter */}
                    <button
                      onClick={() => setViewingRecipient(r)}
                      className="flex-1 h-9 rounded-full bg-night text-canvas flex items-center justify-center gap-1.5 text-[12px] font-medium"
                    >
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <path d="M1 6.5C1 6.5 2.5 3 6.5 3C10.5 3 12 6.5 12 6.5C12 6.5 10.5 10 6.5 10C2.5 10 1 6.5 1 6.5Z" stroke="#FBFBF8" strokeWidth="1.2" strokeLinejoin="round" />
                        <circle cx="6.5" cy="6.5" r="1.5" stroke="#FBFBF8" strokeWidth="1.2" />
                      </svg>
                      View letter
                    </button>
                    {/* Edit letter */}
                    <button
                      onClick={() => navigate(`/legacy/letters/${r.id}`)}
                      className="flex-1 h-9 rounded-full border border-mist text-night flex items-center justify-center gap-1.5 text-[12px]"
                    >
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <path d="M9.5 2.5L10.5 3.5L4 10L2.5 10.5L3 9L9.5 2.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.5 3L10 4.5" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                      Edit letter
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => navigate(`/legacy/letters/${r.id}`)}
                    className="flex-1 h-9 rounded-full bg-night text-canvas flex items-center justify-center gap-1.5 text-[12px] font-medium"
                  >
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                      <path d="M6.5 2V11M2 6.5H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    Write letter
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}


      {/* ── View letter bottom sheet ── */}
      <BottomSheet open={!!viewingRecipient} onClose={() => { setViewingRecipient(null); setPlayingVoice(false); }}>
        {viewingRecipient && (
          <div className="flex flex-col" style={{ maxHeight: '80vh' }}>
            {/* Sheet header */}
            <div className="flex items-center justify-between px-5 pt-4 pb-3 flex-shrink-0">
              <p className="font-scholar italic text-[18px] text-night">Letter to {viewingRecipient.name}</p>
              <button
                onClick={() => navigate(`/legacy/letters/${viewingRecipient.id}`)}
                className="text-deep-blue text-[13px] font-medium"
              >
                Edit →
              </button>
            </div>

            {/* Parchment letter */}
            <div className="overflow-y-auto no-scrollbar px-5 pb-8">
              <div
                className="rounded-[16px] p-5 flex flex-col gap-3"
                style={{ backgroundColor: '#F7EDD8', border: '1px solid rgba(139,94,60,0.15)' }}
              >
                {/* Header strip */}
                <div className="flex items-center justify-center py-1 border-b" style={{ borderColor: '#D4B896' }}>
                  <p className="text-[9px] font-medium tracking-[0.2em] uppercase" style={{ color: '#8B5E3C' }}>
                    A LETTER FOR {viewingRecipient.name.toUpperCase()}
                  </p>
                </div>
                
                {/* Stamp photos — show if saved */}
                {viewingRecipient?.letter_photo_urls && viewingRecipient.letter_photo_urls.length > 0 && (
                <div className="flex justify-end gap-2 px-5 pt-3">
                  {viewingRecipient.letter_photo_urls.slice(0, 2).map((url, i) => (
                  <div
                    key={i}
                    className="w-[72px] h-[86px] rounded-[4px] overflow-hidden"
                    style={{ border: '1px solid #D4B896' }}
                    >
                    <img src={url} alt="letter photo" className="w-full h-full object-cover" />
                  </div>
                ))}
                </div>
              )}
                
                {/* Salutation */}
                <p className="font-scholar italic text-[22px] mt-1" style={{ color: '#4A2C1A' }}>
                  Dear {viewingRecipient.name},
                </p>

                {/* Ruling lines behind text */}
                <div className="relative">
                  <p
                    className="font-scholar italic text-[15px] leading-[28px] whitespace-pre-wrap"
                    style={{ color: '#4A2C1A' }}
                  >
                    {viewingRecipient.personal_message}
                  </p>
                </div>

                {/* Voice note player */}
                {viewingRecipient.voice_note_url && (
                  <>
                    <div className="border-t mt-2" style={{ borderColor: '#D4B896' }} />
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setPlayingVoice(!playingVoice)}
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: '#F4845F' }}
                      >
                        {playingVoice ? (
                          <div className="flex gap-[3px]">
                            <div className="w-1 h-3.5 bg-white rounded-full" />
                            <div className="w-1 h-3.5 bg-white rounded-full" />
                          </div>
                        ) : (
                          <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                            <path d="M1 1L9 6L1 11V1Z" fill="white" />
                          </svg>
                        )}
                      </button>
                      <div className="flex flex-1 gap-[2px] items-center">
                        {[3, 5, 8, 4, 6, 9, 3, 7, 5, 4, 8, 3, 6, 5, 7, 4, 8, 3].map((h, idx) => (
                          <div
                            key={idx}
                            className="rounded-full w-[3px]"
                            style={{ height: h * 1.8, backgroundColor: 'rgba(139,94,60,0.4)' }}
                          />
                        ))}
                      </div>
                      <p className="text-[10px]" style={{ color: 'rgba(139,94,60,0.6)' }}>Voice note</p>
                    </div>
                    {playingVoice && (
                      <audio src={viewingRecipient.voice_note_url} autoPlay onEnded={() => setPlayingVoice(false)} />
                    )}
                  </>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between mt-1 pt-2 border-t" style={{ borderColor: '#D4B896' }}>
                  <p className="text-[9px]" style={{ color: 'rgba(139,94,60,0.5)' }}>
                    {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ border: '1px dashed rgba(139,94,60,0.3)' }}>
                    <p className="text-[6px] text-center leading-tight" style={{ color: 'rgba(139,94,60,0.4)' }}>AFTER{'\n'}WORD</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
