import Warning from "@/assets/warning.svg?react";
import { HeaderCloseButton } from "@/components/Header";
import ModalButton from "@/components/ModalButton";
import { useEffect, useId, useRef } from "react";

interface PostDiscardModalProps {
  onStay: () => void;
  onLeave: () => void;
}

export default function PostDiscardModal({ onStay, onLeave }: PostDiscardModalProps) {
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
        finish(onStay);
      }}
      className="m-auto max-h-[calc(100dvh-16px)] w-[340px] max-w-[calc(100%-16px)] overflow-y-auto rounded-lg bg-white text-gray-100 backdrop:bg-black/30"
    >
      <div className="relative flex flex-col items-center gap-4 px-4 pt-8 pb-6">
        <div className="absolute top-4 right-4">
          <HeaderCloseButton onClick={() => finish(onStay)} />
        </div>
        <Warning aria-hidden="true" className="size-12" />
        <h2 id={titleId} className="text-center text-title-02 leading-[1.4] font-semibold tracking-[-0.025em]">
          작성을 그만둘까요?
        </h2>
        <p id={descriptionId} className="text-center text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-gray-60">
          나가면 작성한 내용이 사라져요.
        </p>
        <div className="flex w-full gap-2">
          <ModalButton variant="secondary" className="min-w-0 flex-1 focus-visible:ring-2 focus-visible:ring-primary-70" onClick={() => finish(onLeave)}>
            나가기
          </ModalButton>
          <ModalButton className="min-w-0 flex-1 focus-visible:ring-2 focus-visible:ring-primary-70" onClick={() => finish(onStay)}>
            계속하기
          </ModalButton>
        </div>
      </div>
    </dialog>
  );
}
