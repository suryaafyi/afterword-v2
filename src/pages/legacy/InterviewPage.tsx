import { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router';
import { Mic, MicOff } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';
import { BottomSheet } from '../../components/ui/BottomSheet';

const EDGE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-ac7d5157/gemini-chat`;

function buildSystemPrompt(recipientNames: string[], storyTitles: string[]): string {
  const people = recipientNames.length > 0
    ? recipientNames.join(', ')
    : 'their loved ones';
  const covered = storyTitles.length > 0
    ? `Topics already written (NEVER repeat these): ${storyTitles.slice(0, 15).join('; ')}`
    : 'No stories written yet — any topic works.';

  return `You are Afterword's story interviewer helping someone preserve memories as a gift for the people they love.

Their loved ones: ${people}
${covered}

YOUR TASK — first message:
Ask EXACTLY ONE beautiful, open-ended question (1-2 sentences max) to uncover a NEW memory. 
Rules:
- Start directly with the question. No preambles like "Hello!" or "Great question!"
- Make it specific and evocative — about a real person, place, or turning point
- NEVER cover a topic already in their story list above

YOUR TASK — after the user answers:
Write a first-person narrative. Output in EXACTLY this format with no extra text:
[3-5 word evocative title — NOT a question, NOT starting with "The" unless truly best]
MOOD:[exactly one: Nostalgic/Joyful/Tender/Hopeful/Bittersweet/Proud/Peaceful]

[200-400 word story in first person, authentic and beautiful]`;
}

function parseStoryResponse(text: string): { title: string; mood: string; body: string } {
  const lines = text.split('\n');
  const nonEmpty = lines.map(l => l.trim()).filter(Boolean);

  // Title: first non-empty line, strip markdown
  const rawTitle = (nonEmpty[0] || 'My Story')
    .replace(/^#+\s*/, '')
    .replace(/[*_`]/g, '')
    .trim();
  const title = rawTitle.length > 60 ? rawTitle.slice(0, 57) + '…' : rawTitle;

  // Mood: first line starting with MOOD:
  const moodLine = nonEmpty.find(l => /^MOOD:/i.test(l));
  const mood = moodLine?.replace(/^MOOD:\s*/i, '').trim() || '';

  // Body: everything after title + mood lines
  const titleIdx = lines.findIndex(l => l.trim() === nonEmpty[0]);
  const moodIdx = moodLine
    ? lines.findIndex(l => /^MOOD:/i.test(l.trim()))
    : titleIdx;
  const skipTo = Math.max(titleIdx, moodIdx) + 1;
  const afterHeader = lines.slice(skipTo);
  let bodyStart = 0;
  while (bodyStart < afterHeader.length && !afterHeader[bodyStart].trim()) bodyStart++;
  const body = afterHeader.slice(bodyStart).join('\n').trim();

  return { title, mood, body };
}

