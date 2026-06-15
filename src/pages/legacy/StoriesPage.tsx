import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Mic } from 'lucide-react';

interface Story {
  id: string;
  title: string;
  body: string;
  mood?: string;
  created_at: string;
  word_count?: number;
  ai_generated?: boolean;
}

type FilterType = 'all' | 'recent' | 'favourites';

const MOOD_COLORS: Record<string, string> = {
  Nostalgic:   'bg-cornflower text-canvas',
  Joyful:      'bg-pear text-night',
  Tender:      'bg-coral text-canvas',
  Hopeful:     'bg-deep-blue text-canvas',
  Bittersweet: 'bg-coral text-canvas',
  Proud:       'bg-deep-blue text-canvas',
  Peaceful:    'bg-pear text-night',
};

export default function StoriesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>('all');

  // Write own story sheet
  const [showWrite, setShowWrite] = useState(false);
  const [writeTitle, setWriteTitle] = useState('');
  const [writeBody, setWriteBody] = useState('');
  const [savingWrite, setSavingWrite] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = { current: null as any };

  const fetchStories = () => {
    if (!user?.id) return;
    setLoading(true);
    supabase
      .from('stories')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setStories(data ?? []);
        setLoading(false);
      });
  };

  useEffect(() => { fetchStories(); }, [user?.id]);

  const filteredStories = stories.filter((s) => {
    if (filter === 'recent') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(s.created_at) >= weekAgo;
    }
    return true;
  });

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const wordCount = (body: string) =>
    body?.trim().split(/\s+/).filter(Boolean).length ?? 0;

  const toggleMic = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';
    rec.onresult = (e: any) => {
      const transcript = Array.from(e.results as any[])
        .map((r: any) => r[0].transcript).join('');
      setWriteBody(transcript);
    };
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);
    recognitionRef.current = rec;
    rec.start();
    setIsListening(true);
  };

  const handleSaveOwn = async () => {
    if (!writeTitle.trim() || !writeBody.trim() || !user?.id) return;
    setSavingWrite(true);
    recognitionRef.current?.stop();
    await supabase.from('stories').insert({
      user_id: user.id,
      title: writeTitle.trim(),
      body: writeBody.trim(),
      ai_generated: false,
      word_count: writeBody.trim().split(/\s+/).filter(Boolean).length,
    });
    setSavingWrite(false);
    setWriteTitle('');
    setWriteBody('');
    setShowWrite(false);
    fetchStories();
  };

  return (
    <div className="min-h-full bg-canvas pb-28">
      {/* Status bar */}
      <div className="fake-status-bar flex h-[47px] items-start justify-center w-full">
        <div className="flex-1 h-full flex items-end px-[42px] py-[12px]">
          <span className="text-black text-[17px] font-semibold tracking-[-0.5px] leading-[14px]">9:41</span>
        </div>
      </div>

      {/* Header */}
      <div className="px-[24px] pt-2">
        <button 
          onClick={() => navigate('/legacy')}
          className="w-[32px] h-[32px] flex items-center justify-center -ml-2"
        >
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path
              d="M8.5 1.5L1.5 8.5L8.5 15.5"
              stroke="#111111"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              />
          </svg>
        </button>

        {/* Title + Entries badge  */}
        <div className="flex items-center justify-between mt-5">
          <h1 className="font-scholar italic text-[32px] leading-none text-night">
            My Story
          </h1>
          
          <span className="bg-deep-blue text-canvas text-[11px] px-3 py-1 rounded-full font-medium">
            {stories.length} {stories.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-[8px] px-[24px] mt-3 pb-3">
        {(['all', 'recent', 'favourites'] as FilterType[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-[14px] py-[7px] rounded-full text-[12px] font-medium capitalize transition-colors ${
              filter === f ? 'bg-deep-blue text-canvas' : 'bg-white border border-mist text-night'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="px-[24px]">
        {loading ? (
          <div className="flex flex-col gap-[10px]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[64px] bg-mist rounded-[14px] animate-pulse" />
            ))}
          </div>
        ) : filteredStories.length === 0 ? (
          <div className="flex flex-col items-center justify-center pt-16 gap-4">
            <p className="font-scholar italic text-xl text-mid-grey">No stories yet</p>
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/legacy/interview')}
                className="bg-deep-blue text-canvas rounded-full px-5 py-3 text-[13px] font-medium"
              >
                AI Interview
              </button>
              <button
                onClick={() => setShowWrite(true)}
                className="bg-white border border-mist text-night rounded-full px-5 py-3 text-[13px] font-medium"
              >
                Write your own
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-[10px]">
            {filteredStories.map((story) => {
              const wc = story.word_count ?? wordCount(story.body ?? '');
              const moodClass = story.mood ? (MOOD_COLORS[story.mood] ?? 'bg-deep-blue text-canvas') : '';
              return (
                <button
                  key={story.id}
                  onClick={() => navigate('/legacy/stories/' + story.id)}
                  className="w-full bg-white border border-mist rounded-[14px] p-[14px] flex items-center gap-[10px] text-left"
                >
                  {/* Icon */}
                  <div className="w-[36px] h-[36px] rounded-full bg-mist flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <rect x="3" y="2" width="9" height="14" rx="1.5" stroke="#6B7280" strokeWidth="1.4" />
                      <path d="M6 6H9" stroke="#6B7280" strokeLinecap="round" strokeWidth="1.2" />
                      <path d="M6 9H9" stroke="#6B7280" strokeLinecap="round" strokeWidth="1.2" />
                      <path d="M6 12H7.5" stroke="#6B7280" strokeLinecap="round" strokeWidth="1.2" />
                      <rect x="9" y="5" width="6" height="9" rx="1" stroke="#6B7280" strokeWidth="1.2" fill="none" />
                    </svg>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="font-scholar italic text-[15px] text-night truncate">{story.title || 'Untitled'}</p>
                    <p className="text-mid-grey text-[11px] mt-[2px]">
                      {formatDate(story.created_at)} · {wc} words
                    </p>
                  </div>

                  {/* Mood badge + chevron */}
                  <div className="flex items-center gap-2 shrink-0">
                    {story.mood && (
                      <span className={`text-[10px] px-[10px] py-[5px] rounded-full font-medium ${moodClass}`}>
                        {story.mood}
                      </span>
                    )}
                    <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                      <path d="M1 1L6 6L1 11" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* FAB — shows options */}
      <button
        onClick={() => setShowWrite(true)}
        className="fixed bottom-24 right-5 w-14 h-14 bg-deep-blue rounded-full flex items-center justify-center shadow-lg"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 3V19" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M3 11H19" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Write your own story sheet */}
      <BottomSheet open={showWrite} onClose={() => setShowWrite(false)}>
        <div className="px-5 pt-4 pb-8 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="font-scholar italic text-[20px] text-night">Write your own story</p>
            <button
              onClick={() => { setShowWrite(false); navigate('/legacy/interview'); }}
              className="text-deep-blue text-[12px]"
            >
              Use AI instead →
            </button>
          </div>

          <input
            type="text"
            value={writeTitle}
            onChange={(e) => setWriteTitle(e.target.value)}
            placeholder="Give your story a title…"
            className="bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night font-scholar italic text-[15px] placeholder:text-mid-grey outline-none w-full"
          />

          <div className="relative">
            <textarea
              value={writeBody}
              onChange={(e) => setWriteBody(e.target.value)}
              placeholder="Start writing… or tap the mic to speak"
              className="bg-white border border-mist rounded-[14px] p-4 text-night font-scholar italic text-[14px] leading-[1.75] placeholder:text-mid-grey outline-none resize-none min-h-[180px] w-full"
            />
            {isListening && (
              <p className="absolute bottom-3 left-4 text-coral text-[11px] animate-pulse">Listening…</p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={toggleMic}
              className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                isListening ? 'bg-coral' : 'bg-mist'
              }`}
            >
              <Mic size={20} className={isListening ? 'text-canvas' : 'text-mid-grey'} />
            </button>
            <button
              onClick={handleSaveOwn}
              disabled={!writeTitle.trim() || !writeBody.trim() || savingWrite}
              className="flex-1 h-12 bg-night rounded-full text-canvas text-[15px] font-medium flex items-center justify-center disabled:opacity-40"
            >
              {savingWrite
                ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
                : 'Save story'}
            </button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
