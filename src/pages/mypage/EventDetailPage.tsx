import BackIcon from "@/assets/back.svg?react";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import CTAButton from "@/components/CTAButton";
import EventStatusChip from "./components/EventStatusChip";
import { useState } from "react";
import EventImageModal from "./components/EventImageModal";

export default function EventDetailPage() {
  const goBack = useBackNavigation("/mypage/news");
  const isOngoing = false;
  const imageSrc =
    "https://i.pinimg.com/736x/97/89/3d/97893d1607156837db8e705c0131565f.jpg";
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <main className="flex flex-col gap-7.5 h-dvh bg-gray-10 pt-[calc(var(--safe-top)+12px)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {/* 모달 */}
      {isImageOpen && (
        <EventImageModal
          imageSrc={imageSrc}
          onClose={() => setIsImageOpen(false)}
        />
      )}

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
              이벤트
            </span>
          </div>
        </header>
      </section>

      {/* box */}
      <section className="flex flex-col self-center w-[358px] rounded-lg bg-white px-4.5 pt-6 pb-6.5">
        <div className="flex flex-col gap-2.5 pb-5.5">
          {isOngoing ? (
            <div className="flex items-center gap-2">
              <EventStatusChip variant="ONGOING" />
              <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
                2027.01.01 - 2027.01.14
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <EventStatusChip variant="ENDED" />
              <EventStatusChip variant="ANNOUNCED" />
              <span className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-70">
                2027.01.01 - 2027.01.14
              </span>
            </div>
          )}

          {isOngoing ? (
            <div className="flex flex-col gap-5">
              <p className="text-title-01 font-semibold leading-[1.4] tracking-[-0.5px] text-gray-100">
                새해 여행일지 추첨 이벤트
              </p>
              <button
                type="button"
                onClick={() => setIsImageOpen(true)}
                aria-label="이미지 크게 보기"
                className="w-[210px] h-[294px] self-center border rounded-xl overflow-hidden"
              >
                <img
                  src={imageSrc}
                  alt="이벤트 포스터"
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4.5">
              <p className="text-title-01 font-semibold leading-[1.4] tracking-[-0.5px] text-gray-100">
                크리스마스 여행일지 추첨 이벤트
              </p>
              <div className="flex flex-col gap-6">
                {/* 당첨자 발표 */}
                <div className="flex flex-col gap-4 w-[322px] px-4 py-4.5 rounded-[16px] bg-primary-10">
                  <div className="flex items-center justify-between">
                    <span className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-primary-80">
                      당첨자 발표
                    </span>
                    <span className="text-body-02 leading-[1.4] tracking-[-0.3px] text-gray-70">
                      2026.12.30
                    </span>
                  </div>
                  <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-90">
                    당첨을 축하드려요!
                    <br />
                    <br />
                    여행토끼 · 환승고양이 · 겨울산책
                    <br />
                    <br />
                    경품은 1월 5일까지 개별 발송해 드려요.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <p className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
                    이벤트 내용
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsImageOpen(true)}
                    aria-label="이미지 크게 보기"
                    className="w-[210px] h-[294px] self-center border rounded-xl overflow-hidden"
                  >
                    <img
                      src={imageSrc}
                      alt="이벤트 포스터"
                      className="w-full h-full object-cover"
                    />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <hr className="text-gray-30 pb-5" />

        <div className="flex flex-col gap-5.5">
          <div className="flex flex-col gap-2">
            <span className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
              참여 방법
            </span>
            <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
              1월 1일부터 14일까지 여행을 마치고 첫 여행일지를 작성하면 자동으로
              응모돼요.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-100">
              경품 안내
            </span>
            <p className="text-body-01 leading-[1.4] tracking-[-0.35px] text-gray-80">
              30명을 추첨해 아메리카노 쿠폰을 드려요. 1월 20일에 이 글에서
              당첨자를 발표해요.
            </p>
          </div>
          <div className="flex flex-col">
            <p className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-70 text-center">
              종료된 이벤트예요.
            </p>
          </div>
        </div>
      </section>

      {isOngoing && (
        <div className="flex justify-center">
          <CTAButton>여행일지 작성하러 가기</CTAButton>
        </div>
      )}
    </main>
  );
}
