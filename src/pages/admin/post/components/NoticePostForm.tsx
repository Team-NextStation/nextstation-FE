import { useState } from "react";
import { createContentDrafts, hasPostFormChanges, hasRequiredPostValues, type PostAudience, type PostFormValues } from "../postFormValues";
import usePostExitConfirmation from "../usePostExitConfirmation";
import PostAudienceField from "./PostAudienceField";
import PostContentFields from "./PostContentFields";
import PostDateTimeField from "./PostDateTimeField";
import PostDetailModal from "./PostDetailModal";
import PostDiscardModal from "./PostDiscardModal";
import PostFormHeader from "./PostFormHeader";
import PostPopupField from "./PostPopupField";
import PostSubmitButton from "./PostSubmitButton";
import PostTitleField from "./PostTitleField";

export default function NoticePostForm({ initialValues }: { initialValues?: PostFormValues }) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [sections, setSections] = useState(() => createContentDrafts(initialValues?.sections));
  const [audience, setAudience] = useState<PostAudience>(initialValues?.audience ?? "all");
  const [startsAt, setStartsAt] = useState(initialValues?.startsAt ?? "");
  const [endsAt, setEndsAt] = useState(initialValues?.endsAt ?? "");
  const [showPopup, setShowPopup] = useState(initialValues?.showPopup ?? true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const hasChanges = hasPostFormChanges({ title, sections, audience, startsAt, endsAt, showPopup }, initialValues);
  const canSubmit = hasRequiredPostValues({ title, sections, audience, startsAt });
  const { isDiscardOpen, requestClose, stay, leave, swipeHandlers } = usePostExitConfirmation(hasChanges);

  return (
    <main {...swipeHandlers} className="flex min-h-dvh flex-col bg-gray-10 pt-[calc(var(--safe-top)+12px)]">
      <div className="mx-auto w-full max-w-[390px]">
        <PostFormHeader
          title={initialValues ? "공지 수정" : "공지 등록"}
          onPreview={() => setIsPreviewOpen(true)}
          onClose={requestClose}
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
          <PostSubmitButton postType="notice" isEditing={Boolean(initialValues)} disabled={!canSubmit} audience={audience} startsAt={startsAt} />
        </div>
      </div>
      {isDiscardOpen && <PostDiscardModal onStay={stay} onLeave={leave} />}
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
