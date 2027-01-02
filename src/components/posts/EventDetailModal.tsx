import Close from "@/assets/close.svg?react";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface EventDetailModalProps {
  imageUrl?: string | null;
  imageAlt: string;
  content?: ReactNode;
  action?: ReactNode;
  onClose: () => void;
  onHideToday?: () => Promise<void>;
}

export default function EventDetailModal({
  imageUrl,
  imageAlt,
  content,
  action,
  onClose,
  onHideToday,
}: EventDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isHiding, setIsHiding] = useState(false);
  const [hideFailed, setHideFailed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  function closeModal() {
    dialogRef.current?.close();
    onClose();
  }

  async function hideForToday() {
    setIsHiding(true);
    setHideFailed(false);
    try {
      await onHideToday?.();
      closeModal();
    } catch {
      setHideFailed(true);
      setIsHiding(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={imageAlt}
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      className="m-auto max-h-[calc(100dvh-16px)] w-[340px] max-w-[calc(100%-16px)] overflow-y-auto overscroll-contain bg-transparent backdrop:bg-black/65"
    >
      <div className="relative overflow-hidden rounded-lg bg-white">
        {imageUrl ? (
          <img src={imageUrl} alt={imageAlt} className="aspect-[5/7] w-full object-contain" />
        ) : (
          <div className="flex flex-col gap-3 px-5 pt-12 pb-5">
            <h2 className="text-title-02 font-semibold">{imageAlt}</h2>
            {content}
          </div>
        )}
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

      {action && <div className="pt-2">{action}</div>}
      <div className="flex min-h-[60px] flex-col justify-center gap-1 px-2 py-2">
        <label className="flex cursor-pointer items-center gap-[6px] text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-white">
          <input
            type="checkbox"
            checked={isHiding}
            disabled={isHiding}
            onChange={() => void hideForToday()}
            className="size-5 shrink-0 cursor-pointer appearance-none rounded-sm border border-primary-50 checked:bg-primary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          />
          오늘 하루 보지 않기
        </label>
        {hideFailed && <p role="alert" className="text-body-02 text-white">숨김 설정을 저장하지 못했어요. 다시 시도해주세요.</p>}
      </div>
    </dialog>
  );
}
