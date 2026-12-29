import CloseIcon from "@/assets/close.svg?react";

interface EventImageModalProps {
  imageSrc?: string;
  onClose: () => void;
}

export default function EventImageModal({
  imageSrc,
  onClose,
}: EventImageModalProps) {
  return (
    // 모달 외부 영역
    <div
      role="presentation"
      className="fixed inset-0 z-99 flex w-full h-full items-center justify-center bg-black/90"
    >
      {/* 모달 영역 */}
      <section
        role="dialog"
        className="flex flex-col relative w-full max-w-(--app-max-width) h-full items-center justify-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="absolute right-2.5 top-[calc(var(--safe-top)+12px)] flex size-9 items-center justify-center rounded-full bg-white"
        >
          <CloseIcon className="size-6" />
        </button>
        <img
          src={imageSrc}
          alt="이벤트 포스터"
          className="w-full max-h-full object-contain"
        />
      </section>
    </div>
  );
}
