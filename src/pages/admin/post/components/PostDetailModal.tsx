import Close from "@/assets/close.svg?react";
import { useEffect, useId, useRef } from "react";

export interface PostContentSection {
  heading?: string;
  text: string;
}

export interface PostDetailModalProps {
  title: string;
  content: readonly PostContentSection[];
  publishedDate?: string;
  imageUrl?: string;
  imageAlt?: string;
  onClose: () => void;
}

export default function PostDetailModal({
  title,
  content,
  publishedDate,
  imageUrl,
  imageAlt = "",
  onClose,
}: PostDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const scrollArea = scrollAreaRef.current;
    const content = contentRef.current;
    const thumb = thumbRef.current;
    const track = thumb?.parentElement;
    if (!scrollArea || !content || !thumb || !track) return;

    const updateScrollbar = () => {
      const scrollRange = scrollArea.scrollHeight - scrollArea.clientHeight;
      const trackHeight = track.clientHeight;
      const thumbHeight = Math.min(365, Math.max(0, trackHeight - 16));
      thumb.hidden = scrollRange <= 0 || thumbHeight === 0;
      if (thumb.hidden) return;

      const progress = Math.max(0, Math.min(1, scrollArea.scrollTop / scrollRange));
      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translateY(${progress * (trackHeight - thumbHeight)}px)`;
    };

    const resizeObserver = new ResizeObserver(updateScrollbar);
    resizeObserver.observe(scrollArea);
    resizeObserver.observe(content);
    scrollArea.addEventListener("scroll", updateScrollbar, { passive: true });
    updateScrollbar();

    return () => {
      resizeObserver.disconnect();
      scrollArea.removeEventListener("scroll", updateScrollbar);
    };
  }, []);

  function closeModal() {
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      className="m-auto h-[535px] max-h-[calc(100dvh-16px)] w-[340px] max-w-[calc(100%-16px)] overflow-hidden rounded-lg bg-[var(--color-gray-00,#fff)] text-gray-100 shadow-[0_0_28px_0_rgba(118,118,118,0.25)] backdrop:bg-black/30 open:flex open:flex-col"
    >
      <header className="mx-[22px] shrink-0 border-b border-gray-20 pt-5 pb-[18px]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-title-01 leading-[1.4] font-semibold wrap-anywhere tracking-[-0.025em]"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="닫기"
            onClick={closeModal}
            className="-m-3 grid size-12 shrink-0 place-items-center rounded-md focus-visible:outline-2 focus-visible:outline-primary-70"
          >
            <Close aria-hidden="true" className="size-6" />
          </button>
        </div>
        {publishedDate && (
          <p className="mt-2 text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-gray-70">
            {publishedDate}
          </p>
        )}
      </header>

      <div className="relative mt-[18px] min-h-0 max-h-[426px] flex-1">
        <div
          ref={scrollAreaRef}
          role="region"
          aria-label="공지 본문"
          tabIndex={0}
          className="h-full overflow-y-auto overscroll-contain px-[22px] pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div ref={contentRef} className="flex flex-col gap-5">
            {imageUrl && (
              <img src={imageUrl} alt={imageAlt} className="h-auto w-full rounded-md" />
            )}
            <div className="flex w-full flex-col gap-6 text-body-01 leading-[1.4] font-regular wrap-anywhere tracking-[-0.025em] text-gray-80">
              {content.map(({ heading, text }, index) => (
                <div key={index} className="flex flex-col gap-2">
                  {heading && (
                    <h3 className="text-subtitle leading-[1.4] font-semibold text-gray-100">
                      {heading}
                    </h3>
                  )}
                  <p className="whitespace-pre-wrap">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute top-0 right-1.5 bottom-5 w-[3px]">
          <div ref={thumbRef} hidden className="w-full rounded-[2px] bg-[#DDD]" />
        </div>
      </div>
    </dialog>
  );
}
