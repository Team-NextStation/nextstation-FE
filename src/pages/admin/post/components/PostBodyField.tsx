import { useId } from "react";

interface PostBodyFieldProps {
  label: string;
  name: string;
  value: string;
  placeholder: string;
  description?: string;
  height?: number;
  onBlur?: () => void;
  onChange: (value: string) => void;
}

export default function PostBodyField({ label, name, value, placeholder, description, height = 78, onBlur, onChange }: PostBodyFieldProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-4">
      <label htmlFor={id} className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">
        {label} <span aria-hidden="true">*</span>
      </label>
      <div className="flex flex-col gap-2">
        <textarea
          id={id}
          name={name}
          required
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-describedby={description ? `${id}-description` : undefined}
          style={{ height }}
          className="w-full resize-none rounded-lg bg-white p-4 text-body-01 leading-[1.4] tracking-[-0.025em] text-gray-100 placeholder:text-gray-60 focus-visible:outline-2 focus-visible:outline-primary-70"
        />
        {description && (
          <p id={`${id}-description`} className="text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-gray-70">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
