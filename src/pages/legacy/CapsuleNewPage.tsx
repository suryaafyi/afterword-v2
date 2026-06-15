import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Mic, MicOff } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { BottomSheet } from '../../components/ui/BottomSheet';

interface Recipient { id: string; name: string; }

type TriggerType = 'on_passing' | 'date' | 'event';

const TRIGGER_OPTIONS: { key: TriggerType; label: string; desc: string }[] = [
  { key: 'on_passing', label: 'Upon my passing',    desc: 'Delivered when the time comes' },
  { key: 'date',       label: 'On a specific date', desc: 'Set a date in the future' },
  { key: 'event',      label: 'A life event',       desc: 'A birthday, wedding, graduation…' },
];

// Common life events for quick pick
const LIFE_EVENT_SUGGESTIONS = [
  '18th birthday', '21st birthday', 'Wedding day', 'First child',
  'Graduation', 'Retirement', 'On my 80th birthday', 'Milestone anniversary',
];

export default function CapsuleNewPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [selectedRecipient, setSelectedRecipient] = useState<Recipient | null>(null);

  // Trigger
  const [triggerType, setTriggerType] = useState<TriggerType>('on_passing');
  const [triggerDate, setTriggerDate] = useState('');
  const [triggerEvent, setTriggerEvent] = useState('');

  // Content
  const [messageText, setMessageText] = useState('');
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const [voiceNoteUrl, setVoiceNoteUrl] = useState('');

  // UI state
  const [showRecipientPicker, setShowRecipientPicker] = useState(false);
  const [showTriggerPicker, setShowTriggerPicker] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Voice recording
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState('');
  const [uploadingVoice, setUploadingVoice] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  const [showLinkSheet, setShowLinkSheet] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');

  useEffect(() => {
    if (!user?.id) return;
    supabase.from('recipients').select('id, name').eq('user_id', user.id)
      .then(({ data }) => setRecipients(data ?? []));
  }, [user?.id]);

  // ── Computed trigger label ──
  const triggerLabel = (() => {
    if (triggerType === 'on_passing') return 'Upon my passing';
    if (triggerType === 'date') {
      return triggerDate
        ? new Date(triggerDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
        : 'Choose a date →';
    }
    return triggerEvent || 'A life event →';
  })();

  // ── Photo upload ──
  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user?.id) return;
    setUploadingPhoto(true);
    const ext = file.name.split('.').pop();
    const path = `${user.id}/capsules/${Date.now()}.${ext}`;
    const { error: err } = await supabase.storage.from('memories').upload(path, file);
    if (!err) {
      const { data } = await supabase.storage.from('memories').createSignedUrl(path, 315360000);
      if (data?.signedUrl) setPhotoUrls((prev) => [...prev, data.signedUrl]);
    }
    setUploadingPhoto(false);
    e.target.value = '';
  };

  // ── Mic recording ──
  const toggleMic = async () => {
    if (isRecording) { mediaRecorderRef.current?.stop(); setIsRecording(false); return; }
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
        if (user?.id) {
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
    } catch { alert('Microphone access denied. Please allow mic access.'); }
  };

  // ── Seal capsule ──
  const handleSeal = async () => {
    if (!selectedRecipient) { setError('Please select who this is for.'); return; }
    if (!messageText.trim() && photoUrls.length === 0 && !voiceNoteUrl) {
      setError('Add a message, photo, or voice note before sealing.'); return;
    }
    if (triggerType === 'date' && !triggerDate) { setError('Please choose a date.'); return; }
    if (triggerType === 'event' && !triggerEvent.trim()) { setError('Please describe the life event.'); return; }

    setSaving(true); setError('');
    const { error: err } = await supabase.from('capsules').insert({
      user_id: user!.id,
      recipient_id: selectedRecipient.id,
      body: messageText.trim() || null,
      trigger_type: triggerType,                          // 'on_passing' | 'date' | 'event'
      trigger_date: triggerDate || null,
      trigger_event: triggerEvent.trim() || null,
      is_sealed: true,
      sealed_at: new Date().toISOString(),
      photo_urls: photoUrls.length > 0 ? photoUrls : [],
      voice_note_url: voiceNoteUrl || null,
    });
    setSaving(false);
    if (err) { setError(err.message); return; }
    navigate('/legacy/capsules');
  };

  // What content types are included
  const hasBody = messageText.trim().length > 0;
  const hasVoice = !!voiceNoteUrl;
  const hasPhoto = photoUrls.length > 0;

  return (
    <div className="size-full bg-night flex flex-col overflow-hidden">
      {/* Hidden inputs */}
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />

      {/* ── Top bar ── */}
      <div className="flex-shrink-0 flex items-center justify-between h-[52px] px-[16px] pt-10">
        <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M17 5L5 17M5 5L17 17" stroke="#FBFBF8" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </button>
        <p className="text-canvas text-[13px]">New capsule</p>
        <div className="w-8" />
      </div>

      {/* ── Setup rows ── */}
      <div className="flex-shrink-0 border-b border-canvas/10">
        {/* For */}
        <button
          onClick={() => setShowRecipientPicker(true)}
          className="h-[52px] flex items-center justify-between px-6 w-full border-b border-canvas/10"
        >
          <span className="text-canvas/45 text-[13px]">For:</span>
          <div className="flex items-center gap-1">
            <span className={`font-scholar italic text-[18px] ${selectedRecipient ? 'text-canvas' : 'text-canvas/30 text-[14px] not-italic'}`}>
              {selectedRecipient?.name ?? 'Select person'}
            </span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12L10 8L6 4" stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" opacity="0.4" />
            </svg>
          </div>
        </button>

        {/* Open when */}
        <button
          onClick={() => setShowTriggerPicker(true)}
          className="h-[52px] flex items-center justify-between px-6 w-full"
        >
          <span className="text-canvas/45 text-[13px]">Open when:</span>
          <div className="flex items-center gap-1">
            <span className="font-scholar italic text-[14px] text-deep-blue">{triggerLabel}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12L10 8L6 4" stroke="#4A6FA5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" opacity="0.7" />
            </svg>
          </div>
        </button>
      </div>

      {/* ── Contains row ── */}
      <div className="flex-shrink-0 h-[48px] flex items-center justify-between px-6 border-b border-canvas/10">
        <span className="text-canvas/45 text-[13px]">Contains:</span>
        <div className="flex gap-2 items-center">
          {/* Envelope — active if has text */}
          <div className={`w-7 h-7 rounded-full flex items-center justify-center ${hasBody ? 'bg-deep-blue' : 'bg-canvas/10'}`}>
            <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
              <rect x="0.5" y="0.5" width="13" height="10" rx="1.5" stroke={hasBody ? '#FBFBF8' : 'rgba(251,251,248,0.4)'} strokeWidth="1.1" />
              <path d="M0.5 3L7 6.5L13.5 3" stroke={hasBody ? '#FBFBF8' : 'rgba(251,251,248,0.4)'} strokeWidth="1.1" />
            </svg>
          </div>
          {/* Mic — active if has voice */}
          <div className={`w-7 h-7 rounded-full flex items-center justify-center ${hasVoice ? 'bg-deep-blue' : 'bg-canvas/10'}`}>
            <svg width="9" height="13" viewBox="0 0 9 13" fill="none">
              <rect x="2.5" y="0.5" width="4" height="6.5" rx="2" stroke={hasVoice ? '#FBFBF8' : 'rgba(251,251,248,0.4)'} strokeWidth="1.1" />
              <path d="M0.5 6C0.5 7.9 2.3 9.5 4.5 9.5C6.7 9.5 8.5 7.9 8.5 6" stroke={hasVoice ? '#FBFBF8' : 'rgba(251,251,248,0.4)'} strokeWidth="1.1" strokeLinecap="round" />
              <path d="M4.5 9.5V12.5" stroke={hasVoice ? '#FBFBF8' : 'rgba(251,251,248,0.4)'} strokeWidth="1.1" strokeLinecap="round" />
            </svg>
          </div>
          {/* Camera — active if has photo */}
          <div className={`w-7 h-7 rounded-full flex items-center justify-center ${hasPhoto ? 'bg-deep-blue' : 'bg-canvas/10'}`}>
            <svg width="13" height="11" viewBox="0 0 13 11" fill="none">
              <rect x="0.5" y="1.5" width="12" height="9" rx="1.5" stroke={hasPhoto ? '#FBFBF8' : 'rgba(251,251,248,0.4)'} strokeWidth="1.1" />
              <circle cx="6.5" cy="6" r="2" stroke={hasPhoto ? '#FBFBF8' : 'rgba(251,251,248,0.4)'} strokeWidth="1.1" />
              <path d="M4 1.5V1C4 0.4 4.4 0 5 0H8C8.6 0 9 0.4 9 1V1.5" stroke={hasPhoto ? '#FBFBF8' : 'rgba(251,251,248,0.4)'} strokeWidth="1.1" />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Writing area ── */}
      <div className="flex-1 min-h-0 px-6 pt-3 overflow-y-auto no-scrollbar">
        <div className="border-t-2 border-deep-blue pt-3 h-full">
          {/* Photo previews */}
          {photoUrls.length > 0 && (
            <div className="flex gap-2 flex-wrap mb-3">
              {photoUrls.map((url, i) => (
                <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden">
                  <img src={url} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => setPhotoUrls((p) => p.filter((_, j) => j !== i))}
                    className="absolute top-0.5 right-0.5 w-4 h-4 bg-black/60 rounded-full flex items-center justify-center"
                  >
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1 1L7 7M7 1L1 7" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
          {/* Voice note playback */}
          {recordedBlobUrl && (
            <div className="mb-3">
              <audio src={recordedBlobUrl} controls className="w-full h-8" />
            </div>
          )}
          <textarea
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={`Write your message to ${selectedRecipient?.name ?? 'them'}…`}
            className="w-full h-full bg-transparent outline-none font-scholar italic text-[18px] text-canvas leading-[1.75] placeholder:text-canvas/22 resize-none min-h-[160px]"
          />
        </div>
      </div>

      {error && <p className="px-6 text-coral text-[12px] pb-2 flex-shrink-0">{error}</p>}

{/* ── Bottom toolbar ── */}
<div
  className="flex-shrink-0 bg-canvas border-t border-mist/20"
  style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
>
  <div className="h-[56px] flex items-center justify-between px-5">
    {/* Mic */}
    <button onClick={toggleMic}
      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${isRecording ? 'bg-coral' : 'bg-mist'}`}>
      {isRecording ? <MicOff size={16} className="text-canvas" /> : <Mic size={16} className="text-mid-grey" />}
    </button>

    {/* Photo */}
    <button onClick={() => fileInputRef.current?.click()} disabled={uploadingPhoto}
      className="w-9 h-9 rounded-full bg-mist flex items-center justify-center disabled:opacity-50">
      {uploadingPhoto
        ? <span className="w-4 h-4 border-2 border-mid-grey/30 border-t-mid-grey rounded-full animate-spin" />
        : <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
            <rect x="0.5" y="1.5" width="15" height="12" rx="2" stroke="#6B7280" strokeWidth="1.3" />
            <circle cx="8" cy="7.5" r="2.5" stroke="#6B7280" strokeWidth="1.3" />
            <path d="M5 1.5V1C5 0.4 5.4 0 6 0H10C10.6 0 11 0.4 11 1V1.5" stroke="#6B7280" strokeWidth="1.3" />
          </svg>}
    </button>

    {/* Link */}
    <button onClick={() => setShowLinkSheet(true)}
      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${linkUrl ? 'bg-deep-blue' : 'bg-mist'}`}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M6.5 9.5C7.2 10.4 8.4 10.9 9.6 10.7L11.5 10.4C13.1 10.1 14.2 8.6 13.9 7L13.6 5.1C13.3 3.5 11.8 2.4 10.2 2.7L9.4 2.8"
          stroke={linkUrl ? '#FBFBF8' : '#6B7280'} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M9.5 6.5C8.8 5.6 7.6 5.1 6.4 5.3L4.5 5.6C2.9 5.9 1.8 7.4 2.1 9L2.4 10.9C2.7 12.5 4.2 13.6 5.8 13.3L6.6 13.2"
          stroke={linkUrl ? '#FBFBF8' : '#6B7280'} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M6.5 9.5L9.5 6.5" stroke={linkUrl ? '#FBFBF8' : '#6B7280'} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </button>

    {/* Status indicators */}
    {isRecording && (
      <div className="flex gap-[2px] items-center">
        {[4, 6, 8, 5, 7].map((h, i) => (
          <div key={i} className="rounded-full w-[2px] bg-coral animate-bounce" style={{ height: h, animationDelay: `${i * 80}ms` }} />
        ))}
      </div>
    )}
    {uploadingVoice && <p className="text-mid-grey text-[11px]">Uploading…</p>}
    {voiceNoteUrl && !isRecording && <p className="text-pear text-[11px] font-medium">✓ Voice</p>}

    {/* Seal capsule */}
    <button onClick={handleSeal} disabled={saving}
      className="flex items-center gap-2 text-night text-[15px] font-medium bg-canvas px-5 py-2.5 rounded-full disabled:opacity-60">
      {saving
        ? <span className="w-4 h-4 border-2 border-night/20 border-t-night rounded-full animate-spin" />
        : 'Seal capsule'}
    </button>
  </div>
</div>

      {/* ── Recipient picker ── */}
      <BottomSheet open={showRecipientPicker} onClose={() => setShowRecipientPicker(false)}>
        <div className="px-5 pt-4 pb-8">
          <p className="font-scholar italic text-[20px] text-night mb-4">Who is this for?</p>
          {recipients.length === 0 ? (
            <p className="text-mid-grey text-sm">No recipients yet. Add people in the People tab.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {recipients.map((r) => (
                <button
                  key={r.id}
                  onClick={() => { setSelectedRecipient(r); setShowRecipientPicker(false); }}
                  className={`h-[52px] rounded-[14px] flex items-center px-4 text-left transition-colors ${
                    selectedRecipient?.id === r.id ? 'bg-deep-blue text-canvas' : 'bg-white border border-mist text-night'
                  }`}
                >
                  <span className="font-scholar italic text-[18px]">{r.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </BottomSheet>

      {/* ── Trigger picker ── */}
      <BottomSheet open={showTriggerPicker} onClose={() => setShowTriggerPicker(false)}>
        <div className="px-5 pt-4 pb-8 flex flex-col gap-3">
          <p className="font-scholar italic text-[20px] text-night">When should this open?</p>

          {TRIGGER_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              onClick={() => setTriggerType(opt.key)}
              className={`w-full rounded-[14px] px-4 py-3 text-left transition-colors border ${
                triggerType === opt.key ? 'bg-deep-blue border-deep-blue' : 'bg-white border-mist'
              }`}
            >
              <p className={`font-scholar italic text-[16px] ${triggerType === opt.key ? 'text-canvas' : 'text-night'}`}>
                {opt.label}
              </p>
              <p className={`text-[12px] mt-0.5 ${triggerType === opt.key ? 'text-canvas/60' : 'text-mid-grey'}`}>
                {opt.desc}
              </p>
            </button>
          ))}

          {/* Date picker — shown when 'date' selected */}
          {triggerType === 'date' && (
            <div className="mt-1">
              <p className="text-mid-grey text-[12px] mb-2">Choose a date</p>
              <input
                type="date"
                value={triggerDate}
                onChange={(e) => setTriggerDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] outline-none"
              />
            </div>
          )}

          {/* Event input — shown when 'event' selected */}
          {triggerType === 'event' && (
            <div className="mt-1">
              <p className="text-mid-grey text-[12px] mb-2">Which life event?</p>
              {/* Quick suggestions */}
              <div className="flex flex-wrap gap-2 mb-3">
                {LIFE_EVENT_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setTriggerEvent(s)}
                    className={`px-3 py-1.5 rounded-full text-[12px] transition-colors ${
                      triggerEvent === s ? 'bg-night text-canvas' : 'bg-white border border-mist text-night'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={triggerEvent}
                onChange={(e) => setTriggerEvent(e.target.value)}
                placeholder="Or describe the moment…"
                className="w-full bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] placeholder:text-mid-grey outline-none"
              />
            </div>
          )}

          <button
            onClick={() => setShowTriggerPicker(false)}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium mt-2"
          >
            Confirm
          </button>
        </div>
      </BottomSheet>

      {/* ── Link sheet ── */}
      <BottomSheet open={showLinkSheet} onClose={() => setShowLinkSheet(false)}>
        <div className="px-5 pt-4 pb-8 flex flex-col gap-3">
          <p className="font-scholar italic text-[20px] text-night">Add a link</p>
          <p className="text-mid-grey text-[13px]">A song, video, article — something they should have.</p>
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://…"
            className="bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] placeholder:text-mid-grey outline-none w-full"
            />
          {linkUrl && (<div className="bg-mist rounded-[14px] p-3 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M6.5 9.5C7.2 10.4 8.4 10.9 9.6 10.7L11.5 10.4C13.1 10.1 14.2 8.6 13.9 7L13.6 5.1C13.3 3.5 11.8 2.4 10.2 2.7L9.4 2.8"
                stroke="#4A6FA5" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M9.5 6.5C8.8 5.6 7.6 5.1 6.4 5.3L4.5 5.6C2.9 5.9 1.8 7.4 2.1 9L2.4 10.9C2.7 12.5 4.2 13.6 5.8 13.3L6.6 13.2"
                stroke="#4A6FA5" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M6.5 9.5L9.5 6.5" stroke="#4A6FA5" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <p className="text-deep-blue text-[12px] truncate flex-1">{linkUrl}</p>
            <button onClick={() => setLinkUrl('')} className="text-mid-grey text-[11px] shrink-0">Remove</button>
          </div>)}
          <button
            onClick={() => {
              // Append link to message if not already in it
              if (linkUrl && !messageText.includes(linkUrl)) {
                setMessageText((prev) => prev ? `${prev}\n\n${linkUrl}` : linkUrl);
              }
              setShowLinkSheet(false);
            }}
            disabled={!linkUrl}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium disabled:opacity-40"
            >
            Add to capsule
          </button>
          {linkUrl && (<button onClick={() => { setLinkUrl(''); setShowLinkSheet(false); }} className="text-mid-grey text-[13px] text-center">
            Clear link
          </button>)}
        </div>
      </BottomSheet>
    </div>
  );
}
