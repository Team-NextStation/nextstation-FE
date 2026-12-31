import CalendarIcon from "@/assets/calendar.svg?react";
import { useId, useState } from "react";
import PostDateTimePicker from "./PostDateTimePicker";

interface PostDateTimeFieldProps {
  label: string;
  required?: boolean;
  hideLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
}

export default function PostDateTimeField({ label, required = false, hideLabel = false, value, onChange }: PostDateTimeFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const labelId = useId();
  const valueId = useId();
  const pickerId = useId();

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-4">
      <p id={labelId} className={hideLabel ? "sr-only" : "text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100"}>
        {label}{required ? " *" : " (선택)"}
      </p>
      <div className="flex flex-col gap-1">
        <button
          type="button"
          aria-labelledby={`${labelId} ${valueId}`}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls={isOpen ? pickerId : undefined}
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-gray-40 bg-gray-20 px-2.5 py-2 text-left text-body-01 leading-[1.4] font-regular tracking-[-0.025em] text-gray-70 focus-visible:outline-2 focus-visible:outline-primary-70"
        >
          <span id={valueId}>{value ? value.slice(0, 16).replaceAll("-", ".").replace("T", " ") : "날짜 및 시간 선택"}</span>
          <CalendarIcon className="size-6 shrink-0" aria-hidden="true" />
        </button>
        {!required && (
          <p className="text-body-02 leading-[1.4] tracking-[-0.025em] text-gray-70">
            종료일을 비워 두면 게시가 계속돼요.
          </p>
        )}
      </div>
      {isOpen && (
        <PostDateTimePicker
          id={pickerId}
          label={label}
          value={value}
          allowClear={!required}
          onClose={() => setIsOpen(false)}
          onConfirm={(next) => {
            onChange(next);
            setIsOpen(false);
          }}
        />
      )}
    </div>
  );
}
