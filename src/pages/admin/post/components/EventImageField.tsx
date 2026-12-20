import PlusIcon from "@/assets/photoPlus.svg?react";
import { useId, useRef } from "react";

interface EventImageFieldProps {
  imageUrl?: string;
  onChange: (file: File | null) => void;
}

const actionClassName = "flex h-9 items-center justify-center gap-2.5 rounded-[18px] border border-gray-40 bg-white py-2 text-body-01 leading-[1.4] font-regular tracking-[-0.025em] focus-visible:outline-2 focus-visible:outline-primary-70";

export default function EventImageField({ imageUrl, onChange }: EventImageFieldProps) {
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const openFilePicker = () => inputRef.current?.click();

  return (
    <section aria-labelledby={titleId} className="flex w-full max-w-[360px] flex-col gap-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id={titleId} className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">
            이벤트 이미지 *
          </h2>
          <p className="text-right text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-gray-70">
            5:7 권장 · 1080 × 1512 px
          </p>
        </div>
        <p className="text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-gray-70">
          오른쪽 위는 닫기 버튼이 가려요.
        </p>
      </div>

      {imageUrl ? (
        <div className="flex items-center gap-5">
          <img
            src={imageUrl}
            alt="선택한 이벤트 이미지"
            className="h-[168px] w-[120px] shrink-0 rounded-lg object-cover"
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={openFilePicker} className={`${actionClassName} w-[104px] text-gray-70`}>
              이미지 교체
            </button>
            <button type="button" onClick={() => onChange(null)} className={`${actionClassName} w-16 text-primary-80`}>
              삭제
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={openFilePicker}
          className="flex w-fit items-center gap-4 rounded-lg text-left text-body-01 leading-[1.4] font-regular tracking-[-0.025em] text-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-70"
        >
          <span className="relative grid h-[168px] w-[120px] shrink-0 place-items-center rounded-lg bg-secondary-10">
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-secondary-40" viewBox="0 0 120 168" fill="none">
              <rect x="0.5" y="0.5" width="119" height="167" rx="19.5" stroke="currentColor" strokeDasharray="2 2" />
            </svg>
            <PlusIcon aria-hidden="true" className="size-[15px]" />
          </span>
          이미지 1장 업로드
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (file) onChange(file);
        }}
      />
    </section>
  );
}
