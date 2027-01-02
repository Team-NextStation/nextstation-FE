import { saveAdminPost, uploadEventImage } from "@/api/adminPosts";
import { showToast } from "@/pages/course/components/ShowToast";
import { useEffect, useState } from "react";
import { createContentDrafts, getExternalLinkError, hasPostFormChanges, hasRequiredPostValues, postDateTime, toPostInput, type PostAudience, type PostFormValues } from "../postFormValues";
import usePostExitConfirmation from "../usePostExitConfirmation";
import { usePostSave } from "../usePostSave";
import EventDetailModal from "@/components/posts/EventDetailModal";
import EventImageField from "./EventImageField";
import type { PostAppDestination } from "./PostAppDestinationField";
import PostAudienceField from "./PostAudienceField";
import PostContentFields from "./PostContentFields";
import PostDateTimeField from "./PostDateTimeField";
import PostDiscardModal from "./PostDiscardModal";
import PostFormHeader from "./PostFormHeader";
import PostParticipationField, { type PostParticipation } from "./PostParticipationField";
import PostPopupField from "./PostPopupField";
import PostPublishSettings from "./PostPublishSettings";
import PostSubmitButton from "./PostSubmitButton";
import PostTitleField from "./PostTitleField";

export interface EventPostValues extends PostFormValues {
  imageUrl?: string;
  participation: PostParticipation;
  buttonLabel: string;
  appDestination: PostAppDestination | null;
  externalLink: string;
}

export default function EventPostForm({ initialValues, postId }: { initialValues?: EventPostValues; postId?: string }) {
  const { save, saving } = usePostSave();
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [image, setImage] = useState<{ file?: File; url: string } | null>(() => initialValues?.imageUrl
    ? { url: initialValues.imageUrl }
    : null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [sections, setSections] = useState(() => createContentDrafts(initialValues?.sections));
  const [participation, setParticipation] = useState<PostParticipation>(initialValues?.participation ?? "none");
  const [buttonLabel, setButtonLabel] = useState(initialValues?.buttonLabel ?? "");
  const [appDestination, setAppDestination] = useState<PostAppDestination | null>(initialValues?.appDestination ?? null);
  const [externalLink, setExternalLink] = useState(initialValues?.externalLink ?? "");
  const [audience, setAudience] = useState<PostAudience>(initialValues?.audience ?? "ALL");
  const [startsAt, setStartsAt] = useState(initialValues?.startsAt ?? "");
  const [endsAt, setEndsAt] = useState(initialValues?.endsAt ?? "");
  const [showPopup, setShowPopup] = useState(initialValues?.showPopup ?? true);
  const hasChanges = hasPostFormChanges({ title, sections, audience, startsAt, endsAt, showPopup }, initialValues)
    || (image?.url ?? "") !== (initialValues?.imageUrl ?? "")
    || participation !== (initialValues?.participation ?? "none")
    || buttonLabel.trim() !== (initialValues?.buttonLabel.trim() ?? "")
    || appDestination !== (initialValues?.appDestination ?? null)
    || externalLink.trim() !== (initialValues?.externalLink.trim() ?? "");
  const { isDiscardOpen, requestClose, stay, leave, swipeHandlers } = usePostExitConfirmation(hasChanges && !saving);
  const hasParticipationDetails = participation === "none" || (
    buttonLabel.trim() !== "" && (participation === "app"
      ? appDestination !== null
      : externalLink.trim() !== "" && !getExternalLinkError(externalLink))
  );
  const invalidPeriod = Boolean(endsAt) && postDateTime(endsAt) <= postDateTime(startsAt);
  const canSubmit = hasRequiredPostValues({ title, sections, startsAt })
    && image !== null && endsAt !== "" && hasParticipationDetails;

  useEffect(() => {
    if (image?.file) return () => URL.revokeObjectURL(image.url);
  }, [image]);

  async function submit() {
    const input = toPostInput({ title, sections, audience, startsAt, endsAt, showPopup });
    if (!image) return;
    const savedImageUrl = image.file ? await uploadEventImage(image.file) : image.url;
    if (image.file) setImage({ url: savedImageUrl });
    const actionType = participation === "external" ? "EXTERNAL_LINK"
      : participation === "app" ? (appDestination === "explore" ? "COURSE_BROWSE" : "JOURNAL_WRITE") : null;
    await saveAdminPost("EVENT", {
      ...input,
      endAt: endsAt,
      imageUrl: savedImageUrl,
      actionType,
      actionLabel: actionType ? buttonLabel.trim() : null,
      actionUrl: actionType === "EXTERNAL_LINK" ? externalLink.trim() : null,
    }, postId);
  }

  function finishSave() {
    showToast({ message: postId ? "이벤트를 수정했어요." : "이벤트를 등록했어요." });
    leave();
  }

  return (
    <main {...swipeHandlers} aria-busy={saving} className="flex min-h-dvh flex-col bg-gray-10 pt-[calc(var(--safe-top)+12px)]">
      <div className="mx-auto w-full max-w-[390px]" inert={saving}>
        <PostFormHeader
          title={initialValues ? "이벤트 수정" : "이벤트 등록"}
          onPreview={image ? () => setIsPreviewOpen(true) : undefined}
          onClose={requestClose}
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
          {invalidPeriod && (
            <p className="text-body-02 text-gray-70">게시 종료 일시는 시작 일시보다 늦어야 해요.</p>
          )}
          <PostSubmitButton postType="event" isEditing={Boolean(initialValues)} disabled={!canSubmit || invalidPeriod} audience={audience} startsAt={startsAt} saving={saving} onSubmit={() => void save(submit, finishSave)} />
        </div>
      </div>
      {isDiscardOpen && <PostDiscardModal onStay={stay} onLeave={leave} />}
      {isPreviewOpen && image && (
        <EventDetailModal
          imageUrl={image.url}
          imageAlt={title.trim() || image.file?.name || "이벤트 이미지"}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}
    </main>
  );
}
