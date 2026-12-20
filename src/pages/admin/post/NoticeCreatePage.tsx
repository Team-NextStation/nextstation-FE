import CTAButton from "@/components/CTAButton";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import { useState } from "react";
import NoticeContentFields, { type NoticeContentDraft } from "./components/NoticeContentFields";
import PostAudienceField, { type PostAudience } from "./components/PostAudienceField";
import PostDateTimeField from "./components/PostDateTimeField";
import PostDetailModal from "./components/PostDetailModal";
import PostFormHeader from "./components/PostFormHeader";
import PostParticipationField, { type PostParticipation } from "./components/PostParticipationField";
import PostPopupField from "./components/PostPopupField";
import PostTitleField from "./components/PostTitleField";

export default function NoticeCreatePage() {
  const goBack = useBackNavigation("/admin", { registerSwipe: false });
  const [title, setTitle] = useState("");
  const [sections, setSections] = useState<NoticeContentDraft[]>([{ id: 1, text: "" }]);
  const [participation, setParticipation] = useState<PostParticipation>("none");
  const [audience, setAudience] = useState<PostAudience>("all");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [showPopup, setShowPopup] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <main className="flex min-h-dvh flex-col bg-gray-10 pt-[calc(var(--safe-top)+12px)]">
      <div className="mx-auto w-full max-w-[390px]">
        <PostFormHeader
          title="공지 등록"
          onPreview={() => setIsPreviewOpen(true)}
          onClose={goBack}
        />
        <div className="flex flex-col gap-8 px-[15px] pt-1.5 pb-8">
          <PostTitleField label="공지 제목" value={title} onChange={setTitle} />
          <NoticeContentFields
            sections={sections}
            bodyPlaceholder="업데이트 내용을 입력하세요"
            onChange={setSections}
          />
          <PostParticipationField value={participation} onChange={setParticipation} />
          <section
            aria-labelledby="notice-publish-settings"
            className="flex w-full max-w-[360px] flex-col gap-5 border-t border-[#DDDEE0] pt-5"
          >
            <h2
              id="notice-publish-settings"
              className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100"
            >
              게시 설정
            </h2>
            <PostAudienceField value={audience} onChange={setAudience} />
            <PostDateTimeField label="게시 시작 일시" required value={startsAt} onChange={setStartsAt} />
            <PostDateTimeField label="게시 종료 일시" value={endsAt} onChange={setEndsAt} />
            <PostPopupField
              checked={showPopup}
              enabledDescription="한 번 확인한 공지는 다시 뜨지 않아요"
              onChange={setShowPopup}
            />
          </section>
          <CTAButton className="max-w-full">등록하기</CTAButton>
        </div>
      </div>
      {isPreviewOpen && (
        <PostDetailModal
          title={title.trim() || "제목을 입력하세요"}
          publishedDate={startsAt ? startsAt.split("T")[0].replaceAll("-", ".") : undefined}
          content={sections
            .map(({ heading, text }) => ({ heading: heading?.trim(), text }))
            .filter(({ heading, text }) => heading || text.trim())}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}
    </main>
  );
}
