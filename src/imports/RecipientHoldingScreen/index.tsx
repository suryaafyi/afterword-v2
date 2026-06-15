export default function RecipientHoldingScreen() {
  return (
    <div className="[word-break:break-word] bg-[#111] overflow-clip relative rounded-[20px] size-full text-center" data-name="Recipient Holding Screen">
      <p className="-translate-x-1/2 absolute font-['Scholar:Italic',sans-serif] italic leading-[1.3] left-[195px] text-[18px] text-[rgba(251,251,248,0.35)] top-[56px] whitespace-nowrap">Afterword</p>
      <p className="-translate-x-1/2 absolute font-['Scholar:Italic',sans-serif] italic leading-[1.2] left-[195px] text-[32px] text-[rgba(251,251,248,0.2)] top-[361px] whitespace-nowrap">{`&`}</p>
      <p className="-translate-x-1/2 absolute font-['Scholar:Italic',sans-serif] italic leading-[0] left-[195px] text-[#fbfbf8] text-[24px] top-[421px] w-[280px]">
        <span className="leading-[1.3] text-[#4a6fa5]">Surya</span>
        <span className="leading-[1.3]">{` has something waiting for you.`}</span>
      </p>
      <p className="-translate-x-1/2 absolute font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] left-[195px] not-italic text-[13px] text-[rgba(251,251,248,0.3)] top-[766px] whitespace-nowrap">{`You'll know when it's time.`}</p>
    </div>
  );
}