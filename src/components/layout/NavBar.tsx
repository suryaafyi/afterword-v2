import { useLocation, useNavigate } from 'react-router';
import svgPaths from '../../imports/NavigationBar/svg-9hwavddzav';

interface NavBarProps {
  onPlusClick: () => void;
}

const HIDDEN_ON = ['/legacy/', '/people/', '/legacy/interview', '/legacy/capsule/new', '/legacy/memories/new', '/vault/'];

export function NavBar({ onPlusClick }: NavBarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  if (HIDDEN_ON.some((p) => location.pathname.startsWith(p))) return null;

  const active = (prefix: string) => location.pathname.startsWith(prefix);

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 h-[76px] w-full max-w-[390px] z-40">
      {/* Bar */}
      <div className="absolute bg-night flex h-[68px] items-center justify-between left-0 px-[32px] rounded-t-[20px] rounded-b-none top-[8px] w-full">
        {/* Home */}
        <button onClick={() => navigate('/home')} className={`relative shrink-0 size-[24px] ${!active('/home') ? 'opacity-50' : ''}`}>
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 24 24">
            <path d={svgPaths.p6c50f80} stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </button>

        {/* Legacy */}
        <button onClick={() => navigate('/legacy')} className={`relative shrink-0 size-[24px] ${!active('/legacy') ? 'opacity-50' : ''}`}>
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 24 24">
            <path d={svgPaths.p321de400} stroke="#FBFBF8" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </button>

        {/* Center placeholder (button floats above) */}
        <div className="relative shrink-0 size-[48px]" />

        {/* Vault */}
        <button onClick={() => navigate('/vault')} className={`relative shrink-0 size-[24px] ${!active('/vault') ? 'opacity-50' : ''}`}>
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 24 24">
            <path d={svgPaths.p26c0200} stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </button>

        {/* People */}
        <button onClick={() => navigate('/people')} className={`relative shrink-0 size-[24px] ${!active('/people') ? 'opacity-50' : ''}`}>
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 24 24">
            <path d={svgPaths.p39af1700} stroke="#FBFBF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      {/* Center + button — floats above the bar */}
      <button
        onClick={onPlusClick}
        className="absolute bg-pear rounded-[24px] size-[48px] left-[171px] top-[-6px] flex items-center justify-center"
        aria-label="Quick add"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 3V19" stroke="#111111" strokeLinecap="round" strokeWidth="2.2" />
          <path d="M3 11H19" stroke="#111111" strokeLinecap="round" strokeWidth="2.2" />
        </svg>
      </button>
    </div>
  );
}
