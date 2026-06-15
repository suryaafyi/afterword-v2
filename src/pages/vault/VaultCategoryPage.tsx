import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Landmark, Scale, Heart, Monitor, Home, BookUser, Star, FileText, X, Mic, MicOff, ChevronRight, ChevronDown } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface VaultItem {
  id: string;
  title: string;
  subtitle: string | null;
  masked_number: string | null;
  notes: string | null;
  story_behind: string | null;
  voice_note_url: string | null;
  category: string;
}

type CategoryKey = 'financial' | 'legal' | 'medical' | 'digital' | 'property' | 'contacts' | 'wishes' | 'documents';

const CATEGORY_META: Record<CategoryKey, {
  label: string;
  singularLabel: string;
  description: string;
  Icon: React.ElementType;
}> = {
  financial:  { label: 'Financial',  singularLabel: 'account',   description: 'Accounts, investments, insurance',   Icon: Landmark  },
  legal:      { label: 'Legal',      singularLabel: 'document',  description: 'Wills, trusts, power of attorney',   Icon: Scale     },
  medical:    { label: 'Medical',    singularLabel: 'record',    description: 'Doctors, insurance, prescriptions',  Icon: Heart     },
  digital:    { label: 'Digital',    singularLabel: 'account',   description: 'Accounts, passwords, subscriptions', Icon: Monitor   },
  property:   { label: 'Property',   singularLabel: 'item',      description: 'Home, car, land, other assets',      Icon: Home      },
  contacts:   { label: 'Contacts',   singularLabel: 'contact',   description: 'Lawyers, doctors, key people',       Icon: BookUser  },
  wishes:     { label: 'Wishes',     singularLabel: 'wish',      description: 'Funeral, memorial, personal wishes', Icon: Star      },
  documents:  { label: 'Documents',  singularLabel: 'document',  description: 'IDs, certificates, important papers',Icon: FileText  },
};

type FieldConfig = { label: string; placeholder: string };

const CATEGORY_FIELDS: Record<CategoryKey, { field1: FieldConfig; field2: FieldConfig | null; field3: FieldConfig | null; notes: string }> = {
  financial:  { field1: { label: 'Institution name',       placeholder: 'e.g. Chase Bank'                }, field2: { label: 'Account type',       placeholder: 'Checking, Savings, Investment…' }, field3: { label: 'Last 4 digits',     placeholder: '•••• 4231'           }, notes: 'Any access instructions or important context…' },
  legal:      { field1: { label: 'Document name',          placeholder: 'e.g. Last Will and Testament'   }, field2: { label: 'Document type',       placeholder: 'Will, Trust, Power of Attorney…'}, field3: { label: 'Where to find it',  placeholder: 'Safe at home, solicitor…' }, notes: 'Attorney name, contact, any instructions…' },
  medical:    { field1: { label: 'Provider name',          placeholder: 'e.g. Dr. Ramesh or Apollo'     }, field2: { label: 'Type',               placeholder: 'Doctor, Insurance, Prescription…'}, field3: { label: 'Policy or account', placeholder: 'Optional'            }, notes: 'Blood type, allergies, important conditions…' },
  digital:    { field1: { label: 'Service name',           placeholder: 'e.g. Gmail, Instagram, Netflix'}, field2: { label: 'Type',               placeholder: 'Email, Social, Banking…'        }, field3: { label: 'Username or email', placeholder: 'username@email.com'  }, notes: 'Access instructions, what to do with this account…' },
  property:   { field1: { label: 'Property name/address',  placeholder: 'e.g. 12 MG Road, Chennai'      }, field2: { label: 'Type',               placeholder: 'Home, Car, Land, Other…'        }, field3: { label: 'Registration no.',  placeholder: 'Optional'            }, notes: 'Where documents are stored, agent contact…' },
  contacts:   { field1: { label: 'Full name',              placeholder: 'e.g. Priya Sharma'              }, field2: { label: 'Role',               placeholder: 'Lawyer, doctor, accountant…'    }, field3: { label: 'Phone or email',    placeholder: '+91 98765 43210'     }, notes: 'Why this person matters, what they handle…' },
  wishes:     { field1: { label: 'Title',                  placeholder: 'e.g. Gift this to'    }, field2: { label: 'Category',           placeholder: 'Funeral, Memorial, Assets…'     }, field3: null,                                                                notes: 'Describe your wishes in as much detail as you like…' },
  documents:  { field1: { label: 'Document name',          placeholder: 'e.g. Passport, Aadhaar, PAN'   }, field2: { label: 'Document type',       placeholder: 'ID, Certificate, Insurance…'    }, field3: { label: 'Where to find it',  placeholder: 'Folder in almirah, Drive…' }, notes: 'Expiry date, renewal instructions, important notes…' },
};

