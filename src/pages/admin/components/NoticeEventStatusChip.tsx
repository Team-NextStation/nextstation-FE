export type StatusChipVariant = "SCHEDULED" | "ACTIVE" | "ENDED";
export type SizeVariant = "small" | "large";

interface StatusChipProps {
  variant?: StatusChipVariant;
  size?: SizeVariant;
}

const contentMapping: Record<StatusChipVariant, string> = {
  SCHEDULED: "게시 예정",
  ACTIVE: "게시 중",
  ENDED: "게시 종료",
};

const variantStyles: Record<StatusChipVariant, string> = {
  SCHEDULED: `bg-[#E7F0FF] text-[#2859AA]`,
  ACTIVE: `bg-[#E2F5E8] text-[#176A40]`,
  ENDED: `bg-[#E9EAED] text-[#50555F]`,
};

const sizeStyles: Record<SizeVariant, string> = {
  small: `px-2 py-1 leading-normal tracking-[-0.25px] text-caption w-fit`,
  large: `w-[65px] py-[5px] leading-[1.4] tracking-[-0.35px] text-body-01 font-semibold`,
};

export default function NoticeEventStatusChip({
  variant = "SCHEDULED",
  size = "small",
}: StatusChipProps) {
  return (
    <span
      className={`${variantStyles[variant]} ${sizeStyles[size]} flex rounded-lg items-center justify-center`}
    >
      {contentMapping[variant]}
    </span>
  );
}
