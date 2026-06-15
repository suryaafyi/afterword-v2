import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router';
import { Mic, MicOff } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Recipient { id: string; name: string; }
interface UserProfile { full_name: string | null; }

// Ruling lines every 28px
const RULING_LINES = Array.from({ length: 16 }, (_, i) => i * 28);

export default function LetterComposerPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { recipientId } = useParams<{ recipientId: string }>();

  const [recipient, setRecipient] = useState<Recipient | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [letterText, setLetterText] = useState('');
  const [saving, setSaving] = useState(false);

  // Stamp photos (shown in UI, stored as signed URLs)
  const [stampPhotos, setStampPhotos] = useState<[string | null, string | null]>([null, null]);
  const [uploadingStamp, setUploadingStamp] = useState<[boolean, boolean]>([false, false]);
  const stamp0Ref = useRef<HTMLInputElement>(null);
  const stamp1Ref = useRef<HTMLInputElement>(null);

  // Voice note
  const [isRecording, setIsRecording] = useState(false);
  const [voiceNoteUrl, setVoiceNoteUrl] = useState('');
  const [recordedBlobUrl, setRecordedBlobUrl] = useState('');
  const [uploadingVoice, setUploadingVoice] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || !recipientId) return;
      const [rRes, uRes] = await Promise.all([
        supabase.from('recipients').select('id, name, personal_message, voice_note_url, letter_photo_urls').eq('id', recipientId).single(),
        supabase.from('users').select('full_name').eq('id', user.id).single(),
      ]);
      setRecipient(rRes.data);
      setLetterText(rRes.data?.personal_message ?? '');
      setLetterText(rRes.data?.personal_message ?? '');
      setVoiceNoteUrl(rRes.data?.voice_note_url ?? '');
      setUserProfile(uRes.data);
      
      const dbPhotos: (string | null)[] = rRes.data?.letter_photo_urls ?? [];
      setStampPhotos([dbPhotos[0] ?? null, dbPhotos[1] ?? null]);
    };
    load();
  }, [recipientId]);

  // ── Upload stamp photo ──
  const handleStampPhoto = async (e: React.ChangeEvent<HTMLInputElement>, idx: 0 | 1) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    
    const uploading = [...uploadingStamp] as [boolean, boolean];
    uploading[idx] = true;
    setUploadingStamp(uploading);
    
    const ext = file.name.split('.').pop();
    const path = `${user.id}/${Date.now()}_${idx}.${ext}`;
    
    // Use 'letters' bucket (public — no signed URL needed)
    const { error } = await supabase.storage.from('letters').upload(path, file);
    if (!error) {
      const { data } = supabase.storage.from('letters').getPublicUrl(path);
      if (data?.publicUrl) {
        const photos = [...stampPhotos] as [string | null, string | null];
        photos[idx] = data.publicUrl;
        setStampPhotos(photos);
      }
    }
    
    const done = [...uploadingStamp] as [boolean, boolean];
    done[idx] = false;
    setUploadingStamp(done);
    e.target.value = '';
  };

  // ── Mic toggle ──
  const toggleMic = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';
      const recorder = new MediaRecorder(stream, { mimeType });
      audioChunksRef.current = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) audioChunksRef.current.push(e.data); };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        setRecordedBlobUrl(URL.createObjectURL(blob));
        const { data: { user } } = await supabase.auth.getUser();
        if (user && recipientId) {
          setUploadingVoice(true);
          const ext = mimeType.includes('webm') ? 'webm' : 'm4a';
          const path = `${user.id}/${Date.now()}.${ext}`;
          const { error } = await supabase.storage.from('voice-notes').upload(path, blob);
          if (!error) {
            const { data } = await supabase.storage.from('voice-notes').createSignedUrl(path, 315360000);
            if (data?.signedUrl) setVoiceNoteUrl(data.signedUrl);
          }
          setUploadingVoice(false);
        }
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      alert('Microphone access denied. Please allow mic access in your browser settings.');
    }
  };

  // ── Save ──
  const handleSave = async () => {
    if (!recipientId) return;
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    // Change the update call to:
    const updates: Record<string, unknown> = {
      personal_message: letterText,
      letter_photo_urls: stampPhotos.filter(Boolean),
    };
    if (voiceNoteUrl) updates.voice_note_url = voiceNoteUrl;
    await supabase.from('recipients').update(updates).eq('id', recipientId).eq('user_id', user!.id);
    setSaving(false);
    const returnTo = (location.state as { returnTo?: string })?.returnTo;
    navigate(returnTo ?? '/legacy/letters');
  };

  const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const name = recipient?.name ?? '…';
  const ownerName = userProfile?.full_name ?? 'You';

  return (
    <div className="h-full flex flex-col overflow-hidden" style={{ backgroundColor: '#2C1810' }}>
      {/* Hidden file inputs for stamp photos */}
      <input ref={stamp0Ref} type="file" accept="image/*" className="hidden" onChange={(e) => handleStampPhoto(e, 0)} />
      <input ref={stamp1Ref} type="file" accept="image/*" className="hidden" onChange={(e) => handleStampPhoto(e, 1)} />

      {/* Top bar */}
      <div className="flex-shrink-0 h-[52px] flex items-center justify-between px-5 pt-10">
        <button onClick={() => navigate('/legacy/letters')}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M16 5L5 17M5 5L16 17" stroke="#FBFBF8" strokeOpacity="0.6" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </button>
        <p className="text-canvas/50 text-[13px]">Letter to {name}</p>
        <button onClick={handleSave} disabled={saving} className="text-pear text-[15px] font-medium disabled:opacity-40">
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>

      {/* Stamp card — scrollable */}
      <div className="flex-1 min-h-0 mx-4 mb-4 mt-2 flex flex-col rounded-[20px] overflow-hidden" style={{ backgroundColor: '#F7EDD8' }}>

        {/* Header strip */}
        <div className="flex-shrink-0 h-[44px] border-b flex items-center justify-center" style={{ borderColor: '#D4B896' }}>
          <p className="text-[10px] font-medium tracking-[0.2em] uppercase" style={{ color: '#8B5E3C' }}>
            A LETTER FOR {name.toUpperCase()}
          </p>
        </div>

        {/* TO/FROM + stamp boxes */}
        <div className="flex-shrink-0 flex items-start justify-between px-5 py-4">
          <div className="flex flex-col gap-3">
            {/* TO */}
            <div>
              <p className="text-[10px] uppercase tracking-wide mb-1" style={{ color: 'rgba(139,94,60,0.7)' }}>TO:</p>
              <p className="font-scholar italic text-[20px]" style={{ color: '#4A2C1A' }}>{name}</p>
              <div className="h-[0.75px] w-[100px] mt-1" style={{ backgroundColor: '#8B5E3C' }} />
            </div>
            {/* FROM */}
            <div>
              <p className="text-[10px] uppercase tracking-wide mb-1" style={{ color: 'rgba(139,94,60,0.7)' }}>FROM:</p>
              <p className="font-scholar italic text-[20px]" style={{ color: '#4A2C1A' }}>{ownerName}</p>
              <div className="h-[0.75px] w-[100px] mt-1" style={{ backgroundColor: '#8B5E3C' }} />
            </div>
          </div>

          {/* Photo stamps — now tappable */}
          <div className="flex gap-2">
            {([0, 1] as const).map((idx) => (
              <button
                key={idx}
                onClick={() => (idx === 0 ? stamp0Ref : stamp1Ref).current?.click()}
                disabled={uploadingStamp[idx]}
                className="w-[80px] h-[96px] rounded-[4px] overflow-hidden flex flex-col items-center justify-center relative"
                style={{ border: '1.5px dashed #8B5E3C', backgroundColor: '#F0DFC0' }}
              >
                {uploadingStamp[idx] ? (
                  <span className="w-5 h-5 border-2 border-amber-700/30 border-t-amber-700 rounded-full animate-spin" />
                ) : stampPhotos[idx] ? (
                  <img src={stampPhotos[idx]!} alt="stamp" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="5" width="20" height="16" rx="2" stroke="rgba(139,94,60,0.5)" strokeWidth="1.5" />
                      <circle cx="12" cy="13" r="4" stroke="rgba(139,94,60,0.5)" strokeWidth="1.5" />
                      <path d="M8 5V4C8 2.9 8.9 2 10 2H14C15.1 2 16 2.9 16 4V5" stroke="rgba(139,94,60,0.5)" strokeWidth="1.5" />
                    </svg>
                    <p className="text-[9px] mt-1" style={{ color: 'rgba(139,94,60,0.5)' }}>Add photo</p>
                  </>
                )}
                {/* Replace photo hint overlay */}
                {stampPhotos[idx] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
                    <p className="text-white text-[9px] text-center">Tap to change</p>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Salutation */}
        <div className="flex-shrink-0 px-5">
          <p className="font-scholar italic text-[24px]" style={{ color: '#4A2C1A' }}>Dear {name},</p>
        </div>

        {/* Writing area — scrollable within card */}
        <div className="flex-1 min-h-0 px-5 pt-2 relative overflow-hidden">
          {/* Ruling lines */}
          {RULING_LINES.map((top) => (
            <div
              key={top}
              className="absolute left-5 right-5 h-[0.75px]"
              style={{ top: top + 4, backgroundColor: 'rgba(212,184,150,0.55)' }}
            />
          ))}
          <textarea
            value={letterText}
            onChange={(e) => setLetterText(e.target.value)}
            placeholder="There are things I have always wanted to say to you…"
            className="absolute inset-0 px-5 pt-1 bg-transparent resize-none outline-none z-10 font-scholar italic text-[15px] leading-[28px]"
            style={{ color: '#4A2C1A' }}
          />
        </div>

        {/* Footer */}
        <div
          className="flex-shrink-0 flex items-center justify-between px-5 py-3"
          style={{ borderTop: '0.75px solid #D4B896' }}
        >
          {/* Date */}
          <p className="text-[10px]" style={{ color: 'rgba(139,94,60,0.6)' }}>{today}</p>

          {/* Mic button — now functional */}
          <div className="flex items-center gap-3">
            {/* Recording status */}
            {isRecording && (
              <div className="flex gap-[2px] items-center">
                {[4, 7, 5, 9, 4, 7, 5].map((h, i) => (
                  <div
                    key={i}
                    className="rounded-full w-[2px] animate-bounce"
                    style={{ height: h, backgroundColor: '#F4845F', animationDelay: `${i * 80}ms` }}
                  />
                ))}
              </div>
            )}
            {uploadingVoice && (
              <span className="text-[10px]" style={{ color: 'rgba(139,94,60,0.6)' }}>Saving…</span>
            )}
            {voiceNoteUrl && !isRecording && (
              <p className="text-[10px]" style={{ color: '#8B5E3C' }}>✓ Voice note</p>
            )}

            <button
              onClick={toggleMic}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
              style={{ backgroundColor: isRecording ? '#C0392B' : '#F4845F' }}
            >
              {isRecording
                ? <MicOff size={17} color="white" />
                : <Mic size={17} color="white" />}
            </button>
          </div>

          {/* Afterword stamp */}
          <div className="w-[38px] h-[38px] rounded-full flex items-center justify-center" style={{ border: '1.5px dashed rgba(139,94,60,0.3)' }}>
            <p className="text-[6px] text-center leading-tight" style={{ color: 'rgba(139,94,60,0.4)' }}>AFTER{'\n'}WORD</p>
          </div>
        </div>

        {/* Voice note playback (shown after recording) */}
        {recordedBlobUrl && !isRecording && (
          <div className="flex-shrink-0 px-5 pb-3">
            <audio src={recordedBlobUrl} controls className="w-full h-9" style={{ filter: 'sepia(0.3)' }} />
          </div>
        )}
      </div>
    </div>
  );
}