// Quick type options per category for field2
const TYPE_OPTIONS: Partial<Record<CategoryKey, string[]>> = {
  financial:  ['Checking', 'Savings', 'Investment', 'Credit Card', 'Loan', 'Insurance', 'Retirement', 'Pension'],
  legal:      ['Will', 'Trust', 'Power of Attorney', 'Property Deed', 'Healthcare Directive', 'Partnership Deed'],
  medical:    ['Doctor', 'Hospital', 'Insurance', 'Pharmacy', 'Specialist', 'Prescription'],
  digital:    ['Email', 'Social Media', 'Banking', 'Subscription', 'Cloud Storage', 'Streaming', 'Work Account'],
  property:   ['Home', 'Car', 'Land', 'Commercial', 'Vehicle', 'Jewelry', 'Art', 'Other'],
  contacts:   ['Lawyer', 'Doctor', 'Accountant', 'Financial Advisor', 'Insurance Agent', 'Executor', 'Therapist'],
  wishes:     ['Funeral', 'Memorial', 'Asset Distribution', 'Medical', 'Digital Legacy', 'Other'],
  documents:  ['Passport', 'License / National ID', 'Birth Certificate', 'Insurance', 'Tax Records', 'Property', 'Medical'],
};

function subtitleFor(item: VaultItem): string {
  const parts: string[] = [];
  if (item.subtitle) parts.push(item.subtitle);
  if (item.masked_number) parts.push(item.masked_number);
  return parts.join(' • ');
}

