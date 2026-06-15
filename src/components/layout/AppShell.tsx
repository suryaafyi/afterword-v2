import { Outlet } from 'react-router';

export function AppShell() {
  const appUrl = import.meta.env.VITE_APP_URL || window.location.origin;

  return (
    <div className="w-screen h-screen bg-canvas flex flex-row justify-center items-stretch overflow-hidden">
      {/* Mobile app column */}
      <div className="w-full max-w-[390px] h-full relative overflow-y-auto overflow-x-hidden bg-canvas flex-shrink-0">
        <Outlet />
      </div>

      {/* Desktop sidebar — right of the app column */}
      <div className="hidden lg:flex flex-col justify-center gap-4 pl-10 w-56 flex-shrink-0">
        <p className="font-scholar italic text-2xl text-night leading-none">Afterword</p>
        <p className="text-mid-grey text-sm leading-snug">A gift for the people you love.</p>
        {appUrl && (
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(appUrl)}&size=100x100&bgcolor=FBFBF8`}
            alt="QR code"
            className="w-24 h-24 rounded-lg"
          />
        )}
        <p className="text-mid-grey text-xs">Best experienced on mobile</p>
      </div>
    </div>
  );
}
