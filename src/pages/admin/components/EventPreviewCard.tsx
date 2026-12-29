import { useNavigate } from "react-router-dom";
import Dropdown from "./Dropdown";
import type { StatusChipVariant } from "./NoticeEventStatusChip";
import NoticeEventStatusChip from "./NoticeEventStatusChip";
import MoreIcon from "@/assets/like/more.svg?react";

const actionOptions = [
  { label: "수정", value: "edit" },
  { label: "삭제", value: "delete" },
];

export default function EventPreviewCard({
  status,
}: {
  status: StatusChipVariant;
}) {
  const navigate = useNavigate();

  return (
    <div className="flex w-full max-w-[363px] gap-3 p-3 rounded-lg bg-white">
      {/* event image */}
      <div className="flex items-center justify-center w-[85px] h-[119px] overflow-hidden rounded-md border">
        {/* TODO : image */}
      </div>

      {/* event info */}
      <div className="flex flex-col flex-1 gap-3">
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
            새해 여행일지 추첨 이벤트
          </span>
        </div>

        {/* date + writer */}
        <div className="flex flex-col gap-1">
          <p className="text-gray-70 text-body-02 leading-[1.4] tracking-[-0.3px]">
            01.05 10:00 ~ 01.14 23:59
          </p>
          <p className="text-gray-70 text-body-02 leading-[1.4] tracking-[-0.3px]">
            전체 · 민성
          </p>
        </div>
      </div>
    </div>
  );
}
