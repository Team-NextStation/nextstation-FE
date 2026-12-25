import ArrowDown from "@/assets/arrow-down.svg?react";
import { useEffect, useId, useRef, useState } from "react";

const destinations = [
  { value: "explore", label: "코스 둘러보기" },
  { value: "journal", label: "여행일지 작성" },
] as const;

export type PostAppDestination = (typeof destinations)[number]["value"];

interface PostAppDestinationFieldProps {
  value: PostAppDestination | null;
  onChange: (value: PostAppDestination) => void;
}

export default function PostAppDestinationField({ value, onChange }: PostAppDestinationFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const fieldRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const labelId = useId();
  const valueId = useId();
  const optionsId = useId();
  const selectedLabel = destinations.find((option) => option.value === value)?.label;

  useEffect(() => {
    if (!isOpen) return;
    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !fieldRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [isOpen]);

  return (
    <div
      ref={fieldRef}
      className="flex w-full flex-col gap-4"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          setIsOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <p id={labelId} className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">
        이동할 앱 화면 *
      </p>
      <div className="relative">
        <button
          ref={triggerRef}
          type="button"
          aria-labelledby={`${labelId} ${valueId}`}
          aria-expanded={isOpen}
          aria-controls={isOpen ? optionsId : undefined}
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-[42px] w-full items-center justify-between gap-2 rounded-lg bg-white py-2.5 pr-7 pl-2.5 text-left text-body-01 leading-[1.4] font-regular tracking-[-0.025em] text-gray-100 focus-visible:outline-2 focus-visible:outline-primary-70"
        >
          <span id={valueId}>{selectedLabel ?? "선택"}</span>
          <ArrowDown aria-hidden="true" className="size-5 shrink-0" />
        </button>
        {isOpen && (
          <ul
            id={optionsId}
            aria-labelledby={labelId}
            className="absolute inset-x-0 top-full z-10 mt-2 flex flex-col items-start justify-end gap-3 rounded-lg border border-[var(--color-gray-00,#fff)] bg-white/50 px-5 py-4 shadow-[0_0_28px_0_rgba(118,118,118,0.25)] backdrop-blur-sm"
          >
            {destinations.map(({ value: option, label }) => (
              <li key={option} className="w-full">
                <button
                  type="button"
                  aria-pressed={value === option}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="w-full rounded-sm text-left text-body-01 leading-[1.4] font-semibold tracking-[-0.025em] text-gray-70 focus-visible:outline-2 focus-visible:outline-primary-70"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
