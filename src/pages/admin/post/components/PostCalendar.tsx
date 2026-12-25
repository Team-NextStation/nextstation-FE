import Previous from "@/assets/arrow-prev(gray).svg?react";
import Next from "@/assets/arrow-next(gray).svg?react";
import { useState } from "react";

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

interface PostCalendarProps {
  value: Date;
  onSelect: (date: Date) => void;
}

export default function PostCalendar({ value, onSelect }: PostCalendarProps) {
  const [month, setMonth] = useState(value);
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-2">
        <button
          type="button"
          aria-label="이전 달"
          onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
          className="grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-primary-70"
        >
          <Previous aria-hidden="true" className="size-6" />
        </button>
        <h3 aria-live="polite" className="text-center text-title-02 leading-[1.4] font-semibold tracking-[-0.025em]">
          {year}년 {monthIndex + 1}월
        </h3>
        <button
          type="button"
          aria-label="다음 달"
          onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
          className="grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-primary-70"
        >
          <Next aria-hidden="true" className="size-6" />
        </button>
      </div>
      <div className="grid grid-cols-7 justify-items-center gap-y-1" lang="ko">
        {weekdays.map((weekday) => (
          <span key={weekday} className="grid h-8 place-items-center text-center text-body-02 leading-none font-semibold tracking-[-0.025em] text-gray-70">
            {weekday}
          </span>
        ))}
        {Array.from({ length: 42 }, (_, index) => {
          const day = index - firstWeekday + 1;
          if (day < 1 || day > daysInMonth) return <span key={index} className="h-9" />;

          const selected = year === value.getFullYear() && monthIndex === value.getMonth() && day === value.getDate();
          return (
            <button
              key={index}
              type="button"
              aria-label={`${year}년 ${monthIndex + 1}월 ${day}일`}
              aria-pressed={selected}
              onClick={() => onSelect(new Date(year, monthIndex, day))}
              className={`grid size-9 max-w-full place-items-center rounded-full text-center text-body-01 leading-[1.4] tracking-[-0.025em] focus-visible:outline-2 focus-visible:outline-primary-70 ${
                selected ? "bg-secondary-20 font-semibold text-primary-80" : "font-regular text-gray-100"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
