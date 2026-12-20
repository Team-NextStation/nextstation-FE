import EditPen from "@/assets/edit-pen.svg?react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

export default function NameEditInput({
  value,
  onChange,
  disabled = false,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const [prevDisabled, setPrevDisabled] = useState(disabled);
  const inputRef = useRef<HTMLInputElement>(null);

  function beginEditing() {
    const input = inputRef.current;
    if (disabled || isEditing || !input) return;

    if (document.activeElement === input) input.blur();
    // Make the input editable before focusing it within the tap handler on iOS.
    flushSync(() => {
      setPlaceholder(value);
      setIsEditing(true);
    });
    input.focus();
    input.select();
  }

  function handleEditToggle() {
    if (disabled) return;
    if (isEditing) {
      setIsEditing(false);
      inputRef.current?.blur();
      return;
    }
    beginEditing();
  }

  if (disabled !== prevDisabled) {
    setPrevDisabled(disabled);
    if (disabled) setIsEditing(false);
  }

  return (
    <div
      className={`flex relative items-center rounded-lg p-2.5 bg-white border border-gray-40 font-semibold placeholder:text-gray-50 ${className} `}
    >
      <input
        className="w-full text-center pr-8 outline-none text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] placeholder:text-gray-50 caret-primary-50"
        readOnly={!isEditing || disabled}
        disabled={disabled}
        ref={inputRef}
        value={value}
        placeholder={placeholder}
        onClick={beginEditing}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") setIsEditing(false);
        }}
      />
      <button
        type="button"
        aria-label={isEditing ? "제목 편집 완료" : "제목 편집"}
        disabled={disabled}
        className={`absolute right-3 ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
        onClick={handleEditToggle}
      >
        <EditPen aria-hidden="true" className="w-6 h-6 text-gray-70" />
      </button>
    </div>
  );
}
