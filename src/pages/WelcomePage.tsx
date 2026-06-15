import { useNavigate } from 'react-router';
import svgPaths from '../imports/Welcome-1/svg-rpticeyfp7';

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="size-full bg-[#4A6FA5] flex flex-col items-start justify-between">
      {/* Status bar */}
      <div className="fake-status-bar flex h-[47px] items-start justify-center w-full shrink-0">
        <div className="flex-1 h-full flex items-end justify-start px-[42px] py-[12px]">
          <span className="text-white text-[17px] font-semibold tracking-[-0.5px] leading-[14px]">9:41</span>
        </div>
        <div className="w-[160px] h-full shrink-0" />
        <div className="flex-1 h-full flex items-end justify-end gap-[8px] px-[28px] py-[12px]">
          <div className="h-[14px] w-[18px] relative shrink-0">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 12.5">
              <path d={svgPaths.p32b81f0} fill="white" />
              <path d={svgPaths.pa041880} fill="white" />
              <path d={svgPaths.p29615c00} fill="white" />
              <path d={svgPaths.pdcf4a00} fill="white" />
            </svg>
          </div>
          <div className="h-[14px] w-[27px] relative shrink-0">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 14">
              <path d={svgPaths.p380fe600} fill="white" opacity="0.3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-1 flex-col items-center justify-center w-full min-h-0">
        <div className="flex flex-col items-center pt-[80px] w-full">
          <div className="flex flex-col gap-[12px] items-center px-[40px] w-full text-center">
            <p className="font-scholar italic text-[48px] text-canvas leading-[1.1] w-full">
              Leave them everything.
            </p>
            <p className="text-canvas/50 text-[16px] leading-[1.5] w-full">
              Your stories, your wisdom, your voice, preserved forever for the people who matter most.
            </p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="w-full shrink-0">
        <div className="flex flex-col gap-[16px] items-stretch pb-[60px] px-[24px]">
          <button
            onClick={() => navigate('/onboarding/recipients')}
            className="h-[56px] bg-night rounded-[28px] flex items-center justify-center text-canvas text-[15px] font-medium"
          >
            Begin Your Legacy
          </button>
          <button
            onClick={() => navigate('/onboarding/account', { state: { mode: 'signin' } })}
            className="h-[56px] rounded-[28px] border border-canvas/50 flex items-center justify-center text-canvas text-[14px]"
          >
            I have an account
          </button>
        </div>
      </div>
    </div>
  );
}
