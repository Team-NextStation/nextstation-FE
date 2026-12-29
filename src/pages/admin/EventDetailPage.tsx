import BackIcon from "@/assets/back.svg?react";
import Dropdown from "./components/Dropdown";
import MoreIcon from "@/assets/like/more.svg?react";
import { useNavigate } from "react-router-dom";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import NoticeEventStatusChip, {
  type StatusChipVariant,
} from "./components/NoticeEventStatusChip";

const actionOptions = [
  { label: "수정", value: "edit" },
  { label: "삭제", value: "delete" },
];

export default function EventDetailPage() {
  const navigate = useNavigate();
  const goBack = useBackNavigation("/admin");

  // TODO : API 연동
  const status: StatusChipVariant = "ACTIVE";

  return (
    <main className="flex flex-col h-dvh bg-gray-10 pt-[calc(var(--safe-top)+12px)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {/* header */}
      <section className="flex flex-col gap-4 pb-2.5">
        <header className="flex w-full h-6 items-center px-[15px] justify-between">
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={goBack}
              aria-label="뒤로가기"
              className="flex size-6 items-center justify-center outline-none"
            >
              <BackIcon className="size-6" />
            </button>
          </div>
          <Dropdown
            trigger={<MoreIcon className="rotate-90 text-gray-70" />}
            options={actionOptions}
            value=""
            onSelect={() => navigate("")}
          />
        </header>

        <div className="flex justify-center">
          <div className="flex w-[360px]">
            <span className="text-title-01 font-semibold leading-[1.4] tracking-[-0.5px] text-gray-100">
              이벤트 상세
            </span>
          </div>
        </div>
      </section>

      {/* box */}
      <section className="flex flex-col gap-4 w-[360px] self-center bg-white rounded-lg pt-5 pb-10.5 px-4.5">
        <NoticeEventStatusChip variant={status} />

        {/* content */}
        <div className="flex flex-col gap-3.5">
          <span className="text-headline font-semibold leading-[1.4] tracking-[-0.6px] text-gray-100">
            새해 여행일지 추첨 이벤트
          </span>

          {/* image */}
          <div className="flex self-center w-[172px] h-[240px] border rounded-xl overflow-hidden"></div>

          <hr className="text-gray-30 px-4.5" />

          <div className="flex flex-col gap-5.5">
            <div className="flex flex-col gap-1.5">
              <p className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
                참여 방법
              </p>
              <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
                1월 1일부터 14일까지 여행을 마치고 첫 여행일지를 작성하면
                자동으로 응모돼요.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
                경품 및 당첨자 발표
              </p>
              <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
                30명을 추첨해 아메리카노 쿠폰을 드려요. 1월 20일에 이 글에서
                당첨자를 발표해요.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
                유의사항
              </p>
              <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
                계정당 한 번만 응모할 수 있어요. 당첨자 발표 전 일지를 삭제하면
                추첨에서 제외돼요.
              </p>
            </div>
          </div>
        </div>

        <hr className="text-gray-30 px-4.5" />

        <div className="flex flex-col gap-3.5">
          <div className="flex gap-10">
            <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
              버튼 문구
            </span>
            <p className="text-body-01 font-semibold leading-[1.4] tracking-[-0.35px] text-gray-100">
              여행일지 작성하러 가기
            </p>
          </div>
          <div className="flex gap-10">
            <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
              이동 화면
            </span>
            <p className="text-body-01 font-semibold leading-[1.4] tracking-[-0.35px] text-gray-100">
              여행일지 작성
            </p>
          </div>
          <div className="flex gap-10">
            <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
              노출 대상
            </span>
            <p className="text-body-01 font-semibold leading-[1.4] tracking-[-0.35px] text-gray-100">
              전체
            </p>
          </div>
          <div className="flex gap-10">
            <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
              게시 시작
            </span>
            <p className="text-body-01 font-semibold leading-[1.4] tracking-[-0.35px] text-gray-100">
              2027.01.01 09:00
            </p>
          </div>
          <div className="flex gap-10">
            <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
              게시 종료
            </span>
            <p className="text-body-01 font-semibold leading-[1.4] tracking-[-0.35px] text-gray-100">
              2027.01.14 23:59
            </p>
          </div>
          <div className="flex gap-14">
            <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
              작성자
            </span>
            <p className="text-body-01 font-semibold leading-[1.4] tracking-[-0.35px] text-gray-100">
              민성
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
