import CTAButton from "@/components/CTAButton";
import { HeaderCloseButton } from "@/components/Header";
import { useEffect, useId, useRef, useState } from "react";
import PostCalendar from "./PostCalendar";
import PostTimeWheel from "./PostTimeWheel";

interface PostDateTimePickerProps {
  id: string;
  label: string;
  value: string;
  allowClear: boolean;
  onConfirm: (value: string) => void;
  onClose: () => void;
}

function twoDigits(value: number) {
  return String(value).padStart(2, "0");
}

export default function PostDateTimePicker({
  id,
  label,
  value,
  allowClear,
  onConfirm,
  onClose,
}: PostDateTimePickerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [draftDate, setDraftDate] = useState(() => value ? new Date(value) : new Date());
  const [time, setTime] = useState(() => ({ hour: draftDate.getHours(), minute: draftDate.getMinutes() }));
  const [choosingTime, setChoosingTime] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  function close() {
    dialogRef.current?.close();
    onClose();
  }

  function confirm(next: string) {
    dialogRef.current?.close();
    onConfirm(next);
  }

  const date = `${draftDate.getFullYear()}-${twoDigits(draftDate.getMonth() + 1)}-${twoDigits(draftDate.getDate())}`;

  return (
    <dialog
      id={id}
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      className="fixed inset-x-0 top-auto bottom-0 mx-auto max-h-[calc(100dvh-16px)] w-full max-w-[430px] overflow-y-auto overscroll-contain rounded-t-[28px] bg-white text-gray-100 backdrop:bg-black/30"
    >
      <div className="flex flex-col gap-4 px-4 pt-6 pb-[calc(var(--safe-bottom)+24px)]">
        <header className="flex items-center justify-between gap-3 px-2">
          <h2 id={titleId} className="text-title-01 leading-[1.4] font-semibold tracking-[-0.025em]">
            {label}
          </h2>
          <HeaderCloseButton onClick={close} />
        </header>

        {choosingTime ? (
          <div className="flex min-h-[328px] flex-col justify-center gap-5">
            <div className="flex items-center justify-between gap-3 px-2">
              <h3 className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em]">시간</h3>
              <button
                type="button"
                aria-label={`선택한 날짜 ${date}, 날짜 다시 선택`}
                onClick={() => setChoosingTime(false)}
                className="rounded-full bg-secondary-20 px-4 py-2 text-body-01 font-semibold text-primary-80 focus-visible:outline-2 focus-visible:outline-primary-70"
              >
                {date.replaceAll("-", ".")}
              </button>
            </div>
            <PostTimeWheel hour={time.hour} minute={time.minute} onChange={(hour, minute) => setTime({ hour, minute })} />
          </div>
        ) : (
          <PostCalendar
            value={draftDate}
            onSelect={(selected) => {
              setDraftDate(selected);
              setChoosingTime(true);
            }}
          />
        )}

        <div className="flex flex-col items-center gap-2">
          <CTAButton
            disabled={!choosingTime}
            style={{ width: "100%", height: 60 }}
            onClick={() => confirm(`${date}T${twoDigits(time.hour)}:${twoDigits(time.minute)}`)}
          >
            선택 완료
          </CTAButton>
          {allowClear && value && (
            <button type="button" onClick={() => confirm("")} className="rounded-sm px-3 py-2 text-body-01 text-primary-80 focus-visible:outline-2 focus-visible:outline-primary-70">
              종료 일시 지우기
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
