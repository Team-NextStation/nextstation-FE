import { useState, type ReactNode } from "react";
import ArrowDown from "@/assets/arrow-down.svg?react";

type Option = {
  label: string;
  value: string;
};

type DropdownProps = {
  options: Option[];
  value: string;
  onSelect?: (value: string) => void;
  placeholder?: string;
  trigger?: ReactNode;
};

export default function Dropdown({
  options,
  value,
  onSelect,
  placeholder,
  trigger,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption =
    options.find((option) => option.value === value) ?? null;

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const handleSelect = (option: Option) => {
    setIsOpen(false);
    if (onSelect) onSelect(option.value);
  };

  return (
    <div className="relative text-body-01">
      <button
        type="button"
        aria-label={trigger ? "메뉴 열기" : undefined}
        className={
          trigger
            ? "flex size-6 items-center justify-center outline-none"
            : "inline-flex items-end px-5 py-2 gap-3 rounded-lg border border-white bg-white/50 focus:outline-none"
        }
        onClick={toggleDropdown}
      >
        {trigger ?? (
          <>
            <span
              className={
                "text-gray-70 text-body-01 font-semibold leading-[1.4] tracking-[-0.35px]"
              }
            >
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ArrowDown
              className={`flex w-5 h-5 items-center justify-center ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </>
        )}
      </button>
      {isOpen && (
        <ul
          className={`absolute top-full ${
            trigger ? "right-0 z-20" : "left-0 z-10"
          } flex flex-col mt-2 w-[108px] px-5 py-4 gap-3 rounded-lg border border-white bg-white/50 backdrop-blur-md shadow-[0_0_28px_0_rgba(118,118,118,0.25)]`}
        >
          {options.map((option) => (
            <li
              key={option.value}
              onClick={() => handleSelect(option)}
              className={`${
                option.value === "delete" ? "text-primary-80" : "text-gray-70"
              } text-body-01 font-semibold leading-[1.4] tracking-[-0.35px]`}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
