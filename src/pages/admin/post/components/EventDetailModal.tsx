import Close from "@/assets/close.svg?react";
import { useEffect, useRef } from "react";

interface EventDetailModalProps {
  eventId?: string | number;
  imageUrl: string;
  imageAlt: string;
  onClose: () => void;
}

export default function EventDetailModal({
  eventId,
  imageUrl,
  imageAlt,
  onClose,
}: EventDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const storageKey = eventId === undefined ? null : `event-modal-hidden:${eventId}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    try {
      if (storageKey && localStorage.getItem(storageKey) === new Date().toDateString()) return;
    } catch {
      // 저장소를 사용할 수 없으면 이벤트를 표시한다.
    }

    dialog?.showModal();
    return () => dialog?.close();
  }, [storageKey]);

  function closeModal() {
    dialogRef.current?.close();
    onClose();
  }

  function hideForToday() {
    try {
      if (storageKey) localStorage.setItem(storageKey, new Date().toDateString());
    } catch {
      // 저장에 실패해도 현재 모달은 닫을 수 있다.
    }
    closeModal();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="이벤트 안내"
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      className="m-auto max-h-[calc(100dvh-16px)] w-[340px] max-w-[calc(100%-16px)] overflow-y-auto overscroll-contain bg-transparent backdrop:bg-black/65"
    >
      <div className="relative aspect-[5/7] overflow-hidden rounded-lg bg-white">
        <img src={imageUrl} alt={imageAlt} className="size-full object-contain" />
        <button
          type="button"
          aria-label="닫기"
          onClick={closeModal}
          className="absolute top-1.5 right-2 grid size-12 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-primary-70"
        >
          <span className="grid size-8 place-items-center rounded-full bg-[#FFFFFFF5] shadow-sm">
            <Close aria-hidden="true" className="size-[23px]" />
          </span>
        </button>
      </div>

      <div className="flex h-[60px] items-center pl-2">
        <label className="flex cursor-pointer items-center gap-[6px] text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-white">
          <input
            type="checkbox"
            onChange={hideForToday}
            className="size-5 shrink-0 cursor-pointer appearance-none rounded-sm border border-primary-50 checked:bg-primary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          />
          오늘 하루 보지 않기
        </label>
      </div>
    </dialog>
  );
}
