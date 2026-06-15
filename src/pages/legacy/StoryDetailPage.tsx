import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface Story {
  id: string;
  title: string;
  body: string;
  mood: string | null;
  ai_generated: boolean;
  voice_note_url: string | null;
  created_at: string;
  word_count?: number;
}

const MOOD_COLORS: Record<string, string> = {
  Nostalgic:   'bg-cornflower text-canvas',
  Joyful:      'bg-pear text-night',
  Tender:      'bg-coral text-canvas',
  Hopeful:     'bg-deep-blue text-canvas',
  Bittersweet: 'bg-coral text-canvas',
  Proud:       'bg-deep-blue text-canvas',
  Peaceful:    'bg-pear text-night',
};

export default function StoryDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user?.id || !id) return;
    supabase.from('stories').select('*').eq('id', id).eq('user_id', user.id).single()
      .then(({ data }) => {
        setStory(data);
        setEditTitle(data?.title ?? '');
        setEditBody(data?.body ?? '');
        setLoading(false);
      });
  }, [user?.id, id]);

  const handleSaveEdit = async () => {
    if (!user?.id || !id) return;
    setSaving(true);
    const wc = editBody.trim().split(/\s+/).filter(Boolean).length;
    await supabase.from('stories')
      .update({ title: editTitle.trim(), body: editBody.trim(), word_count: wc })
      .eq('id', id).eq('user_id', user.id);
    setStory(s => s ? { ...s, title: editTitle.trim(), body: editBody.trim(), word_count: wc } : s);
    setSaving(false);
    setEditing(false);
  };

  if (loading) {
    return (
      <div className="size-full bg-canvas flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-mist border-t-deep-blue rounded-full animate-spin" />
      </div>
    );
  }

  if (!story) {
    return (
      <div className="size-full bg-canvas flex flex-col items-center justify-center">
        <p className="font-scholar italic text-xl text-mid-grey">Story not found</p>
        <button onClick={() => navigate('/legacy/stories')} className="text-deep-blue text-sm mt-3">← Back</button>
      </div>
    );
  }

  const wordCount = story.word_count ?? story.body?.split(/\s+/).filter(Boolean).length ?? 0;
  const dateStr = new Date(story.created_at).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });
  const moodClass = story.mood ? (MOOD_COLORS[story.mood] ?? 'bg-deep-blue text-canvas') : '';

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 pt-14 pb-4">
        {/* Back → always to stories list, not history */}
        <button
          onClick={() => editing ? setEditing(false) : navigate('/legacy/stories')}
          className="w-8 h-8 flex items-center justify-center"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <p className="text-mid-grey text-[13px]">My Story</p>

        {/* Edit / Done button */}
        {editing ? (
          <button
            onClick={handleSaveEdit}
            disabled={saving}
            className="text-deep-blue text-[14px] font-medium disabled:opacity-40"
          >
            {saving ? 'Saving…' : 'Done'}
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M14.5 2.5L17.5 5.5L7 16H4V13L14.5 2.5Z" stroke="#111111" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M12 5L15 8" stroke="#111111" strokeWidth="1.5" />
            </svg>
          </button>
        )}
      </div>

      <div className="px-6">
        {editing ? (
          /* Edit mode */
          <>
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full bg-white border border-mist rounded-2xl px-4 h-12 text-night font-scholar italic text-[22px] outline-none mb-3"
            />
            <textarea
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
              className="w-full bg-white border border-mist rounded-2xl p-4 resize-none outline-none font-scholar italic text-[16px] text-night leading-[1.85] min-h-[400px]"
            />
          </>
        ) : (
          /* Read mode */
          <>
            {/* Title + mood */}
            <div className="flex items-start justify-between gap-3">
              <p className="font-scholar italic text-[30px] text-night leading-tight flex-1">{story.title}</p>
              {story.mood && (
                <span className={`text-[11px] px-3 py-1 rounded-full font-medium shrink-0 mt-2 ${moodClass}`}>
                  {story.mood}
                </span>
              )}
            </div>

            <p className="text-mid-grey text-[12px] mt-2">{dateStr} · {wordCount} words</p>
            <div className="border-t border-mist mt-4 mb-5" />

            {/* Body */}
            <p className="font-scholar italic text-[17px] text-night leading-[1.85] whitespace-pre-wrap">
              {story.body}
            </p>

            {/* Voice note */}
            {story.voice_note_url && (
              <div className="bg-white border border-mist rounded-2xl p-4 flex items-center gap-3 mt-6">
                <div className="w-9 h-9 rounded-full bg-deep-blue flex items-center justify-center shrink-0">
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                    <path d="M1 1L9 6L1 11V1Z" fill="#FBFBF8" />
                  </svg>
                </div>
                <div className="flex flex-1 gap-[3px] items-center">
                  {[3,5,8,4,6,9,3,7,5,4,8,3,6,5,7].map((h, i) => (
                    <div key={i} className="bg-mid-grey/50 rounded-full w-1" style={{ height: h * 1.5 }} />
                  ))}
                </div>
                <p className="text-mid-grey text-[12px] shrink-0">0:32</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => navigate('/legacy/capsule/new')}
                className="flex-1 h-11 rounded-full border border-mist flex items-center justify-center gap-2 text-night text-[13px]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Add to capsule
              </button>
              <button
                className="flex-1 h-11 rounded-full border border-mist flex items-center justify-center gap-2 text-night text-[13px]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Share with someone
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
