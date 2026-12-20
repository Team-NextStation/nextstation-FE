import { useId } from "react";

interface PostPopupFieldProps {
  checked: boolean;
  enabledDescription: string;
  onChange: (checked: boolean) => void;
}

export default function PostPopupField({ checked, enabledDescription, onChange }: PostPopupFieldProps) {
  const labelId = useId();
  const descriptionId = useId();

  return (
    <div className="flex min-h-14 w-full max-w-[360px] items-center justify-between gap-4 rounded-lg bg-white px-4 py-1.5">
      <div className="flex flex-col gap-1">
        <p id={labelId} className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">
          홈 팝업 노출
        </p>
        <p id={descriptionId} className="text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-gray-70">
          {checked ? enabledDescription : "소식 게시판에만 공개"}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        onClick={() => onChange(!checked)}
        className="group flex h-7 w-12 shrink-0 items-center rounded-[15px] bg-gray-40 p-[3px] aria-checked:bg-[#FF957C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-70"
      >
        <span aria-hidden="true" className="size-[22px] rounded-[11px] bg-white group-aria-checked:translate-x-5" />
      </button>
    </div>
  );
}
