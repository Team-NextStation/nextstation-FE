import ArrowIcon from "@/assets/arrow-next(mypage).svg?react";
import NewDotIcon from "@/assets/new-dot.svg?react";

interface NewsPreviewCardProps {
  isNew: boolean;
}

export default function NewsPreveiwCard({ isNew }: NewsPreviewCardProps) {
  return (
    <div className="flex w-full max-w-[363px] h-[90px] px-3 pt-4.5 pb-5.5 bg-white rounded-lg items-center justify-between">
      <div className="flex flex-col min-w-0 gap-2.5">
        <div className="flex gap-2">
          <span
            className={`${
              isNew ? "font-semibold" : ""
            } items-center justify-center text-subtitle leading-[1.4] tracking-[-0.4px] text-gray-100 truncate`}
          >
            [이벤트] 구글 플레이 출시 기념
          </span>
          {isNew && (
            <div className="flex pt-1 shrink-0">
              <NewDotIcon />
            </div>
          )}
        </div>
        <p className="text-body-02 leading-[1.4] tracking-[-0.35px] text-gray-70 shrink-0">
          2027.01.15
        </p>
      </div>
      <ArrowIcon />
    </div>
  );
}
