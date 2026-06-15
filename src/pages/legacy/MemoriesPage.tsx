import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface Memory {
  id: string;
  title: string;
  body?: string;
  photo_urls?: string[] | string | null;
  created_at: string;
}

interface DisplayMemory extends Memory {
  displayUrls: string[];
}

// Convert old public-bucket URLs (403 on private bucket) to signed URLs
async function signUrl(url: string): Promise<string> {
  if (!url) return url;
  // Already a signed URL (contains 'token=') — keep as is
  if (url.includes('token=')) return url;
  // Extract bucket + path from Supabase storage URL
  const match = url.match(/\/storage\/v1\/object\/(?:public\/)?([^/?]+)\/(.+?)(?:\?.*)?$/);
  if (!match) return url;
  const [, bucket, path] = match;
  try {
    const { data } = await supabase.storage
      .from(bucket)
      .createSignedUrl(decodeURIComponent(path), 315360000); // ~10 years
    return data?.signedUrl ?? url;
  } catch {
    return url;
  }
}

function parsePhotoUrls(raw: string[] | string | null | undefined): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  try { return JSON.parse(raw as string); } catch { return []; }
}

export default function MemoriesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [memories, setMemories] = useState<DisplayMemory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    setLoading(true);
    const load = async () => {
      const { data } = await supabase
        .from('memories')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      // Sign any broken public URLs in parallel
      const processed = await Promise.all(
        (data ?? []).map(async (m) => {
          const raw = parsePhotoUrls(m.photo_urls);
          const displayUrls = await Promise.all(raw.map(signUrl));
          return { ...m, displayUrls } as DisplayMemory;
        })
      );

      setMemories(processed);
      setLoading(false);
    };
    load();
  }, [user?.id]);

  const featured = memories[0];
  const rest = memories.slice(1);

  return (
    <div className="min-h-full bg-canvas pb-28">
      {/* Status bar */}
      <div className="fake-status-bar flex h-[47px] items-start justify-center w-full">
        <div className="flex-1 h-full flex items-end px-[42px] py-[12px]">
          <span className="text-black text-[17px] font-semibold tracking-[-0.5px] leading-[14px]">9:41</span>
        </div>
        <div className="w-[160px] h-full shrink-0" />
        <div className="flex-1 h-full" />
      </div>

      {/* Header */}
      <div className="px-6 pt-1 pb-4">
        {/* Back */}
        <button onClick={() => navigate('/legacy')} className="mb-3 w-8 h-8 flex items-center justify-center">
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M8.5 1.5L1.5 8.5L8.5 15.5" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {/* Title + badge in same row */}
        <div className="flex items-center justify-between">
          <p className="font-scholar italic text-[36px] text-night leading-none">Memories</p>
          <span className="bg-deep-blue text-canvas text-[11px] px-3 py-1.5 rounded-full font-medium shrink-0">
            {memories.length} {memories.length === 1 ? 'memory' : 'memories'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="px-6">
        {loading ? (
          /* Skeletons */
          <div className="flex flex-col gap-2">
            <div className="w-full h-[240px] bg-mist rounded-[16px] animate-pulse" />
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-[170px] bg-mist rounded-[16px] animate-pulse" />
              ))}
            </div>
          </div>
        ) : memories.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center pt-20 gap-4">
            <div className="w-12 h-12 rounded-full bg-mist flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="6" width="20" height="15" rx="2" stroke="#B0A99A" strokeWidth="1.5" />
                <circle cx="12" cy="13" r="3.5" stroke="#B0A99A" strokeWidth="1.5" />
                <path d="M8 6V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V6" stroke="#B0A99A" strokeWidth="1.5" />
              </svg>
            </div>
            <p className="font-scholar italic text-xl text-mid-grey">No memories yet</p>
            <button
              onClick={() => navigate('/legacy/memories/new')}
              className="bg-night text-canvas rounded-full px-6 py-3 text-[14px] font-medium"
            >
              Capture your first memory
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {/* Featured — full width, tall */}
            {featured && (
              <button
                onClick={() => navigate('/legacy/memories/' + featured.id)}
                className="w-full h-[240px] rounded-[16px] overflow-hidden relative text-left"
              >
                {featured.displayUrls[0] ? (
                  <img
                    src={featured.displayUrls[0]}
                    alt={featured.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                  />
                ) : (
                  <div className="w-full h-full bg-mist" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 bg-pear text-night text-[10px] px-3 py-1 rounded-full font-medium">
                  Newest
                </span>
                <p className="absolute bottom-3 left-3 font-scholar italic text-canvas text-[16px] leading-tight max-w-[80%]">
                  {featured.title}
                </p>
              </button>
            )}

            {/* Grid — 2 columns */}
            {rest.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {rest.map((memory) => (
                  <button
                    key={memory.id}
                    onClick={() => navigate('/legacy/memories/' + memory.id)}
                    className="h-[170px] rounded-[16px] overflow-hidden relative text-left"
                  >
                    {memory.displayUrls[0] ? (
                      <img
                        src={memory.displayUrls[0]}
                        alt={memory.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-mist" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <p className="absolute bottom-2 left-3 right-2 font-scholar italic text-canvas text-[13px] leading-tight">
                      {memory.title}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => navigate('/legacy/memories/new')}
        className="fixed bottom-24 right-5 w-14 h-14 bg-deep-blue rounded-full flex items-center justify-center shadow-lg text-canvas z-30"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 3V19" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M3 11H19" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
