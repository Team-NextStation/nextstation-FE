import BackIcon from "@/assets/back.svg?react";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import NewsPreveiwCard from "./components/NewsPreveiwCard";

export default function NewsListPage() {
  const goBack = useBackNavigation("/mypage");
  const hasItems = true; // TODO : 추후 수정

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
              환승여행 소식
            </span>
          </div>
        </header>
      </section>

      <section className="flex flex-col items-center px-4">
        {hasItems ? (
          <div className="flex flex-col w-full max-w-[363px] justify-center gap-2">
            <NewsPreveiwCard isNew={true} />
            <NewsPreveiwCard isNew={false} />
          </div>
        ) : (
          <div className="pointer-events-none fixed inset-0 flex items-center justify-center">
            <span className="text-title-02 font-semibold leading-[1.4] tracking-[-0.45px] text-gray-70">
              아직 등록된 소식이 없어요
            </span>
          </div>
        )}
      </section>
    </main>
  );
}
