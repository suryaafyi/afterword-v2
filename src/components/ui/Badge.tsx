interface BadgeProps {
  label: string;
  bg?: string;
  textColor?: string;
}

export function Badge({ label, bg = 'bg-deep-blue', textColor = 'text-canvas' }: BadgeProps) {
  return (
    <span className={`${bg} ${textColor} text-[10px] leading-[1.3] px-[10px] py-[6px] rounded-[6px] whitespace-nowrap`}>
      {label}
    </span>
  );
}
