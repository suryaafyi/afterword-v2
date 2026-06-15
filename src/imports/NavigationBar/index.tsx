import svgPaths from "./svg-9hwavddzav";
type NavigationBarProps = {
  className?: string;
  activeTab?: "Home" | "Legacy" | "Vault" | "People";
};

export default function NavigationBar({ className, activeTab = "Home" }: NavigationBarProps) {
  return (
    <div className={className || "h-[76px] relative w-[390px]"}>
      <div className="absolute bg-[#111] content-stretch flex h-[68px] items-center justify-between left-0 px-[32px] rounded-[20px] top-[8px] w-[390px]" data-name="Bar">
        <div className={`relative shrink-0 size-[24px] ${["Legacy", "Vault", "People"].includes(activeTab) ? "opacity-50" : ""}`} data-name="home">
          <div className="absolute left-0 size-[24px] top-0" data-name="home-icon">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="home-icon">
                <path d={svgPaths.p6c50f80} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </g>
            </svg>
          </div>
        </div>
        <div className={`relative shrink-0 size-[24px] ${activeTab === "Legacy" ? "" : "opacity-50"}`} data-name="legacy">
          <div className="absolute left-0 size-[24px] top-0" data-name="legacy-icon">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="legacy-icon">
                <path d={svgPaths.p321de400} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </div>
        <div className="relative shrink-0 size-[48px]" data-name="center-placeholder" />
        <div className={`relative shrink-0 size-[24px] ${activeTab === "Vault" ? "" : "opacity-50"}`} data-name="vault">
          <div className="absolute left-0 size-[24px] top-0" data-name="vault-icon">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="vault-icon">
                <path d={svgPaths.p26c0200} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </g>
            </svg>
          </div>
        </div>
        <div className={`relative shrink-0 size-[24px] ${activeTab === "People" ? "" : "opacity-50"}`} data-name="people">
          <div className="absolute left-0 size-[24px] top-0" data-name="people-icon">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="people-icon">
                <path d={svgPaths.p39af1700} id="Vector" stroke="var(--stroke-0, #FBFBF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#e1e5ac] left-[171px] rounded-[24px] size-[48px] top-[-6px]" data-name="Center Button">
        <div className="absolute left-[13px] size-[22px] top-[13px]" data-name="plus-icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
            <g id="plus-icon">
              <path d="M11 3V19" id="Vector" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2.2" />
              <path d="M3 11H19" id="Vector_2" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeWidth="2.2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}