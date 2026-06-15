import { useState } from 'react';
import { useNavigate } from 'react-router';

interface RecipientRow { id: number; name: string; relationship: string; }
const NAME_PLACEHOLDERS = ['Emma, your daughter', 'Thomas, your brother', 'Add someone you love'];
const REL_PLACEHOLDERS = ['e.g. Daughter', 'e.g. Brother', 'Relationship'];

export default function RecipientsPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<RecipientRow[]>([
    { id: 0, name: '', relationship: '' },
    { id: 1, name: '', relationship: '' },
    { id: 2, name: '', relationship: '' },
  ]);

  const updateRow = (id: number, field: 'name' | 'relationship', value: string) =>
    setRows(r => r.map(row => row.id === id ? { ...row, [field]: value } : row));

  const handleContinue = () => {
    const recipients = rows
      .filter(r => r.name.trim())
      .map(r => ({ name: r.name.trim(), relationship: r.relationship.trim() }));
    sessionStorage.setItem('onboarding_recipients', JSON.stringify(recipients));
    navigate('/onboarding/account');
  };

  return (
    <div className="size-full bg-night flex flex-col items-start justify-between overflow-hidden">
      <div className="flex flex-col items-start w-full relative">
        <button onClick={() => navigate(-1)} className="absolute left-[20px] top-[56px]">
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
            <path d="M7.5 15L4.5 10L7.5 5" stroke="#FBFBF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
          </svg>
        </button>
        <div className="flex flex-col gap-[12px] items-center pt-[100px] w-full text-center">
          <p className="font-scholar italic leading-[1.25] text-[34px] text-canvas w-[300px]">
            Who are you building this for?
          </p>
          <p className="text-canvas/50 text-[14px] leading-[1.4] w-[270px]">
            Name the people you love most. They're the reason this exists.
          </p>
        </div>

        <div className="flex flex-col gap-[20px] pt-[40px] px-[24px] w-full">
          {rows.map((row, i) => {
            const initial = row.name.trim().charAt(0).toUpperCase();
            const isEmpty = !row.name.trim();
            return (
              <div key={row.id} className="flex gap-[12px] items-start w-full">
                {/* Avatar circle */}
                <div className={`w-[34px] h-[34px] rounded-full flex items-center justify-center shrink-0 mt-[10px] ${isEmpty ? 'bg-canvas/20' : 'bg-deep-blue'}`}>
                  {!isEmpty && <span className="font-scholar italic text-canvas text-[14px]">{initial}</span>}
                </div>

                {/* Name + relationship stacked */}
                <div className="flex-1 flex flex-col">
                  {/* Name row */}
                  <div className="relative pb-[8px] border-b border-canvas/20">
                    <input
                      type="text"
                      value={row.name}
                      onChange={e => updateRow(row.id, 'name', e.target.value)}
                      placeholder={NAME_PLACEHOLDERS[i] ?? 'Add someone you love'}
                      className="w-full bg-transparent outline-none font-scholar italic text-canvas text-[15px] placeholder:text-canvas/30"
                    />
                  </div>
                  {/* Relationship row — only show if name has value or row is focused */}
                  <input
                    type="text"
                    value={row.relationship}
                    onChange={e => updateRow(row.id, 'relationship', e.target.value)}
                    placeholder={REL_PLACEHOLDERS[i] ?? 'Relationship'}
                    className="w-full bg-transparent outline-none text-canvas/45 text-[12px] font-helvetica mt-[6px] placeholder:text-canvas/20"
                  />
                </div>
              </div>
            );
          })}

          <button
            onClick={() => setRows(r => [...r, { id: Date.now(), name: '', relationship: '' }])}
            className="text-canvas/35 text-[13px] text-left"
          >
            + Add another
          </button>
          <p className="text-canvas/30 text-[11px] text-center w-full mt-2">
            These people will receive your gift someday.
          </p>
        </div>
      </div>

      <div className="w-full shrink-0 pb-[34px] px-[24px] flex flex-col items-center gap-[12px]">
        <button
          onClick={handleContinue}
          className="w-full h-[56px] bg-canvas rounded-[28px] text-night text-[16px] font-medium"
        >
          Continue
        </button>
        <button
          onClick={() => navigate('/onboarding/account')}
          className="text-canvas/35 text-[13px]"
        >
          I'll add them later
        </button>
      </div>
    </div>
  );
}