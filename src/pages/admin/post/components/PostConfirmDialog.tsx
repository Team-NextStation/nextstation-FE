import Warning from "@/assets/warning.svg?react";
import { HeaderCloseButton } from "@/components/Header";
import ModalButton from "@/components/ModalButton";
import { useEffect, useId, useRef } from "react";

interface PostConfirmDialogProps {
  title: string;
  description: string;
  secondaryLabel: string;
  primaryLabel: string;
  onSecondary: () => void;
  onPrimary: () => void;
  onDismiss: () => void;
  showClose?: boolean;
}

export default function PostConfirmDialog({
  title,
  description,
  secondaryLabel,
  primaryLabel,
  onSecondary,
  onPrimary,
  onDismiss,
  showClose = false,
}: PostConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  function finish(action: () => void) {
    dialogRef.current?.close();
    action();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        finish(onDismiss);
      }}
      className="m-auto max-h-[calc(100dvh-16px)] w-[340px] max-w-[calc(100%-16px)] overflow-y-auto rounded-lg bg-white text-gray-100 backdrop:bg-black/30"
    >
      <div className="relative flex flex-col items-center gap-4 px-4 pt-8 pb-6">
        {showClose && (
          <div className="absolute top-4 right-4">
            <HeaderCloseButton onClick={() => finish(onDismiss)} />
          </div>
        )}
        <Warning aria-hidden="true" className="size-12" />
        <h2 id={titleId} className="text-center text-title-02 leading-[1.4] font-semibold tracking-[-0.025em]">
          {title}
        </h2>
        <p id={descriptionId} className="text-center text-body-02 leading-[1.4] font-regular tracking-[-0.025em] whitespace-pre-line text-gray-60">
          {description}
        </p>
        <div className="flex w-full gap-2">
          <ModalButton variant="secondary" className="min-w-0 flex-1 focus-visible:ring-2 focus-visible:ring-primary-70" onClick={() => finish(onSecondary)}>
            {secondaryLabel}
          </ModalButton>
          <ModalButton className="min-w-0 flex-1 focus-visible:ring-2 focus-visible:ring-primary-70" onClick={() => finish(onPrimary)}>
            {primaryLabel}
          </ModalButton>
        </div>
      </div>
    </dialog>
  );
}
