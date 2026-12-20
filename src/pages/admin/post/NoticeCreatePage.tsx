import CTAButton from "@/components/CTAButton";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import { useState } from "react";
import PostAudienceField, { type PostAudience } from "./components/PostAudienceField";
import PostContentFields, { type PostContentDraft } from "./components/PostContentFields";
import PostDateTimeField from "./components/PostDateTimeField";
import PostDetailModal from "./components/PostDetailModal";
import PostFormHeader from "./components/PostFormHeader";
import PostPopupField from "./components/PostPopupField";
import PostTitleField from "./components/PostTitleField";

export default function NoticeCreatePage() {
  const goBack = useBackNavigation("/admin", { registerSwipe: false });
  const [title, setTitle] = useState("");
  const [sections, setSections] = useState<PostContentDraft[]>([{ id: 1, text: "" }]);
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
          <PostContentFields
            sections={sections}
            bodyPlaceholder="업데이트 내용을 입력하세요"
            onChange={setSections}
          />
          <div className="flex w-full max-w-[360px] flex-col gap-5">
            <PostAudienceField value={audience} onChange={setAudience} />
            <PostDateTimeField label="게시 시작 일시" required value={startsAt} onChange={setStartsAt} />
            <PostDateTimeField label="게시 종료 일시" value={endsAt} onChange={setEndsAt} />
            <PostPopupField
              checked={showPopup}
              enabledDescription="한 번 확인한 공지는 다시 뜨지 않아요"
              onChange={setShowPopup}
            />
          </div>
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