export default function VaultCategoryPage() {
  const navigate = useNavigate();
  const { category } = useParams<{ category: string }>();
  const cat = (category ?? 'financial') as CategoryKey;
  const meta = CATEGORY_META[cat] ?? CATEGORY_META.financial;
  const fields = CATEGORY_FIELDS[cat] ?? CATEGORY_FIELDS.financial;
  const { Icon } = meta;
  const typeOptions = TYPE_OPTIONS[cat] ?? [];

  // List state
  const [items, setItems] = useState<VaultItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Form mode
  const [showForm, setShowForm] = useState(false);

  // Form fields
  const [f1, setF1] = useState('');
  const [f2, setF2] = useState('');
  const [f3, setF3] = useState('');
  const [notes, setNotes] = useState('');
  const [storyBehind, setStoryBehind] = useState('');
  const [storyExpanded, setStoryExpanded] = useState(false);
  const [saving, setSaving] = useState(false);

  // Voice note
  const [isRecording, setIsRecording] = useState(false);
  const [voiceNoteUrl, setVoiceNoteUrl] = useState('');
  const [recordedBlobUrl, setRecordedBlobUrl] = useState('');
  const [uploadingVoice, setUploadingVoice] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  const refetch = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from('vault_items')
      .select('*')
      .eq('user_id', user.id)
      .eq('category', cat)
      .order('created_at', { ascending: false });
    setItems(data ?? []);
    setLoading(false);
  };

  useEffect(() => { refetch(); }, [cat]);

  const resetForm = () => {
    setF1(''); setF2(''); setF3(''); setNotes(''); setStoryBehind('');
    setStoryExpanded(false); setVoiceNoteUrl(''); setRecordedBlobUrl('');
  };

  const openForm = () => { resetForm(); setShowForm(true); };
  const closeForm = () => { setShowForm(false); resetForm(); };

  // Voice recording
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
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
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
    } catch { alert('Microphone access denied.'); }
  };

  const handleSave = async () => {
    if (!f1.trim()) return;
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from('vault_items').insert({
      user_id: user!.id,
      category: cat,
      title: f1.trim(),
      subtitle: f2.trim() || null,
      masked_number: f3.trim() || null,
      notes: notes.trim() || null,
      story_behind: storyBehind.trim() || null,
      voice_note_url: voiceNoteUrl || null,
    });
    setSaving(false);
    closeForm();
    refetch();
  };

  // ══════════════════════════════════════════
  // FULL-SCREEN ADD FORM
  // ══════════════════════════════════════════
  if (showForm) {
    return (
      <div className="min-h-full bg-canvas flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 pt-14 pb-4 flex-shrink-0">
          <button onClick={closeForm} className="w-8 h-8 flex items-center justify-center">
            <X size={22} className="text-night" />
          </button>
          <p className="font-scholar italic text-[17px] text-night">
            Add {meta.singularLabel}
          </p>
          <button
            onClick={handleSave}
            disabled={!f1.trim() || saving}
            className="text-deep-blue text-[15px] font-medium disabled:opacity-30"
          >
            {saving ? '…' : 'Save'}
          </button>
        </div>

        {/* Scrollable form */}
        <div className="flex-1 overflow-y-auto px-6 pb-10">

          {/* Field 1 */}
          <div className="mb-3">
            <p className="text-mid-grey text-[11px] font-medium mb-1.5">{fields.field1.label.toUpperCase()}</p>
            <input
              type="text"
              value={f1}
              onChange={(e) => setF1(e.target.value)}
              placeholder={fields.field1.placeholder}
              className="w-full bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] placeholder:text-mid-grey outline-none"
            />
          </div>

          {/* Field 2 — with type chips */}
          {fields.field2 && (
            <div className="mb-3">
              <p className="text-mid-grey text-[11px] font-medium mb-1.5">{fields.field2.label.toUpperCase()}</p>
              {/* Quick-pick chips */}
              {typeOptions.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {typeOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setF2(opt)}
                      className={`px-3 py-1.5 rounded-full text-[12px] transition-colors ${
                        f2 === opt ? 'bg-night text-canvas' : 'bg-white border border-mist text-night'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
              <input
                type="text"
                value={f2}
                onChange={(e) => setF2(e.target.value)}
                placeholder={fields.field2.placeholder}
                className="w-full bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] placeholder:text-mid-grey outline-none"
              />
            </div>
          )}

          {/* Field 3 */}
          {fields.field3 && (
            <div className="mb-3">
              <p className="text-mid-grey text-[11px] font-medium mb-1.5">{fields.field3.label.toUpperCase()}</p>
              <input
                type="text"
                value={f3}
                onChange={(e) => setF3(e.target.value)}
                placeholder={fields.field3.placeholder}
                className={`bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night text-[14px] placeholder:text-mid-grey outline-none ${
                  cat === 'financial' ? 'w-1/2' : 'w-full'
                }`}
              />
            </div>
          )}

          {/* Access notes */}
          <div className="mb-4">
            <p className="text-mid-grey text-[11px] font-medium mb-1.5">NOTES</p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={fields.notes}
              className="w-full bg-white border border-mist rounded-[14px] p-4 text-night text-[13px] placeholder:text-mid-grey outline-none resize-none h-[96px]"
            />
          </div>

          {/* Story behind this */}
          <button
            onClick={() => setStoryExpanded(!storyExpanded)}
            className="flex items-center gap-1 text-deep-blue mb-2"
          >
            <span className="font-scholar italic text-[15px] leading-[1.65]">The story behind this</span>
            {storyExpanded
              ? <ChevronDown size={16} className="text-deep-blue" />
              : <ChevronRight size={16} className="text-deep-blue" />}
          </button>
          {storyExpanded && (
            <textarea
              value={storyBehind}
              onChange={(e) => setStoryBehind(e.target.value)}
              placeholder="Why this matters or what to do with it…"
              className="w-full bg-white border border-mist rounded-[14px] p-4 text-night font-scholar italic text-[13px] placeholder:text-mid-grey outline-none resize-none h-[80px] mb-4"
            />
          )}

          {/* Voice note */}
          <div className="mt-2">
            <div className="flex items-center gap-3 py-2">
              <button
                onClick={toggleMic}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                  isRecording ? 'bg-coral' : 'bg-coral/80'
                }`}
              >
                {isRecording ? <MicOff size={18} color="white" /> : <Mic size={18} color="white" />}
              </button>
              <div>
                <p className="text-night text-[14px] font-medium">
                  {isRecording ? 'Recording…' : voiceNoteUrl ? 'Voice note attached' : 'Attach voice note'}
                </p>
                <p className="text-mid-grey text-[11px]">
                  {uploadingVoice ? 'Uploading…' : isRecording ? 'Tap to stop' : voiceNoteUrl ? '✓ Saved' : 'No recording yet'}
                </p>
              </div>
              {isRecording && (
                <div className="flex gap-[2px] items-center ml-auto">
                  {[4, 6, 8, 5, 7].map((h, i) => (
                    <div key={i} className="rounded-full w-[2px] bg-coral animate-bounce" style={{ height: h, animationDelay: `${i * 80}ms` }} />
                  ))}
                </div>
              )}
            </div>
            {recordedBlobUrl && (
              <audio src={recordedBlobUrl} controls className="w-full h-9 mt-1" />
            )}
          </div>
        </div>

        {/* Bottom Save button */}
        <div className="px-6 pb-10 flex-shrink-0">
          <button
            onClick={handleSave}
            disabled={!f1.trim() || saving}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-40"
          >
            {saving
              ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
              : `Save ${meta.singularLabel}`}
          </button>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════
  // CATEGORY LIST VIEW
  // ══════════════════════════════════════════
  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-14 pb-4">
        <button onClick={() => navigate('/vault')} className="w-8 h-8 flex items-center justify-center shrink-0">
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M8.5 1.5L1.5 8.5L8.5 15.5" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="font-scholar italic text-[28px] text-night flex-1 text-center">{meta.label}</p>
        <span className="bg-deep-blue text-canvas text-[11px] px-3 py-1 rounded-full font-medium shrink-0">
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <div className="px-6">
        {loading ? (
          <div className="flex flex-col gap-2">
            {[0, 1].map((i) => <div key={i} className="h-[68px] bg-mist rounded-2xl animate-pulse" />)}
          </div>
        ) : items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center pt-16 pb-8 gap-3">
            <div className="w-14 h-14 rounded-full bg-mist flex items-center justify-center">
              <Icon size={26} className="text-mid-grey" />
            </div>
            <p className="font-scholar italic text-[20px] text-night">Nothing here yet</p>
            <p className="text-mid-grey text-[13px] text-center max-w-[240px] leading-[1.4]">
              Add your first {meta.singularLabel} to keep everything in one place.
            </p>
            <button
              onClick={openForm}
              className="mt-2 h-12 px-8 bg-night text-canvas rounded-full text-[14px] font-medium"
            >
              Add {meta.label}
            </button>
          </div>
        ) : (
          /* Items list */
          <div className="flex flex-col gap-2">
            {items.map((item) => (
              <div key={item.id} className="bg-white border border-mist rounded-2xl px-4 h-[68px] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-mist flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-mid-grey" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-scholar italic text-[15px] text-night truncate">{item.title}</p>
                  {subtitleFor(item) && (
                    <p className="text-mid-grey text-[11px] mt-0.5 truncate">{subtitleFor(item)}</p>
                  )}
                </div>
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" className="shrink-0">
                  <path d="M1 1L6 6L1 11" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ))}

            {/* Dashed add button */}
            <button
              onClick={openForm}
              className="border-2 border-dashed border-mist rounded-2xl h-[52px] flex items-center justify-center mt-1"
            >
              <span className="font-scholar italic text-[14px] text-deep-blue">+ Add {meta.singularLabel}</span>
            </button>
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={openForm}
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
