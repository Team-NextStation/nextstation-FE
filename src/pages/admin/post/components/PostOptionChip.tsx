interface PostOptionChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  className?: string;
}

export default function PostOptionChip({ label, selected, onClick, className = "" }: PostOptionChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex h-9 min-w-14 items-center justify-center gap-1 rounded-lg border px-4 py-2 text-center text-body-01 leading-[1.4] tracking-[-0.025em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-70 ${
        selected
          ? "border-transparent bg-primary-50 font-semibold text-primary-80"
          : "border-gray-50 font-regular text-gray-70"
      } ${className}`}
    >
      {label}
    </button>
  );
}
