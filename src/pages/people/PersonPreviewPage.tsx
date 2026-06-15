import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { supabase } from '../../lib/supabase';
import RecipientView from '../../components/RecipientView';
import svgPaths from '../../imports/PreviewModeEmma/svg-5i1hll6d0i';

const DEFAULT_FLAGS = { memories: true, stories: true, vault: false, capsules: true };

export default function PersonPreviewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<Parameters<typeof RecipientView>[0]['data'] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Load package flags — DB first, localStorage fallback
      const { data: recData } = await supabase
        .from('recipients')
        .select('*')
        .eq('id', id)
        .single();

      const dbFlags = recData?.shared_content_flags;
      // const localFlags = localStorage.getItem(`package_flags_${id}`);
      // const flags = {
      //   ...DEFAULT_FLAGS,
      //   ...(dbFlags && Object.keys(dbFlags).length > 0 ? dbFlags : {}),
      //   ...(localFlags ? JSON.parse(localFlags) : {}),
      // };

      // Fetch only what's enabled in the package
      const [storiesRes, memoriesRes, capsulesRes, userData] = await Promise.all([
        flags.stories
          ? supabase.from('stories').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
          : Promise.resolve({ data: [] }),
        flags.memories
          ? supabase.from('memories').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
          : Promise.resolve({ data: [] }),
        flags.capsules
          ? supabase.from('capsules').select('*').eq('recipient_id', id).eq('is_sealed', true)
          : Promise.resolve({ data: [] }),
        supabase.from('users').select('full_name').eq('id', user.id).single(),
      ]);

      setData({
        owner: { full_name: userData.data?.full_name ?? null },
        recipient: recData,
        stories: storiesRes.data ?? [],
        memories: memoriesRes.data ?? [],
        capsules: capsulesRes.data ?? [],
      });
      setLoading(false);
    };
    load();
  }, [id]);

  const recipientName = data?.recipient?.name ?? '…';
  console.log('recipientName', recipientName);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Pear banner */}
      <div className="flex-shrink-0 w-full h-11 bg-pear flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-[7px]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
            <path d={svgPaths.p2864c880} stroke="#111111" strokeWidth="1.2" />
            <path d={svgPaths.p3dca4a80} stroke="#111111" strokeWidth="1.2" />
          </svg>
          <span className="font-scholar italic text-[14px] text-night leading-[1.65]">
            Previewing as {recipientName}
          </span>
        </div>
        <button onClick={() => navigate(-1)} className="text-coral text-[13px]">Exit</button>
      </div>

      {/* Package flags indicator */}
      {data && (
        <div className="flex-shrink-0 bg-pear/30 border-b border-pear/50 px-4 py-1.5">
          <p className="text-night/60 text-[10px] text-center">
            Showing: {[
              data.stories.length > 0 ? `${data.stories.length} stories` : null,
              data.memories.length > 0 ? `${data.memories.length} memories` : null,
              data.capsules.length > 0 ? `${data.capsules.length} capsules` : null,
            ].filter(Boolean).join(' · ') || 'No shared content yet'}
          </p>
        </div>
      )}

      {/* Recipient view */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {loading ? (
          <div className="flex items-center justify-center h-full bg-night">
            <span className="w-6 h-6 border-2 border-canvas/20 border-t-canvas rounded-full animate-spin" />
          </div>
        ) : data ? (
          <RecipientView data={data} isPreview={true} vaultUnlocked={true} />
        ) : null}
      </div>
    </div>
  );
}
