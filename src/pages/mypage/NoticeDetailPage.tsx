import BackIcon from "@/assets/back.svg?react";
import { useBackNavigation } from "@/hooks/useBackNavigation";

export default function NoticeDetailPage() {
  const goBack = useBackNavigation("/mypage/news");

  return (
    <main className="flex flex-col gap-7.5 h-dvh bg-gray-10 pt-[calc(var(--safe-top)+12px)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {/* header */}
      <section className="flex flex-col gap-4 pb-2.5">
        <header className="flex w-full h-6 items-center px-[15px]">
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

          <div className="flex flex-1 pr-6 items-center justify-center">
            <span className="text-title-02 font-semibold leading-[1.4] tracking-[-0.45px] text-gray-100">
              공지
            </span>
          </div>
        </header>
      </section>

      {/* box */}
      <section className="flex flex-col self-center w-[358px] px-5 pt-6 pb-7 rounded-lg bg-white">
        <div className="flex flex-col gap-2.5 pb-4.5">
          <span className="text-title-01 font-semibold leading-[1.4] tracking-[-0.5px] text-gray-100">
            2027년 1월 업데이트
          </span>
          <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
            2027.01.05
          </p>
        </div>

        <hr className="text-gray-20 pb-6" />

        <div className="flex flex-col gap-5.5">
          <div className="flex flex-col gap-1.5">
            <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
              성수역·뚝섬역·건대입구역이 추가됐어요.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-title-02 font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
              새 스탬프 3종을 모아 보세요
            </p>
            <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
              성수역·뚝섬역·건대입구역이 추가됐어요.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-title-02 font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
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
      </section>
    </main>
  );
}
