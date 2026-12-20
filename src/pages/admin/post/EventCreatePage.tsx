import CTAButton from "@/components/CTAButton";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import { useEffect, useState } from "react";
import EventDetailModal from "./components/EventDetailModal";
import EventImageField from "./components/EventImageField";
import type { PostAppDestination } from "./components/PostAppDestinationField";
import PostAudienceField, { type PostAudience } from "./components/PostAudienceField";
import PostContentFields, { type PostContentDraft } from "./components/PostContentFields";
import PostDateTimeField from "./components/PostDateTimeField";
import PostFormHeader from "./components/PostFormHeader";
import PostParticipationField, { type PostParticipation } from "./components/PostParticipationField";
import PostPopupField from "./components/PostPopupField";
import PostPublishSettings from "./components/PostPublishSettings";
import PostTitleField from "./components/PostTitleField";

export default function EventCreatePage() {
  const goBack = useBackNavigation("/admin", { registerSwipe: false });
  const [title, setTitle] = useState("");
  const [image, setImage] = useState<{ file: File; url: string } | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [sections, setSections] = useState<PostContentDraft[]>([{ id: 1, text: "" }]);
  const [participation, setParticipation] = useState<PostParticipation>("none");
  const [buttonLabel, setButtonLabel] = useState("");
  const [appDestination, setAppDestination] = useState<PostAppDestination | null>(null);
  const [externalLink, setExternalLink] = useState("");
  const [audience, setAudience] = useState<PostAudience>("all");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [showPopup, setShowPopup] = useState(true);

  useEffect(() => {
    if (image) return () => URL.revokeObjectURL(image.url);
  }, [image]);

  return (
    <main className="flex min-h-dvh flex-col bg-gray-10 pt-[calc(var(--safe-top)+12px)]">
      <div className="mx-auto w-full max-w-[390px]">
        <PostFormHeader
          title="이벤트 등록"
          onPreview={image ? () => setIsPreviewOpen(true) : undefined}
          onClose={goBack}
        />
        <div className="flex flex-col gap-8 px-[15px] pt-1.5 pb-8">
          <PostTitleField
            label="이벤트 제목"
            placeholder="목록과 상세에 표시할 제목을 입력하세요"
            value={title}
            onChange={setTitle}
          />
          <EventImageField
            imageUrl={image?.url}
            onChange={(file) => setImage(file ? { file, url: URL.createObjectURL(file) } : null)}
          />
          <section aria-labelledby="event-content" className="flex flex-col gap-5">
            <h2
              id="event-content"
              className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100"
            >
              이벤트 상세 내용 *
            </h2>
            <PostContentFields
              sections={sections}
              bodyPlaceholder="참여 방법이나 혜택을 입력하세요"
              onChange={setSections}
            />
          </section>
          <PostParticipationField
            value={participation}
            onChange={setParticipation}
            buttonLabel={buttonLabel}
            onButtonLabelChange={setButtonLabel}
            appDestination={appDestination}
            onAppDestinationChange={setAppDestination}
            externalLink={externalLink}
            onExternalLinkChange={setExternalLink}
          />
          <PostPublishSettings>
            <PostAudienceField value={audience} onChange={setAudience} />
            <PostDateTimeField label="게시 시작 일시" required value={startsAt} onChange={setStartsAt} />
            <PostDateTimeField label="게시 종료 일시" required value={endsAt} onChange={setEndsAt} />
            <PostPopupField
              checked={showPopup}
              enabledDescription="게시 중 앱을 열 때마다 떠요 (오늘 숨김 제외)"
              onChange={setShowPopup}
            />
          </PostPublishSettings>
          <CTAButton className="max-w-full">등록하기</CTAButton>
        </div>
      </div>
      {isPreviewOpen && image && (
        <EventDetailModal
          imageUrl={image.url}
          imageAlt={title.trim() || image.file.name}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}
    </main>
  );
}
