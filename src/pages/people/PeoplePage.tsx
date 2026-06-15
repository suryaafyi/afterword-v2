import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { PersonAvatar } from '../../components/ui/PersonAvatar';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { InputField } from '../../components/ui/InputField';

interface Recipient {
  id: string;
  name: string;
  relationship: string | null;
  color: string | null;
}

const COLORS = ['deep-blue', 'coral', 'cornflower', 'pear'] as const;
type AvatarColor = typeof COLORS[number];

export default function PeoplePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRelationship, setNewRelationship] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchRecipients = async () => {
    if (!user?.id) return;
    const { data } = await supabase
      .from('recipients')
      .select('id, name, relationship, color')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true });
    setRecipients(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchRecipients(); }, [user?.id]);

  // Open add sheet when navigated to /people/new
  useEffect(() => {
    if (window.location.pathname === '/people/new') setAddOpen(true);
  }, []);

  const handleAdd = async () => {
    if (!newName.trim() || !user?.id) return;
    setSaving(true);
    const color = COLORS[recipients.length % 4];
    await supabase.from('recipients').insert({
      user_id: user.id,
      name: newName.trim(),
      relationship: newRelationship.trim() || null,
      color,
    });
    setNewName('');
    setNewRelationship('');
    setSaving(false);
    setAddOpen(false);
    fetchRecipients();
  };

  const getColor = (r: Recipient, i: number): AvatarColor =>
    (COLORS.includes(r.color as AvatarColor) ? r.color : COLORS[i % 4]) as AvatarColor;

  return (
    <div className="min-h-full bg-canvas pb-28 overflow-x-hidden">
      <div className="px-[24px] pt-[56px]">
        {/* Header */}
        <p className="font-scholar italic text-[32px] text-night leading-tight">Your people</p>
        <p className="text-mid-grey text-[13px] mt-1 leading-[1.4]">Everyone you're building this for.</p>

        {/* Recipient list */}
        <div className="flex flex-col gap-[10px] mt-5">
          {loading && (
            <>
              <div className="h-[72px] bg-mist rounded-2xl animate-pulse w-full" />
              <div className="h-[72px] bg-mist rounded-2xl animate-pulse w-full" />
            </>
          )}

          {!loading && recipients.length === 0 && (
            <div className="flex flex-col items-center mt-20">
              <Users size={48} className="text-mid-grey" />
              <p className="font-scholar italic text-xl text-mid-grey mt-3">No loved ones added yet</p>
              <p className="text-mid-grey text-sm mt-1">Add the people you're building this for.</p>
              <button
                onClick={() => setAddOpen(true)}
                className="bg-night text-canvas rounded-full px-6 py-3 mt-4 text-[15px] font-medium"
              >
                Add a loved one
              </button>
            </div>
          )}

          {!loading && recipients.map((r, i) => (
            <button
              key={r.id}
              onClick={() => navigate(`/people/${r.id}`)}
              className="bg-white border border-mist rounded-2xl p-4 flex items-center gap-3 w-full text-left active:bg-mist/20"
            >
              <PersonAvatar name={r.name} color={getColor(r, i)} showLabels={false} />
              <div className="flex-1 min-w-0">
                <p className="font-scholar italic text-[17px] text-night leading-tight truncate">{r.name}</p>
                {r.relationship && (
                  <p className="text-mid-grey text-[12px] mt-0.5 leading-[1.4] capitalize">{r.relationship}</p>
                )}
              </div>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                <path d="M5.5 3L9.5 7L5.5 11" stroke="#6B7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </button>
          ))}

          {!loading && (
            <button
              onClick={() => setAddOpen(true)}
              className="border-2 border-dashed border-mist rounded-2xl p-4 flex items-center justify-center h-[72px] w-full"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                <path d="M8 2V14M2 8H14" stroke="#4A6FA5" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="font-scholar italic text-[14px] text-deep-blue ml-2">Add a loved one</span>
            </button>
          )}
        </div>
      </div>

      {/* Add loved one bottom sheet */}
      <BottomSheet open={addOpen} onClose={() => { setAddOpen(false); if (window.location.pathname === '/people/new') navigate('/people'); }}>
        <div className="px-5 pt-4 pb-8 flex flex-col gap-4">
          <p className="font-scholar italic text-xl text-night">Add a loved one</p>
          <InputField
            variant="light"
            placeholder="Their name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <InputField
            variant="light"
            placeholder="Relationship (e.g. daughter, brother)"
            value={newRelationship}
            onChange={(e) => setNewRelationship(e.target.value)}
          />
          {/* Color preview */}
          <div className="flex items-center gap-2">
            <span className="text-mid-grey text-[12px]">Color</span>
            <div className={`w-6 h-6 rounded-full ${
              ['bg-deep-blue', 'bg-coral', 'bg-cornflower', 'bg-pear'][recipients.length % 4]
            }`} />
          </div>
          <button
            onClick={handleAdd}
            disabled={!newName.trim() || saving}
            className="w-full h-14 bg-night rounded-full text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-40"
          >
            {saving ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" /> : 'Save'}
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
