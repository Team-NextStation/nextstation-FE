import { useId } from "react";
import type { ReactNode } from "react";

interface PostTitleFieldProps {
  label: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  labelActions?: ReactNode;
  type?: "text" | "url";
  errorMessage?: string;
  onBlur?: () => void;
  value: string;
  onChange: (value: string) => void;
}

export default function PostTitleField({
  label,
  name = "title",
  placeholder = "제목을 입력하세요",
  required = true,
  labelActions,
  type = "text",
  errorMessage,
  onBlur,
  value,
  onChange,
}: PostTitleFieldProps) {
  const inputId = useId();

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100"
        >
          {label}{required && <span aria-hidden="true"> *</span>}
        </label>
        {labelActions}
      </div>
      <div className="flex flex-col gap-1">
        <input
          id={inputId}
          name={name}
          type={type}
          required={required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={errorMessage ? `${inputId}-error` : undefined}
          placeholder={placeholder}
          className="h-[42px] w-full rounded-lg bg-white p-2.5 text-body-01 leading-[1.4] tracking-[-0.025em] text-gray-100 placeholder:text-gray-60 focus-visible:outline-2 focus-visible:outline-primary-70"
        />
        {errorMessage && (
          <p id={`${inputId}-error`} role="alert" className="text-body-02 leading-[1.4] tracking-[-0.025em] text-primary-80">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}
