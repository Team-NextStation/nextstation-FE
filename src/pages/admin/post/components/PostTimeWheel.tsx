import { useLayoutEffect, useRef } from "react";

const rowHeight = 40;
const hours = Array.from({ length: 12 }, (_, index) => String(index + 1));
const minutes = Array.from({ length: 60 }, (_, index) => String(index).padStart(2, "0"));
const periods = ["AM", "PM"];

interface WheelColumnProps {
  label: string;
  options: readonly string[];
  selected: number;
  onChange: (index: number) => void;
}

function WheelColumn({ label, options, selected, onChange }: WheelColumnProps) {
  const columnRef = useRef<HTMLDivElement>(null);
  const initialIndex = useRef(selected);

  useLayoutEffect(() => {
    const column = columnRef.current;
    if (!column) return;

    column.scrollTop = initialIndex.current * rowHeight;

    function handleWheel(event: WheelEvent) {
      if (!column || event.ctrlKey || event.deltaY === 0) return;
      event.preventDefault();
      const index = Math.round(column.scrollTop / rowHeight);
      const next = Math.max(0, Math.min(options.length - 1, index + Math.sign(event.deltaY)));
      column.scrollTop = next * rowHeight;
    }

    column.addEventListener("wheel", handleWheel, { passive: false });
    return () => column.removeEventListener("wheel", handleWheel);
  }, [options.length]);

  function select(index: number) {
    const next = Math.max(0, Math.min(options.length - 1, index));
    if (columnRef.current) columnRef.current.scrollTop = next * rowHeight;
    onChange(next);
  }

  return (
    <div
      ref={columnRef}
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={options.length - 1}
      aria-valuenow={selected}
      aria-valuetext={options[selected]}
      onKeyDown={(event) => {
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault();
          select(selected + (event.key === "ArrowUp" ? 1 : -1));
        }
      }}
      onScroll={(event) => {
        const index = Math.round(event.currentTarget.scrollTop / rowHeight);
        onChange(Math.max(0, Math.min(options.length - 1, index)));
      }}
      className="h-[200px] min-w-0 touch-pan-y snap-y snap-mandatory overflow-y-auto overscroll-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-primary-70"
    >
      <div className="h-20" />
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          tabIndex={-1}
          onClick={() => select(index)}
          className={`block h-10 w-full snap-center text-center text-title-02 leading-none font-regular tabular-nums ${
            selected === index ? "text-gray-100" : "text-gray-60"
          }`}
        >
          {option}
        </button>
      ))}
      <div className="h-20" />
    </div>
  );
}

interface PostTimeWheelProps {
  hour: number;
  minute: number;
  onChange: (hour: number, minute: number) => void;
}

export default function PostTimeWheel({ hour, minute, onChange }: PostTimeWheelProps) {
  const period = hour >= 12 ? 1 : 0;
  const hourIndex = (hour % 12 || 12) - 1;

  return (
    <div className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-10 -translate-y-1/2 rounded-md bg-gray-20" />
      <div className="relative mx-auto grid max-w-[255px] grid-cols-3 gap-1">
        <WheelColumn label="시" options={hours} selected={hourIndex} onChange={(index) => onChange((index + 1) % 12 + period * 12, minute)} />
        <WheelColumn label="분" options={minutes} selected={minute} onChange={(index) => onChange(hour, index)} />
        <WheelColumn label="오전 또는 오후" options={periods} selected={period} onChange={(index) => onChange(hour % 12 + index * 12, minute)} />
      </div>
    </div>
  );
}
