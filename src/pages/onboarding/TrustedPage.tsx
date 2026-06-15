import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import svgPaths from '../../imports/TrustedPersonSetup/svg-a8pnj7m7rn';

const RELATIONSHIPS = ['Spouse', 'Partner', 'Child', 'Sibling', 'Parent', 'Best friend', 'Other'];

export default function TrustedPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [relationship, setRelationship] = useState('Spouse');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleContinue = async () => {
    setLoading(true);
    setError('');
    const { data: { user: freshUser } } = await supabase.auth.getUser();
    console.log('Saving trusted data for user:', freshUser?.id);
    if (!freshUser?.id) { setError('Session expired.'); setLoading(false); return; }
    const { error: err } = await supabase
      .from('users')
      .update({
        trusted_contact_name: name.trim() || null,
        trusted_contact_email: email.trim() || null,
        trusted_contact_relationship: relationship,
      })
      .eq('id', freshUser.id);
    if (err) {
      console.error('Trusted update failed:', err.message);
      setError(err.message);
      setLoading(false);
      return;
    }
    console.log('Trusted data saved successfully');
    setLoading(false);
    navigate('/onboarding/checkin');
  };

  return (
    <div className="size-full bg-canvas flex flex-col items-start overflow-hidden">
      {/* Top bar: progress + status + nav */}
      <div className="flex flex-col items-start w-full shrink-0">
        <div className="w-full h-[4px] bg-canvas overflow-hidden">
          <div className="bg-deep-blue h-full w-[60%]" />
        </div>
        <div className="h-[47px] w-full" />
        <div className="flex items-start pb-[8px] pl-[24px] pt-[16px] w-full">
          <button onClick={() => navigate(-1)} className="w-[24px] h-[24px] flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex flex-1 min-h-0 flex-col items-start justify-between w-full overflow-y-auto">
        <div className="flex flex-col gap-[32px] items-start pb-[40px] pt-[24px] px-[24px] w-full">
          <p className="font-scholar italic text-[32px] text-night leading-[1.1] w-[300px]">
            Who will carry this forward?
          </p>

          {/* Coral explanation card */}
          <div className="bg-coral rounded-[16px] w-full p-[14px] relative">
            <div className="flex gap-[8px] items-end w-full">
              <p className="flex-1 min-w-0 text-white text-[13px] leading-[1.65]">
                When the time comes, this is the person who makes sure your story reaches everyone it was meant for.
              </p>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 opacity-70">
                <g clipPath="url(#clip0_trusted)">
                  <path d={svgPaths.p28fe0540} stroke="white" strokeWidth="2" strokeLinecap="round" />
                </g>
                <defs><clipPath id="clip0_trusted"><rect width="14" height="14" fill="white" /></clipPath></defs>
              </svg>
            </div>
          </div>

          {/* Inputs */}
          <div className="flex flex-col gap-[12px] w-full">
            <div className="bg-white h-[56px] rounded-[14px] border border-mist flex items-center px-[16px]">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Their full name"
                className="flex-1 bg-transparent outline-none text-night text-[14px] placeholder:text-mid-grey"
              />
            </div>
            <div className="bg-white h-[56px] rounded-[14px] border border-mist flex items-center px-[16px]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Their email address"
                className="flex-1 bg-transparent outline-none text-night text-[14px] placeholder:text-mid-grey"
              />
            </div>
          </div>

          {/* Relationship chips */}
          <div className="flex gap-[8px] items-start overflow-x-auto w-full pb-1 scrollbar-hide">
            {RELATIONSHIPS.map((rel) => (
              <button
                key={rel}
                onClick={() => setRelationship(rel)}
                className={`shrink-0 px-[16px] py-[10px] rounded-[20px] text-[13px] transition-colors ${
                  relationship === rel
                    ? 'bg-deep-blue text-white'
                    : 'bg-white border border-mist text-night'
                }`}
              >
                {rel}
              </button>
            ))}
          </div>

          {error && <p className="text-coral text-[13px]">{error}</p>}

          <p className="text-mid-grey text-[11px] text-center w-full max-w-[300px] mx-auto leading-[1.5]">
            They won't hear from us until you want them to, or until we can no longer reach you.
          </p>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center pb-[34px] px-[24px] w-full">
          <button
            onClick={handleContinue}
            disabled={loading}
            className="w-full h-[56px] bg-night rounded-[28px] text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-60"
          >
            {loading ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" /> : 'Continue'}
          </button>
          <button onClick={() => navigate('/onboarding/checkin')} className="text-mid-grey text-[13px] pt-[16px]">
            I'll add this later
          </button>
        </div>
      </div>
    </div>
  );
}
