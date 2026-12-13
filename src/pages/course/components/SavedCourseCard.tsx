import CardActionButton from "./CardActionButton";
import { useNavigate } from "react-router-dom";
import Selected from "@/assets/selected.svg?react";
import Unselected from "@/assets/unselected.svg?react";
import StampImage from "@/components/StampImage";
import { useStationLine } from "@/hooks/useStationLine";

export default function SavedCourseCard({
  courseId,
  name,
  line,
  imageUrl,
  isCompleted,
  onCompletedClick,
  isDeleteMode,
  isSelect,
  handleSelected,
}: {
  courseId: number;
  name: string;
  line: string | number;
  imageUrl?: string | null;
  isCompleted: boolean;
  onCompletedClick: () => void;
  isDeleteMode: boolean;
  isSelect: boolean;
  handleSelected: (targetId: number) => void;
}) {
  const navigate = useNavigate();
  const artwork = useStationLine(isCompleted ? undefined : line);
  const stampUrl = isCompleted ? imageUrl : artwork?.disabledStampImageUrl;

  return (
    <div
      className={`${isSelect ? "border border-primary-50 bg-secondary-10" : "border border-white bg-white"} flex w-[361px] p-3 gap-4 rounded-lg`}
      onClick={() => {
        if (isDeleteMode) handleSelected(courseId);
      }}
    >
      <div className="size-16 shrink-0">
        <StampImage imageUrl={stampUrl} className="size-full" />
      </div>
      <div className="flex flex-col flex-1 gap-2.5">
        <span className="text-black text-subtitle font-semibold leading-[1.4] tracking-[-0.4px]">
          {name}
        </span>
        <div className="flex gap-1">
          <CardActionButton
            onClick={() => {
              if (!isDeleteMode) navigate(`/course/${courseId}/verify`);
            }}
          >
            코스 확인
          </CardActionButton>
          <CardActionButton
            isCompleted={isCompleted}
            onClick={() => {
              if (!isDeleteMode) onCompletedClick();
            }}
          >
            여행 완료
          </CardActionButton>
        </div>
      </div>
      {isDeleteMode && (
        <button className="flex items-center justify-center outline-none">
          {isSelect ? <Selected /> : <Unselected />}
        </button>
      )}
    </div>
  );
}
