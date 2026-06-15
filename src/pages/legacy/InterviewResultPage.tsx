import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

export default function InterviewResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const {
    title = 'My Story',
    mood = '',
    body = '',
  } = (location.state as { title?: string; mood?: string; body?: string }) ?? {};

  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedBody, setEditedBody] = useState(body);

  if (!location.state) {
    navigate('/legacy/stories');
    return null;
  }

  const currentTitle = editing ? editedTitle : title;
  const currentBody = editing ? editedBody : body;
  const wordCount = currentBody.split(/\s+/).filter(Boolean).length;

  const handleSave = async () => {
    if (!user?.id) return;
    setSaving(true);
    await supabase.from('stories').insert({
      user_id: user.id,
      title: currentTitle,
      body: currentBody,
      mood: mood || null,
      ai_generated: true,
      word_count: wordCount,
    });
    setSaving(false);
    navigate('/legacy/stories');
  };

  return (
    <div className="min-h-full bg-canvas pb-8 overflow-x-hidden">
      <div className="px-6 pt-14">

        {/* Back */}
        <button onClick={() => navigate('/legacy/stories')} className="mb-5 w-6 h-6 flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <p className="font-scholar italic text-[28px] text-night leading-tight">Your story is ready.</p>
        <p className="text-mid-grey text-[13px] mt-1">Based on your interview answers.</p>

        {/* Story card */}
        <div className="bg-deep-blue rounded-2xl p-5 mt-5">
          <div className="flex items-start justify-between gap-2">
            <p className="font-scholar italic text-[20px] text-canvas leading-tight flex-1">
              {currentTitle}
            </p>
            {mood ? (
              <span className="bg-canvas/20 text-canvas text-[10px] px-2 py-1 rounded-full shrink-0 mt-1 whitespace-nowrap">
                {mood}
              </span>
            ) : null}
          </div>
          <p className="text-canvas/55 text-[11px] mt-1">{wordCount} words · Based on your answers</p>
          <div className="border-t border-canvas/20 my-3" />
          <p className="font-scholar italic text-[14px] text-canvas/90 leading-relaxed line-clamp-3">
            {currentBody.substring(0, 180)}
          </p>
        </div>

        {/* Editable fields — shown when editing */}
        {editing && (
          <div className="flex flex-col gap-3 mt-4">
            <input
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="bg-white border border-mist rounded-2xl px-4 h-12 text-night font-scholar italic text-[16px] outline-none w-full"
              placeholder="Title"
            />
            <textarea
              value={editedBody}
              onChange={(e) => setEditedBody(e.target.value)}
              className="bg-white border border-mist rounded-2xl p-4 resize-none outline-none font-scholar italic text-[15px] text-night leading-[1.85] min-h-[260px] w-full"
            />
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col gap-3 mt-5">
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-60"
          >
            {saving
              ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
              : 'Add to My Story'}
          </button>
          <button
            onClick={() => setEditing(!editing)}
            className="w-full h-14 bg-white border border-mist rounded-full text-night text-[16px] font-medium"
          >
            {editing ? 'Done editing' : 'Edit before saving'}
          </button>
        </div>

        {/* Continue interview */}
        <button
          onClick={() => navigate('/legacy/interview')}
          className="w-full bg-pear rounded-2xl p-4 mt-3 flex items-start gap-3 text-left"
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none" className="shrink-0 mt-0.5">
            <path d="M9 2L10.8 7.2L16 9L10.8 10.8L9 16L7.2 10.8L2 9L7.2 7.2L9 2Z" fill="#111111" />
          </svg>
          <div>
            <p className="text-night text-[13px] font-medium">Want to share more?</p>
            <p className="text-night/60 text-[11px] mt-0.5">Continue the interview →</p>
          </div>
        </button>
      </div>
    </div>
  );
}
