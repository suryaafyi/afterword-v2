import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Landmark, Scale, Heart, Monitor, Home, BookUser, Star, FileText, CheckCircle2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

type CategoryKey = 'financial' | 'legal' | 'medical' | 'digital' | 'property' | 'contacts' | 'wishes' | 'documents';

const CATEGORIES: { key: CategoryKey; label: string; Icon: React.ElementType }[] = [
  { key: 'financial',  label: 'Financial',  Icon: Landmark  },
  { key: 'legal',      label: 'Legal',      Icon: Scale     },
  { key: 'medical',    label: 'Medical',    Icon: Heart     },
  { key: 'digital',    label: 'Digital',    Icon: Monitor   },
  { key: 'property',   label: 'Property',   Icon: Home      },
  { key: 'contacts',   label: 'Contacts',   Icon: BookUser  },
  { key: 'wishes',     label: 'Wishes',     Icon: Star      },
  { key: 'documents',  label: 'Documents',  Icon: FileText  },
];

export default function VaultPage() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from('vault_items').select('category').eq('user_id', user.id);
      const c: Record<string, number> = {};
      (data ?? []).forEach((row) => { c[row.category] = (c[row.category] ?? 0) + 1; });
      setCounts(c);
      setLoading(false);
    };
    load();
  }, []);

  const totalCount = Object.values(counts).reduce((a, b) => a + b, 0);
  const filledCount = Object.keys(counts).filter((k) => counts[k] > 0).length;

  return (
    <div className="min-h-full bg-canvas overflow-x-hidden">
      <div className="px-6 pt-14 pb-36">
        {/* Header */}
        <p className="font-scholar italic text-[30px] text-night leading-tight">For when they need it</p>
        <p className="text-mid-grey text-[13px] mt-1 leading-[1.4]">The practical things your loved ones will need someday.</p>

        {/* Progress nudge */}
        <div className="bg-white border border-mist rounded-2xl p-4 mt-5 flex items-center justify-between">
          <p className="font-scholar italic text-[13px] text-night leading-[1.65]">
            {totalCount === 0 ? 'Nothing added yet.' : `${filledCount} of 8 categories filled`}
          </p>
          <button
            onClick={() => navigate('/vault/financial')}
            className="text-deep-blue text-[13px] font-medium shrink-0 ml-3"
          >
            Add more →
          </button>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          {CATEGORIES.map(({ key, label, Icon }) => {
            const count = counts[key] ?? 0;
            const filled = count > 0;
            return (
              <button
                key={key}
                onClick={() => navigate(`/vault/${key}`)}
                className="bg-white border border-mist rounded-2xl p-4 h-[92px] flex flex-col justify-between active:bg-mist/20 text-left transition-colors"
              >
                {/* Top row: icon + action indicator */}
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-full bg-mist flex items-center justify-center">
                    <Icon size={18} className="text-mid-grey" />
                  </div>
                  {filled
                    ? <CheckCircle2 size={16} className="text-deep-blue" />
                    : (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 3V13M3 8H13" stroke="#B0A99A" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    )
                  }
                </div>

                {/* Bottom: label + count */}
                <div>
                  <p className="font-scholar italic text-[14px] text-night leading-tight">{label}</p>
                  <p className="text-mid-grey text-[11px] mt-0.5">
                    {filled ? `${count} item${count !== 1 ? 's' : ''}` : 'Empty'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
