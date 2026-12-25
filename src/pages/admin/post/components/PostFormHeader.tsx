import { HeaderCloseButton } from "@/components/Header";

interface PostFormHeaderProps {
  title: string;
  onPreview?: () => void;
  onClose: () => void;
}

export default function PostFormHeader({
  title,
  onPreview,
  onClose,
}: PostFormHeaderProps) {
  return (
    <header className="flex h-[50px] w-full shrink-0 items-center justify-between gap-4 px-4">
      <h1 className="text-title-01 leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">
        {title}
      </h1>
      <div className="flex shrink-0 items-center gap-10">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={onPreview}
          disabled={!onPreview}
          className="rounded-sm text-body-01 leading-[1.4] font-semibold tracking-[-0.025em] text-primary-80 focus-visible:outline-2 focus-visible:outline-primary-70"
        >
          미리보기
        </button>
        <HeaderCloseButton onClick={onClose} />
      </div>
    </header>
  );
}
