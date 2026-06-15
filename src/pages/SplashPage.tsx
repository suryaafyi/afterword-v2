import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export default function SplashPage() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (session) {
      navigate('/home', { replace: true });
    } else {
      const t = setTimeout(() => navigate('/welcome', { replace: true }), 500);
      return () => clearTimeout(t);
    }
  }, [session, loading, navigate]);

  return (
    <div className="size-full bg-night flex flex-col items-center justify-center text-center">
      <p className="font-scholar italic text-[56px] text-canvas leading-none">Afterword</p>
      <p className="text-canvas/50 text-[15px] mt-3">A gift for the people you love</p>

      <button
        onClick={() => navigate('/welcome')}
        className="fixed bottom-[34px] left-[24px] right-[24px] h-14 bg-canvas text-night rounded-full text-base font-medium"
      >
        Begin
      </button>
    </div>
  );
}
