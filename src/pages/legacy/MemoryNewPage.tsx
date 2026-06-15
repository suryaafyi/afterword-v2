import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Mic, MicOff, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';
import { BottomSheet } from '../../components/ui/BottomSheet';

interface Recipient { id: string; name: string; color: string | null; }

type Mode = 'create' | 'ai-builder';

const PRESET_TAGS = ['Family', 'Travel', 'Milestone', 'Celebration', 'Childhood', 'Friends', 'Love', 'Holiday'];

const AVATAR_COLORS = ['deep-blue', 'coral', 'cornflower', 'pear'] as const;

// Map color token → Tailwind bg + text classes
const COLOR_MAP: Record<string, { bg: string; text: string }> = {
  'deep-blue':  { bg: 'bg-deep-blue',  text: 'text-canvas' },
  'coral':      { bg: 'bg-coral',      text: 'text-canvas' },
  'cornflower': { bg: 'bg-cornflower', text: 'text-canvas' },
  'pear':       { bg: 'bg-pear',       text: 'text-night'  },
};

const EDGE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-ac7d5157/gemini-chat`;

export default function MemoryNewPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<Mode>('create');

  // Core form
  const [bodyText, setBodyText] = useState('');
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  const [memoryDate, setMemoryDate] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [voiceNoteUrl, setVoiceNoteUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [recipients, setRecipients] = useState<Recipient[]>([]);

  // Voice note
  const [showVoiceSheet, setShowVoiceSheet] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState('');
  const [uploadingVoice, setUploadingVoice] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  // Date + Tag sheets
  const [showDateSheet, setShowDateSheet] = useState(false);
  const [tempDate, setTempDate] = useState('');
  const [showTagSheet, setShowTagSheet] = useState(false);

  // AI builder
  const [aiPeople, setAiPeople] = useState('');
  const [aiWhy, setAiWhy] = useState('');
  const [aiGenerating, setAiGenerating] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    supabase.from('recipients').select('id, name, color').eq('user_id', user.id)
      .then(({ data }) => setRecipients(data ?? []));
  }, [user?.id]);

  // ── Photo upload (signed URL — works with private bucket) ──
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length || !user?.id) return;
    setUploading(true);
    const newUrls: string[] = [];
    for (const file of files) {
      const ext = file.name.split('.').pop();
      const path = `${user.id}/${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from('memories').upload(path, file);
      if (!error) {
        const { data } = await supabase.storage.from('memories').createSignedUrl(path, 315360000);
        if (data?.signedUrl) newUrls.push(data.signedUrl);
      }
    }
    setPhotoUrls((prev) => [...prev, ...newUrls]);
    setUploading(false);
    e.target.value = '';
  };

  // ── Voice recording ──
  const startRecording = async () => {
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
    } catch {
      alert('Microphone access denied. Please allow mic access.');
    }
  };

  const stopRecording = () => { mediaRecorderRef.current?.stop(); setIsRecording(false); };

  // ── Save memory ──
  const saveMemory = async (body: string) => {
    if (!user?.id) return;
    setSaving(true);
    const rawTitle = (body || bodyText).split(/[.!?\n]/)[0]?.trim() || 'Untitled memory';
    const title = rawTitle.length > 60 ? rawTitle.slice(0, 57) + '…' : rawTitle;
    await supabase.from('memories').insert({
      user_id: user.id,
      title,
      body: body || bodyText,
      photo_urls: photoUrls,
      memory_date: memoryDate || null,
      people: selectedRecipients,
      voice_note_url: voiceNoteUrl || null,
    });
    setSaving(false);
    navigate('/legacy/memories');
  };

  // ── AI builder save ──
  const handleAiSave = async () => {
    if (!aiWhy.trim()) { await saveMemory(bodyText); return; }
    setAiGenerating(true);
    try {
      const systemPrompt = `You help preserve meaningful memories as gifts for loved ones. Based on who was in the photo and why the moment mattered, write a beautiful 100-150 word first-person memory description. Be warm, specific, and evocative. Start directly — no preamble.`;
      const msg = `People: ${aiPeople || 'family and loved ones'}. Why important: ${aiWhy}`;
      const resp = await fetch(EDGE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ message: msg, history: [], systemInstruction: systemPrompt }),
      });
      const { text } = await resp.json();
      await saveMemory(text);
    } catch {
      await saveMemory(aiWhy);
    }
    setAiGenerating(false);
  };

  const toggleRecipient = (id: string) =>
    setSelectedRecipients((prev) => prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]);

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]);

  const formatDate = (d: string) =>
    d ? new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '';

  // ══ AI BUILDER MODE ══
  if (mode === 'ai-builder') {
    return (
      <div className="min-h-full bg-canvas flex flex-col pb-8">
        <div className="flex items-center px-6 pt-14 pb-4">
          <button onClick={() => setMode('create')} className="w-8 h-8 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="px-6">
          <p className="font-scholar italic text-[26px] text-night leading-tight">Help us understand this moment.</p>
          <p className="text-mid-grey text-[13px] mt-1 leading-[1.4]">Answer a few questions to bring this memory to life.</p>

          {photoUrls.length > 0 && (
            <div className="mt-5 h-[200px] rounded-[16px] overflow-hidden">
              <img src={photoUrls[0]} alt="Memory" className="w-full h-full object-cover" />
            </div>
          )}

          <div className="bg-pear rounded-[16px] p-4 mt-5">
            <div className="flex items-center gap-2 mb-3">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1L8.4 5.1L12.5 5.1L9.3 7.6L10.5 11.8L7 9.3L3.5 11.8L4.7 7.6L1.5 5.1L5.6 5.1L7 1Z" fill="#111111" />
              </svg>
              <p className="font-scholar italic text-[14px] text-night">Who is in this photo?</p>
            </div>
            <textarea
              value={aiPeople}
              onChange={(e) => setAiPeople(e.target.value)}
              placeholder="Emma, my daughter. Thomas, my brother…"
              className="w-full bg-white rounded-[10px] p-3 text-night text-[13px] leading-[1.65] placeholder:text-mid-grey outline-none resize-none h-[64px]"
            />
          </div>

          <div className="bg-mist rounded-[16px] p-4 mt-3">
            <p className="font-scholar italic text-[14px] text-night mb-3">Why was this moment important?</p>
            <textarea
              value={aiWhy}
              onChange={(e) => setAiWhy(e.target.value)}
              placeholder="It was Emma's first Christmas…"
              className="w-full bg-white rounded-[10px] p-3 text-night text-[13px] leading-[1.65] placeholder:text-mid-grey outline-none resize-none h-[80px]"
            />
          </div>

          <button onClick={() => saveMemory(bodyText)} className="w-full text-center text-mid-grey text-[13px] mt-4">
            Skip this step
          </button>

          <button
            onClick={handleAiSave}
            disabled={aiGenerating || saving}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium flex items-center justify-center mt-3 disabled:opacity-60"
          >
            {aiGenerating || saving
              ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
              : 'Save memory'}
          </button>
        </div>
      </div>
    );
  }

  // ══ CREATE MODE ══
  return (
    <div className="min-h-full bg-canvas flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 pt-14 pb-3 flex-shrink-0">
        <button onClick={() => navigate('/legacy/memories')}><X size={22} className="text-night" /></button>
        <p className="font-scholar italic text-[17px] text-night">New memory</p>
        <button
          onClick={() => saveMemory(bodyText)}
          disabled={(!bodyText.trim() && photoUrls.length === 0) || saving}
          className="text-deep-blue text-[15px] font-medium disabled:opacity-30"
        >
          {saving ? '…' : 'Save'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-10">
        {/* Photo upload */}
        <div className="px-6 mt-2">
          {photoUrls.length === 0 ? (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-[160px] rounded-[16px] border-2 border-dashed border-mist bg-white flex flex-col items-center justify-center gap-2"
            >
              {uploading ? (
                <span className="w-6 h-6 border-2 border-mist border-t-deep-blue rounded-full animate-spin" />
              ) : (
                <>
                  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                    <rect x="3" y="7" width="30" height="22" rx="3" stroke="#B0A99A" strokeWidth="1.8" />
                    <circle cx="18" cy="18" r="6" stroke="#B0A99A" strokeWidth="1.8" />
                    <path d="M13 7V5C13 3.9 13.9 3 15 3H21C22.1 3 23 3.9 23 5V7" stroke="#B0A99A" strokeWidth="1.8" />
                  </svg>
                  <p className="text-mid-grey text-[13px]">Add photos or video</p>
                  <p className="text-deep-blue text-[11px]">Choose from library</p>
                </>
              )}
            </button>
          ) : (
            <div className="relative">
              <div className={`rounded-[16px] overflow-hidden ${photoUrls.length === 1 ? 'h-[200px]' : 'grid grid-cols-3 gap-1 h-[160px]'}`}>
                {photoUrls.map((url, i) => (
                  <img key={i} src={url} alt="" className={`w-full h-full object-cover ${photoUrls.length === 1 ? '' : ''}`} />
                ))}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="h-full bg-mist flex items-center justify-center text-mid-grey text-2xl"
                >+</button>
              </div>
              {/* AI builder prompt overlay */}
              <button
                onClick={() => setMode('ai-builder')}
                className="absolute bottom-2 right-2 bg-night/80 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5"
              >
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1L8.4 5.1L12.5 5.1L9.3 7.6L10.5 11.8L7 9.3L3.5 11.8L4.7 7.6L1.5 5.1L5.6 5.1L7 1Z" fill="#FBFBF8" />
                </svg>
                <span className="text-canvas text-[11px] font-medium">Let AI help →</span>
              </button>
            </div>
          )}
          <input ref={fileInputRef} type="file" multiple accept="image/*,video/*" className="hidden" onChange={handleFileChange} />
        </div>

        {/* Body */}
        <div className="px-6 mt-5">
          <p className="font-scholar italic text-[15px] text-night mb-2">What made this moment memorable?</p>
          <textarea
            value={bodyText}
            onChange={(e) => setBodyText(e.target.value)}
            placeholder="Tell the story behind this moment…"
            className="bg-white border border-mist rounded-[14px] p-4 w-full h-[120px] resize-none font-scholar italic text-[14px] text-night leading-[1.75] placeholder:text-mid-grey outline-none"
          />
        </div>

        {/* ── Who was there? ── */}
        {recipients.length > 0 && (
          <div className="px-6 mt-5">
            <p className="text-mid-grey text-[11px] uppercase tracking-widest mb-3">Who was there?</p>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {recipients.map((r, i) => {
                const isSelected = selectedRecipients.includes(r.id);
                const colorKey = (r.color ?? AVATAR_COLORS[i % 4]) as string;
                const { bg, text } = COLOR_MAP[colorKey] ?? COLOR_MAP['deep-blue'];
                const firstName = r.name.split(' ')[0];

                return (
                  <button
                    key={r.id}
                    onClick={() => toggleRecipient(r.id)}
                    className={`shrink-0 flex flex-col items-center gap-[5px] transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-45'
                    }`}
                  >
                    {/* Avatar circle — outline goes HERE only, not on the wrapper */}
                    <div
                      className={`w-11 h-11 rounded-full ${bg} flex items-center justify-center overflow-hidden`}
                      style={
                        isSelected
                          ? { outlineOffset: '2px' }
                          : undefined
                      }
                    >
                      <span className={`font-scholar italic text-[18px] ${text}`}>
                        {r.name.trim().charAt(0).toUpperCase()}
                      </span>
                    </div>
                    {/* Name below */}
                    <span
                      className={`text-[10px] font-medium max-w-[52px] truncate text-center leading-tight ${
                        isSelected ? 'text-night' : 'text-mid-grey'
                      }`}
                    >
                      {firstName}
                    </span>
                  </button>
                );
              })}

              {/* Add more */}
              <button onClick={() => navigate('/people/new')} className="shrink-0 flex flex-col items-center gap-[5px] opacity-45">
                <div className="w-11 h-11 rounded-full border-2 border-dashed border-mist flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 2V14M2 8H14" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-[10px] text-mid-grey">Add</span>
              </button>
            </div>
          </div>
        )}

        {/* Attachment rows */}
        <div className="px-6 mt-5">
          {/* Voice note */}
          <button onClick={() => setShowVoiceSheet(true)} className="h-[52px] flex items-center gap-3 border-b border-mist w-full">
            <div className="w-9 h-9 rounded-full bg-mist flex items-center justify-center shrink-0">
              <Mic size={15} className="text-mid-grey" />
            </div>
            <span className="flex-1 text-left text-night text-[13px]">
              {voiceNoteUrl ? '✓ Voice note recorded' : 'Voice note'}
            </span>
            {voiceNoteUrl && <span className="text-pear text-[11px] font-medium mr-1">Saved</span>}
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path d="M1 1L6 6L1 11" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {/* Date */}
          <button onClick={() => { setTempDate(memoryDate); setShowDateSheet(true); }} className="h-[52px] flex items-center gap-3 border-b border-mist w-full">
            <div className="w-9 h-9 rounded-full bg-mist flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="3" width="14" height="12" rx="2" stroke="#6B7280" strokeWidth="1.3" />
                <path d="M1 7H15" stroke="#6B7280" strokeWidth="1.3" />
                <path d="M5 1V4M11 1V4" stroke="#6B7280" strokeLinecap="round" strokeWidth="1.3" />
              </svg>
            </div>
            <span className="flex-1 text-left text-night text-[13px]">
              {memoryDate ? formatDate(memoryDate) : 'Date'}
            </span>
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path d="M1 1L6 6L1 11" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {/* Tag */}
          <button onClick={() => setShowTagSheet(true)} className="h-[52px] flex items-center gap-3 w-full">
            <div className="w-9 h-9 rounded-full bg-mist flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8.5 1.5H13.5V6.5L8.5 11.5L4 7L8.5 1.5Z" stroke="#6B7280" strokeWidth="1.3" strokeLinejoin="round" />
                <circle cx="11.5" cy="4.5" r="0.8" fill="#6B7280" />
              </svg>
            </div>
            <span className="flex-1 text-left text-night text-[13px]">
              {selectedTags.length > 0 ? selectedTags.join(', ') : 'Add tag'}
            </span>
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path d="M1 1L6 6L1 11" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Save button */}
        <div className="px-6 mt-6">
          <button
            onClick={() => saveMemory(bodyText)}
            disabled={(!bodyText.trim() && photoUrls.length === 0) || saving}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-40"
          >
            {saving
              ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
              : 'Save memory'}
          </button>
        </div>
      </div>

      {/* ── Voice note sheet ── */}
      <BottomSheet open={showVoiceSheet} onClose={() => { if (!isRecording) setShowVoiceSheet(false); }}>
        <div className="px-6 pt-4 pb-10 flex flex-col items-center gap-4">
          <p className="font-scholar italic text-[20px] text-night self-start">Voice note</p>

          <div className="w-full h-[60px] bg-mist rounded-[14px] flex items-center justify-center gap-[3px] px-4 overflow-hidden">
            {isRecording ? (
              Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="bg-coral rounded-full w-[3px] animate-bounce"
                  style={{ height: `${8 + (i % 5) * 5}px`, animationDelay: `${i * 50}ms` }} />
              ))
            ) : recordedBlobUrl ? (
              <audio src={recordedBlobUrl} controls className="w-full h-10" />
            ) : (
              <p className="text-mid-grey text-[13px]">Tap mic to start recording</p>
            )}
          </div>

          {uploadingVoice && <p className="text-mid-grey text-[12px]">Uploading…</p>}

          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${isRecording ? 'bg-coral' : 'bg-night'}`}
          >
            {isRecording
              ? <div className="w-5 h-5 bg-canvas rounded-sm" />
              : <Mic size={24} className="text-canvas" />}
          </button>

          {voiceNoteUrl && !isRecording && (
            <button onClick={() => setShowVoiceSheet(false)} className="w-full h-12 bg-pear rounded-full text-night font-medium text-[14px]">
              ✓ Voice note saved
            </button>
          )}
          {!voiceNoteUrl && !isRecording && (
            <button onClick={() => setShowVoiceSheet(false)} className="text-mid-grey text-[13px]">Cancel</button>
          )}
        </div>
      </BottomSheet>

      {/* ── Date sheet ── */}
      <BottomSheet open={showDateSheet} onClose={() => setShowDateSheet(false)}>
        <div className="px-6 pt-4 pb-10 flex flex-col gap-4">
          <p className="font-scholar italic text-[20px] text-night">When did this happen?</p>
          <input
            type="date"
            value={tempDate}
            onChange={(e) => setTempDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] outline-none w-full"
          />
          <button
            onClick={() => { setMemoryDate(tempDate); setShowDateSheet(false); }}
            disabled={!tempDate}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium disabled:opacity-40"
          >
            Set date
          </button>
          {memoryDate && (
            <button onClick={() => { setMemoryDate(''); setShowDateSheet(false); }} className="text-mid-grey text-[13px] text-center">
              Remove date
            </button>
          )}
        </div>
      </BottomSheet>

      {/* ── Tag sheet ── */}
      <BottomSheet open={showTagSheet} onClose={() => setShowTagSheet(false)}>
        <div className="px-6 pt-4 pb-10 flex flex-col gap-4">
          <p className="font-scholar italic text-[20px] text-night">Add tags</p>
          <div className="flex flex-wrap gap-2">
            {PRESET_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors ${
                  selectedTags.includes(tag) ? 'bg-night text-canvas' : 'bg-white border border-mist text-night'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <button onClick={() => setShowTagSheet(false)} className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium">
            Done
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