async function callGemini(
  message: string,
  history: { role: string; text: string }[],
  systemInstruction: string,
): Promise<string> {
  const resp = await fetch(EDGE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
    body: JSON.stringify({ message, history, systemInstruction }),
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const { text } = await resp.json();
  return text as string;
}

export default function InterviewPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Context
  const systemPromptRef = useRef('');
  const questionRef = useRef('');

  // UI state
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loadingQuestion, setLoadingQuestion] = useState(true);
  const [generatingStory, setGeneratingStory] = useState(false);
  const [error, setError] = useState('');

  // Mic
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Write own story sheet
  const [showManual, setShowManual] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualBody, setManualBody] = useState('');
  const [savingManual, setSavingManual] = useState(false);
  const [manualListening, setManualListening] = useState(false);
  const manualRecRef = useRef<any>(null);

  // Load context → generate question
  useEffect(() => {
    if (!user?.id) return;
    (async () => {
      const [recipientsRes, storiesRes] = await Promise.all([
        supabase.from('recipients').select('name').eq('user_id', user.id),
        supabase.from('stories').select('title').eq('user_id', user.id)
          .order('created_at', { ascending: false }).limit(20),
      ]);
      const names = (recipientsRes.data ?? []).map(r => r.name);
      const titles = (storiesRes.data ?? []).map(s => s.title);
      const prompt = buildSystemPrompt(names, titles);
      systemPromptRef.current = prompt;

      try {
        const q = await callGemini('Ask your one question now.', [], prompt);
        questionRef.current = q.trim();
        setQuestion(q.trim());
      } catch {
        const fallback = 'Tell me about a moment with someone you love that you never want to forget.';
        questionRef.current = fallback;
        setQuestion(fallback);
      }
      setLoadingQuestion(false);
    })();
  }, [user?.id]);

  // Main mic toggle
  const toggleMic = useCallback(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { alert('Voice input is not supported in this browser.'); return; }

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
      const t = Array.from(e.results as any[])
        .map((r: any) => r[0].transcript).join('');
      setAnswer(t);
    };
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);
    recognitionRef.current = rec;
    rec.start();
    setIsListening(true);
  }, [isListening]);

  // Manual sheet mic toggle
  const toggleManualMic = useCallback(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    if (manualListening) {
      manualRecRef.current?.stop();
      setManualListening(false);
      return;
    }
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';
    rec.onresult = (e: any) => {
      const t = Array.from(e.results as any[]).map((r: any) => r[0].transcript).join('');
      setManualBody(t);
    };
    rec.onend = () => setManualListening(false);
    rec.onerror = () => setManualListening(false);
    manualRecRef.current = rec;
    rec.start();
    setManualListening(true);
  }, [manualListening]);

  // Generate story from answer
  const handleWriteStory = async () => {
    if (!answer.trim() || generatingStory) return;
    recognitionRef.current?.stop();
    setIsListening(false);
    setGeneratingStory(true);
    setError('');

    try {
      const history = [
        { role: 'model', text: questionRef.current },
        { role: 'user', text: answer.trim() },
      ];
      const text = await callGemini(
        'Now write the story based on my answer.',
        history,
        systemPromptRef.current,
      );
      const { title, mood, body } = parseStoryResponse(text);

      if (user?.id) {
        await supabase.from('interview_sessions').insert({
          user_id: user.id,
          messages: history,
          status: 'completed',
        });
      }

      navigate('/legacy/interview/result', { state: { title, mood, body } });
    } catch {
      setError('Something went wrong. Please try again.');
      setGeneratingStory(false);
    }
  };

  // Save manual story
  const handleSaveManual = async () => {
    if (!manualTitle.trim() || !manualBody.trim() || !user?.id) return;
    setSavingManual(true);
    manualRecRef.current?.stop();
    await supabase.from('stories').insert({
      user_id: user.id,
      title: manualTitle.trim(),
      body: manualBody.trim(),
      ai_generated: false,
      word_count: manualBody.trim().split(/\s+/).filter(Boolean).length,
    });
    setSavingManual(false);
    navigate('/legacy/stories');
  };

  return (
    <div className="h-full flex flex-col bg-night overflow-hidden">

      {/* ── Top bar ── */}
      <div className="flex-shrink-0 flex items-center justify-between px-5 pt-14 pb-3">
        <button
          onClick={() => navigate('/legacy')}
          className="w-8 h-8 flex items-center justify-center"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#FBFBF8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
          </svg>
        </button>
        <p className="text-canvas text-[13px]">My Story</p>
        <button className="text-deep-blue text-[13px]">Save draft</button>
      </div>

      {/* ── Question + Answer ── */}
      <div className="flex-1 min-h-0 flex flex-col justify-center px-6">
        {loadingQuestion ? (
          <div className="flex gap-2 items-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-canvas/30 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        ) : (
          <>
            {/* Sparkle */}
            <p className="text-canvas/30 text-[22px] mb-5">✦</p>

            {/* Question */}
            <p className="font-scholar italic text-canvas text-[26px] leading-[1.35]">
              {question}
            </p>

            {/* Answer area */}
            <div className="mt-8 border-t-2 border-deep-blue pt-4">
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Begin your answer…"
                className="w-full bg-transparent outline-none font-scholar italic text-canvas text-[16px] leading-[1.75] placeholder:text-canvas/22 resize-none"
                rows={5}
              />
              {isListening && (
                <p className="text-deep-blue text-[11px] mt-1 animate-pulse">Listening…</p>
              )}
            </div>

            {error && <p className="text-coral text-[12px] mt-3">{error}</p>}
          </>
        )}
      </div>

      {/* Write yourself link */}
      {!loadingQuestion && (
        <button
          onClick={() => setShowManual(true)}
          className="flex-shrink-0 text-center text-canvas/25 text-[12px] pb-3 hover:text-canvas/50 transition-colors"
        >
          Prefer to write it yourself? →
        </button>
      )}

      {/* ── Bottom toolbar ── */}
      <div className="flex-shrink-0 bg-canvas">
        <div className="h-[56px] flex items-center justify-between px-5">

          {/* Mic button */}
          <button
            onClick={toggleMic}
            disabled={loadingQuestion}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors disabled:opacity-30 ${
              isListening ? 'bg-coral' : 'bg-mist'
            }`}
          >
            {isListening
              ? <MicOff size={18} className="text-canvas" />
              : <Mic size={18} className="text-mid-grey" />}
          </button>

          {/* 1 dot indicator */}
          <div className="w-2.5 h-2.5 bg-deep-blue rounded-full" />

          {/* Write my story / loading */}
          <button
            onClick={handleWriteStory}
            disabled={!answer.trim() || generatingStory || loadingQuestion}
            className="flex items-center gap-1.5 text-deep-blue text-[13px] font-medium disabled:opacity-40"
          >
            {generatingStory ? (
              <>
                <span className="w-4 h-4 border-2 border-deep-blue/30 border-t-deep-blue rounded-full animate-spin" />
                <span>Writing…</span>
              </>
            ) : (
              <>
                Write my story
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7H11M8 4L11 7L8 10" stroke="#4A6FA5" strokeLinecap="round" strokeWidth="2" />
                </svg>
              </>
            )}
          </button>
        </div>

        {/* Home indicator */}
        <div className="h-[34px] flex items-center justify-center">
          <div className="bg-deep-blue/30 h-[5px] w-[134px] rounded-[2.5px]" />
        </div>
      </div>

      {/* ── Write own story sheet ── */}
      <BottomSheet open={showManual} onClose={() => setShowManual(false)}>
        <div className="px-5 pt-4 pb-8 flex flex-col gap-3">
          <p className="font-scholar italic text-[20px] text-night">Write your own story</p>

          <input
            type="text"
            value={manualTitle}
            onChange={(e) => setManualTitle(e.target.value)}
            placeholder="Give it a title…"
            className="bg-white border border-mist rounded-[14px] h-[52px] px-4 text-night font-scholar italic text-[15px] placeholder:text-mid-grey outline-none w-full"
          />

          <div className="relative">
            <textarea
              value={manualBody}
              onChange={(e) => setManualBody(e.target.value)}
              placeholder="Start writing… or tap the mic to speak"
              className="bg-white border border-mist rounded-[14px] p-4 text-night font-scholar italic text-[14px] leading-[1.75] placeholder:text-mid-grey outline-none resize-none min-h-[180px] w-full"
            />
            {manualListening && (
              <p className="absolute bottom-3 left-4 text-coral text-[11px] animate-pulse">Listening…</p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={toggleManualMic}
              className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                manualListening ? 'bg-coral' : 'bg-mist'
              }`}
            >
              {manualListening
                ? <MicOff size={18} className="text-canvas" />
                : <Mic size={18} className="text-mid-grey" />}
            </button>
            <button
              onClick={handleSaveManual}
              disabled={!manualTitle.trim() || !manualBody.trim() || savingManual}
              className="flex-1 h-12 bg-night rounded-full text-canvas text-[15px] font-medium flex items-center justify-center disabled:opacity-40"
            >
              {savingManual
                ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
                : 'Save story'}
            </button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
