export type EventStatusVariant = "ONGOING" | "ENDED" | "ANNOUNCED";

interface EventStatusChipProps {
  variant?: EventStatusVariant;
}

const contentMapping: Record<EventStatusVariant, string> = {
  ONGOING: "진행 중",
  ENDED: "종료",
  ANNOUNCED: "당첨자 발표",
};

const variantStyles: Record<EventStatusVariant, string> = {
  ONGOING: `w-[65px] bg-gray-30 text-gray-80 text-body-01 font-semibold leading-[1.4] tracking-[-0.35px]`,
  ENDED: `w-[65px] bg-gray-20 text-gray-70 text-body-01 font-semibold leading-[1.4] tracking-[-0.35px]`,
  ANNOUNCED: `w-[83px] bg-primary-20 text-primary-80 text-body-02 font-semibold leading-normal tracking-[-0.3px]`,
};

export default function EventStatusChip({
  variant = "ONGOING",
}: EventStatusChipProps) {
  return (
    <span
      className={`${variantStyles[variant]} flex h-[30px] items-center justify-center rounded-[15px]`}
    >
      {contentMapping[variant]}
    </span>
  );
}
