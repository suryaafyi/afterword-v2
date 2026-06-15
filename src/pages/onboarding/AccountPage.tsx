import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import imgApple from '../../imports/CreateAccount/c7b6afab5cc0a4ba59e2f6584b1f705f7b34a3b6.png';
import imgGoogle from '../../imports/CreateAccount/749035e7d6e7bf5139179bbf01452444a19d9a26.png';

export default function AccountPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signUp, signIn } = useAuth();
  const isSignIn = location.state?.mode === 'signin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'signup' | 'signin'>(isSignIn ? 'signin' : 'signup');

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    if (mode === 'signup') {
      const { error: err, userId } = await signUp(email, password);
      if (err) { setError(err.message); setLoading(false); return; }
      if (userId) sessionStorage.setItem('onboarding_user_id', userId);
      navigate('/onboarding/about');
    } else {
      const { error: err } = await signIn(email, password);
      if (err) { setError(err.message); setLoading(false); return; }
      navigate('/home');
    }
    setLoading(false);
  };

  const handleOAuth = async (provider: 'google' | 'apple') => {
    setError('');
    setLoading(true);
    const { error: err } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin + '/home' },
    });
    if (err) { setError(err.message); setLoading(false); }
    // On success, Supabase redirects the browser — no further action needed
  };

  return (
    <div className="size-full bg-canvas flex flex-col items-start overflow-hidden relative">
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-mist">
        <div className="bg-deep-blue h-full w-1/4" />
      </div>

      {/* Nav */}
      <div className="h-[76px] w-full shrink-0 flex items-end px-[20px] pt-[52px]">
        <button onClick={() => navigate(-1)} className="w-[24px] h-[24px] flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-[8px] pt-[12px] px-[24px] w-full shrink-0">
        <p className="font-scholar italic text-[32px] text-night leading-normal">
          {mode === 'signup' ? 'Create your account' : 'Sign in'}
        </p>
        <p className="text-mid-grey text-[14px] leading-[1.4]">Everything here is yours alone. Private and permanent.</p>
      </div>

      <div className="h-[28px] shrink-0" />

      {/* Form */}
      <div className="flex flex-col gap-[12px] px-[24px] w-full shrink-0">
        {/* Email */}
        <div className="bg-white h-[56px] rounded-[14px] relative border border-mist flex items-center px-[16px]">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="flex-1 bg-transparent outline-none text-night text-[14px] placeholder:text-mid-grey"
          />
        </div>

        {/* Password */}
        <div className="bg-white h-[56px] rounded-[14px] relative border border-mist flex items-center px-[16px]">
          <input
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="flex-1 bg-transparent outline-none text-night text-[14px] placeholder:text-mid-grey"
          />
          <button onClick={() => setShowPass(!showPass)} className="ml-2 text-mid-grey">
            {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {error && <p className="text-coral text-[13px]">{error}</p>}

        {/* Divider */}
        <div className="flex items-center h-[40px] relative">
          <div className="flex-1 h-px bg-mist" />
          <span className="px-[12px] text-mid-grey text-[12px] bg-canvas">or</span>
          <div className="flex-1 h-px bg-mist" />
        </div>

        {/* Social buttons */}
        <button
          onClick={() => handleOAuth('google')}
          disabled={loading}
          className="h-[52px] rounded-[14px] border border-mist flex items-center gap-[12px] px-[16px] w-full bg-white disabled:opacity-60"
        >
          <img src={imgGoogle} alt="Google" className="w-[20px] h-[20px] object-contain" />
          <span className="flex-1 text-center text-night text-[14px] font-medium">Continue with Google</span>
        </button>

        <button
          onClick={() => handleOAuth('apple')}
          disabled={loading}
          className="h-[52px] rounded-[14px] border border-mist flex items-center gap-[12px] px-[16px] w-full bg-white disabled:opacity-60"
        >
          <img src={imgApple} alt="Apple" className="w-[20px] h-[20px] object-contain" />
          <span className="flex-1 text-center text-night text-[14px] font-medium">Continue with Apple</span>
        </button>
      </div>

      {/* Bottom CTA */}
      <div className="absolute bottom-[34px] left-0 right-0 flex flex-col gap-[12px] items-center px-[24px]">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full h-[56px] bg-night rounded-[28px] text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-60"
        >
          {loading ? <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" /> : 'Continue'}
        </button>
        <button
          onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')}
          className="text-[13px] text-mid-grey"
        >
          {mode === 'signup' ? (
            <>Already have an account? <span className="text-deep-blue font-medium">Sign in</span></>
          ) : (
            <>Don't have an account? <span className="text-deep-blue font-medium">Sign up</span></>
          )}
        </button>
      </div>
    </div>
  );
}
