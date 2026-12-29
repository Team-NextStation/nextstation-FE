import BackIcon from "@/assets/back.svg?react";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import NoticeEventStatusChip, {
  type StatusChipVariant,
} from "./components/NoticeEventStatusChip";
import Dropdown from "./components/Dropdown";
import MoreIcon from "@/assets/like/more.svg?react";
import { useNavigate } from "react-router-dom";

const actionOptions = [
  { label: "수정", value: "edit" },
  { label: "삭제", value: "delete" },
];

export default function NoticeDetailPage() {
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
              공지 상세
            </span>
          </div>
        </div>
      </section>

      {/* box */}
      <section className="flex flex-col gap-4 w-[360px] self-center bg-white rounded-lg pt-5 pb-12 px-4.5">
        <NoticeEventStatusChip variant={status} />
        <div className="flex flex-col gap-5.5">
          <span className="text-headline font-semibold leading-[1.4] tracking-[-0.6px] text-gray-100">
            2027년 1월 업데이트
          </span>

          <div className="flex flex-col gap-1.5">
            <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
              성수역·뚝섬역·건대입구역이 추가됐어요.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
              새 스탬프 3종을 모아 보세요
            </p>
            <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
              새로 추가된 역을 여행하면 역마다 다른 스탬프를 받을 수 있어요.
              어떤 스탬프를 모았는지 궁금하다면 프로필에서 ‘스탬프’를 눌러
              보세요.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
              여행일지에 사진이 더 빨리 올라가요
            </p>
            <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
              여러 장을 올릴 때 기다리는 시간이 줄었어요. 글을 수정하면 사진
              순서가 바뀌던 오류도 고쳤어요. 이제 오타를 고치거나 내용을
              덧붙여도 사진은 처음 올린 순서대로 남아요.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
              저장한 코스가 최신순으로 보여요.
            </p>
          </div>
        </div>

        <hr className="text-gray-20 mx-4 mt-6 mb-2.5" />

        <div className="flex flex-col gap-3.5">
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
              2027.01.05 10:00
            </p>
          </div>
          <div className="flex gap-10">
            <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
              게시 종료
            </span>
            <p className="text-body-01 font-semibold leading-[1.4] tracking-[-0.35px] text-gray-100">
              종료일 없음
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
