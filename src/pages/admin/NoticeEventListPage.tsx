import BackIcon from "@/assets/back.svg?react";
import PlusIcon from "@/assets/admin/plus.svg?react";
import SearchIcon from "@/assets/admin/search.svg?react";
import * as motion from "motion/react-client";
import { useNavigate } from "react-router-dom";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import { useState } from "react";
import Dropdown from "./components/Dropdown";
import NoticePreviewCard from "./components/NoticePreviewCard";
import EventPreviewCard from "./components/EventPreviewCard";

type StatusOption = {
  label: string;
  value: "ALL" | "SCHEDULED" | "ACTIVE" | "ENDED";
};

const statusSortOptions: StatusOption[] = [
  { label: "전체", value: "ALL" },
  { label: "게시 예정", value: "SCHEDULED" },
  { label: "게시 중", value: "ACTIVE" },
  { label: "게시 종료", value: "ENDED" },
];

const addOptions = [
  { label: "공지", value: "notice" },
  { label: "이벤트", value: "event" },
];

export default function NoticeEventPage() {
  const navigate = useNavigate();
  const goBack = useBackNavigation("/admin");
  const [activeTab, setActiveTab] = useState<"notice" | "event">("notice");
  const isNoticeMode = activeTab === "notice";
  const [status, setStatus] = useState("");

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

          <div className="flex relative items-center justify-end">
            <Dropdown
              trigger={<PlusIcon className="size-6" />}
              options={addOptions}
              value=""
              onSelect={(value) => navigate(`/admin/post/${value}/create`)}
            />
          </div>
        </header>
        <div className="flex justify-center">
          <div className="flex justify-between w-[360px]">
            <span className="text-title-01 font-semibold leading-[1.4] tracking-[-0.5px] text-gray-100">
              공지/이벤트
            </span>
          </div>
        </div>
      </section>

      {/* segment */}
      <section className="flex justify-center pb-4">
        <div className="flex relative items-center w-[358px] rounded-[36px] bg-gray-30 p-1">
          <button
            onClick={() => setActiveTab("notice")}
            className={
              "relative z-10 flex-1 rounded-[28px] text-center py-2 outline-none"
            }
          >
            {isNoticeMode && (
              <motion.div
                layoutId="pill"
                className="absolute inset-0 rounded-[28px] bg-white"
                transition={{
                  type: "spring",
                  visualDuration: 0.2,
                  bounce: 0.2,
                }}
              />
            )}
            <span
              className={`relative z-10 text-subtitle font-semibold ${
                isNoticeMode ? "text-gray-100" : "text-gray-60"
              }`}
            >
              공지
            </span>
          </button>

          <button
            onClick={() => setActiveTab("event")}
            className={
              "relative z-10 flex-1 rounded-[28px] text-center py-2 outline-none"
            }
          >
            {!isNoticeMode && (
              <motion.div
                layoutId="pill"
                className="absolute inset-0 rounded-[28px] bg-white"
                transition={{
                  type: "spring",
                  visualDuration: 0.2,
                  bounce: 0.2,
                }}
              />
            )}
            <span
              className={`relative z-10 text-subtitle font-semibold ${
                !isNoticeMode ? "text-gray-100" : "text-gray-60"
              }`}
            >
              이벤트
            </span>
          </button>
        </div>
      </section>

      {/* search + dropdown */}
      <section className="flex self-center w-[calc(100%-32px)] max-w-[363px] pb-5 gap-3">
        <div className="relative flex-1 min-w-0">
          <input
            className="w-full p-2.5 pr-10 bg-white rounded-lg text-subtitle outline-none placeholder:text-gray-60 placeholder:text-subtitle placeholder:font-semibold placeholder:leading-[1.4] placeholder:tracking-[-0.4px]"
            placeholder="제목을 입력하세요"
          />
          <SearchIcon
            aria-hidden="true"
            className="absolute right-2.5 top-1/2 size-5 -translate-y-1/2"
          />
        </div>
        <Dropdown
          options={statusSortOptions}
          value={status}
          onSelect={setStatus}
          placeholder="상태"
        />
      </section>

      {/* list */}
      <section className="flex flex-col items-center gap-2 px-4">
        {isNoticeMode ? (
          <NoticePreviewCard status="ACTIVE" />
        ) : (
          <EventPreviewCard status="SCHEDULED" />
        )}
      </section>
    </main>
  );
}
