import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Eye, Pencil, Copy, Link } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { InputField } from '../../components/ui/InputField';
import { projectId } from '../../../utils/supabase/info';

interface Recipient {
  id: string;
  name: string;
  relationship: string | null;
  color: string | null;
  personal_message: string | null;
}

export default function PersonDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [recipient, setRecipient] = useState<Recipient | null>(null);
  const [storiesCount, setStoriesCount] = useState(0);
  const [capsulesCount, setCapsulesCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Edit sheet
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editRelationship, setEditRelationship] = useState('');
  const [editSaving, setEditSaving] = useState(false);

  // Share link
  const [generating, setGenerating] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const [rRes, sRes, cRes] = await Promise.all([
        supabase.from('recipients').select('*').eq('id', id).eq('user_id', user.id).single(),
        supabase.from('stories').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
        supabase.from('capsules').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('recipient_id', id),
      ]);
      setRecipient(rRes.data);
      setStoriesCount(sRes.count ?? 0);
      setCapsulesCount(cRes.count ?? 0);
      setLoading(false);
    };
    load();
  }, [id]);

  const handleEditSave = async () => {
    if (!editName.trim() || !id) return;
    setEditSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('recipients')
        .update({ name: editName.trim(), relationship: editRelationship.trim() || null })
        .eq('id', id).eq('user_id', user.id);
      setRecipient((r) => r ? { ...r, name: editName.trim(), relationship: editRelationship.trim() || null } : r);
    }
    setEditSaving(false);
    setEditOpen(false);
  };

  const generateLink = async () => {
    setGenerating(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ac7d5157/generate-token`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token}` },
          body: JSON.stringify({ user_id: user?.id, recipient_id: id }),
        }
      );
      const { url } = await res.json();
      setGeneratedUrl(url);
    } catch (e) { console.error(e); }
    setGenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading || !recipient) {
    return (
      <div className="size-full bg-canvas flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-mist border-t-deep-blue rounded-full animate-spin" />
      </div>
    );
  }

  const name = recipient.name;
  const hasMessage = !!recipient.personal_message;
  const hasStories = storiesCount > 0;
  const hasCapsules = capsulesCount > 0;

  // What they have
  const hasItems: { label: string }[] = [
    ...(hasMessage ? [{ label: 'Personal message' }] : []),
    ...(hasStories ? [{ label: `${storiesCount} ${storiesCount === 1 ? 'story' : 'stories'} shared` }] : []),
    ...(hasCapsules ? [{ label: `${capsulesCount} ${capsulesCount === 1 ? 'capsule' : 'capsules'} sealed` }] : []),
  ];

  // What's missing
  const missingItems: { label: string; path: string }[] = [
    ...(!hasMessage ? [{ label: 'Personal message', path: `/legacy/letters/${id}` }] : []),
    ...(!hasStories ? [{ label: 'Life story', path: '/legacy/interview' }] : []),
    ...(!hasCapsules ? [{ label: 'Capsules', path: '/legacy/capsule/new' }] : []),
  ];

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      <div className="px-6 pt-14">
        {/* Back */}
        <button onClick={() => navigate('/people')} className="w-6 h-6 flex items-center justify-center mb-4">
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M8.5 1.5L1.5 8.5L8.5 15.5" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Name + relationship */}
        <p className="font-scholar italic text-[34px] text-night leading-[1.15]">{name}</p>
        {recipient.relationship && (
          <p className="text-mid-grey text-[14px] mt-1 capitalize">{recipient.relationship}</p>
        )}

        {/* Action buttons — equal width side by side */}
        <div className="flex gap-2 mt-5">
          <button
            onClick={() => navigate(`/people/${id}/preview`)}
            className="flex-1 h-12 bg-night rounded-full flex items-center justify-center gap-2 text-canvas text-[14px] font-medium"
          >
            <Eye size={15} />
            Preview as {name}
          </button>
          <button
            onClick={() => navigate(`/people/${id}/package`)}
            className="flex-1 h-12 bg-white border border-mist rounded-full flex items-center justify-center gap-2 text-night text-[14px]"
          >
            <Pencil size={13} />
            Edit package
          </button>
        </div>

        {/* What [name] has */}
        {hasItems.length > 0 && (
          <>
            <p className="font-scholar italic text-[22px] text-night mt-7 mb-3">What {name} has</p>
            <div className="flex flex-col">
              {hasItems.map(({ label }, i) => (
                <div key={label} className={`flex items-center gap-3 h-[44px] ${i < hasItems.length - 1 ? 'border-b border-mist' : ''}`}>
                  <div className="w-5 h-5 rounded-full bg-deep-blue flex items-center justify-center shrink-0">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="font-scholar italic text-[14px] text-night">{label}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* What [name] is missing */}
        {missingItems.length > 0 && (
          <>
            <p className="font-scholar italic text-[22px] text-night mt-7 mb-3">What {name} is missing</p>
            <div className="flex flex-col">
              {missingItems.map(({ label, path }, i) => (
                <div key={label} className={`flex items-center justify-between h-[44px] ${i < missingItems.length - 1 ? 'border-b border-mist' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-mist flex items-center justify-center shrink-0">
                      <div className="w-2.5 h-px bg-mist" />
                    </div>
                    <span className="font-scholar italic text-[14px] text-mid-grey">{label}</span>
                  </div>
                  <button
                    onClick={() => navigate(path)}
                    className="text-deep-blue text-[12px] font-medium"
                  >
                    Add →
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Divider */}
        <div className="border-t border-mist mt-8 mb-6" />

        {/* Share with */}
        <p className="font-scholar italic text-[22px] text-night">Share with {name}</p>
        <p className="text-mid-grey text-[12px] mt-1 leading-[1.4]">
          Generate a private link {name} can use to access your vault.
        </p>

        {/* Edit name/relationship - subtle link */}
        <button
          onClick={() => { setEditName(name); setEditRelationship(recipient.relationship ?? ''); setEditOpen(true); }}
          className="text-cornflower text-[12px] mt-3 block"
        >
          Edit name or relationship
        </button>

        {!generatedUrl ? (
          <button
            onClick={generateLink}
            disabled={generating}
            className="w-full h-12 rounded-full border border-deep-blue flex items-center justify-center gap-2 text-deep-blue text-[14px] mt-4 disabled:opacity-60"
          >
            {generating
              ? <span className="w-4 h-4 border-2 border-deep-blue/30 border-t-deep-blue rounded-full animate-spin" />
              : <><Link size={15} /> Generate link for {name}</>}
          </button>
        ) : (
          <div className="bg-pear rounded-2xl p-4 mt-4">
            <p className="font-scholar italic text-[14px] text-night">Link ready</p>
            <p className="text-night/70 text-[11px] break-all mt-1 leading-[1.4]">{generatedUrl}</p>
            <button
              onClick={handleCopy}
              className="w-full h-10 bg-night text-canvas rounded-full flex items-center justify-center gap-2 text-[13px] mt-3"
            >
              <Copy size={13} />
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>
        )}
      </div>

      {/* Edit bottom sheet */}
      <BottomSheet open={editOpen} onClose={() => setEditOpen(false)}>
        <div className="px-5 pt-4 pb-8 flex flex-col gap-4">
          <p className="font-scholar italic text-xl text-night">Edit {name}</p>
          <InputField variant="light" placeholder="Name" value={editName} onChange={(e) => setEditName(e.target.value)} />
          <InputField variant="light" placeholder="Relationship" value={editRelationship} onChange={(e) => setEditRelationship(e.target.value)} />
          <button
            onClick={handleEditSave}
            disabled={!editName.trim() || editSaving}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-40"
          >
            {editSaving ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" /> : 'Save changes'}
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
