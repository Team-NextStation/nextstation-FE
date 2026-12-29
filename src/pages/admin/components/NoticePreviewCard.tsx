import { useNavigate } from "react-router-dom";
import Dropdown from "./Dropdown";
import NoticeEventStatusChip, {
  type StatusChipVariant,
} from "./NoticeEventStatusChip";
import MoreIcon from "@/assets/like/more.svg?react";

const actionOptions = [
  { label: "수정", value: "edit" },
  { label: "삭제", value: "delete" },
];

export default function NoticePreviewCard({
  status,
}: {
  status: StatusChipVariant;
}) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full max-w-[363px] gap-3 p-3 rounded-lg bg-white">
      {/* event info */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between">
          <NoticeEventStatusChip variant={status} />
          <Dropdown
            trigger={<MoreIcon className="rotate-90 text-gray-70" />}
            options={actionOptions}
            value=""
            onSelect={() => navigate("")}
          />
        </div>
        <span className="text-gray-100 text-body-01 font-semibold leading-[1.4] tracking-[-0.35px]">
          2027년 1월 업데이트
        </span>
        <p className="text-gray-70 text-body-02 leading-[1.4] tracking-[-0.3px]">
          신규 역 3곳과 스탬프 3종, 여행일지 개선
        </p>
      </div>

      {/* date + writer */}
      <div className="flex flex-col gap-1">
        <p className="text-gray-70 text-body-02 leading-[1.4] tracking-[-0.3px]">
          01.05 10:00 ~ 종료일 없음
        </p>
        <p className="text-gray-70 text-body-02 leading-[1.4] tracking-[-0.3px]">
          전체 · 민성
        </p>
      </div>
    </div>
  );
}
