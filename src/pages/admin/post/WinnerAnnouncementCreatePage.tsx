import CTAButton from "@/components/CTAButton";
import { showToast } from "@/pages/course/components/ShowToast";
import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import EndedEventSummary from "./components/EndedEventSummary";
import type { EventPostValues } from "./components/EventPostForm";
import PostBodyField from "./components/PostBodyField";
import PostConfirmDialog from "./components/PostConfirmDialog";
import PostDateTimeField from "./components/PostDateTimeField";
import PostDetailModal from "./components/PostDetailModal";
import PostDiscardModal from "./components/PostDiscardModal";
import PostEditUnavailable from "./components/PostEditUnavailable";
import PostFormHeader from "./components/PostFormHeader";
import PostOptionChip from "./components/PostOptionChip";
import PostTitleField from "./components/PostTitleField";
import type { PostEditState } from "./postFormValues";
import usePostExitConfirmation from "./usePostExitConfirmation";

const pageTitle = "당첨자 발표 등록";
const initialTitle = "당첨자 발표";

function todayDate() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join(".");
}

function WinnerAnnouncementForm({ event }: { event: EventPostValues }) {
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState("");
  const [mode, setMode] = useState<"now" | "scheduled">("scheduled");
  const [scheduledAt, setScheduledAt] = useState("");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const isScheduled = mode === "scheduled";
  const actionLabel = isScheduled ? "발표 예약" : "지금 발표";
  const canSubmit = Boolean(title.trim() && body.trim() && (!isScheduled || scheduledAt));
  const hasChanges = title.trim() !== initialTitle || body.trim() !== "" || !isScheduled || scheduledAt !== "";
  const { isDiscardOpen, requestClose, stay, leave, swipeHandlers } = usePostExitConfirmation(hasChanges);
  const previewDate = isScheduled ? scheduledAt.split("T")[0].replaceAll("-", ".") : todayDate();

  return (
    <main {...swipeHandlers} className="flex min-h-dvh flex-col bg-gray-10 pt-[calc(var(--safe-top)+12px)]">
      <div className="mx-auto w-full max-w-[390px]">
        <PostFormHeader title={pageTitle} onPreview={() => setIsPreviewOpen(true)} onClose={requestClose} />
        <div className="flex flex-col gap-6 px-[15px] pt-2 pb-8">
          <EndedEventSummary
            title={event.title}
            imageUrl={event.imageUrl}
            startsAt={event.startsAt}
            endsAt={event.endsAt}
          />
          <PostTitleField label="발표 제목" value={title} onChange={setTitle} />
          <PostBodyField
            label="발표 본문"
            name="announcementBody"
            value={body}
            onChange={setBody}
            height={138}
            placeholder="당첨자 발표 내용을 입력하세요"
            description="당첨자의 서비스 닉네임을 입력해 주세요."
          />
          <fieldset className="w-full min-w-0">
            <legend className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">발표 일시 *</legend>
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex w-full max-w-[356px] justify-between gap-1.5">
                <PostOptionChip
                  label="지금 발표"
                  selected={!isScheduled}
                  onClick={() => setMode("now")}
                  className="h-11! w-[175px]"
                />
                <PostOptionChip
                  label="예약 발표"
                  selected={isScheduled}
                  onClick={() => setMode("scheduled")}
                  className="h-11! w-[175px]"
                />
              </div>
              {isScheduled && (
                <PostDateTimeField label="발표 일시" hideLabel required value={scheduledAt} onChange={setScheduledAt} />
              )}
            </div>
          </fieldset>
          <CTAButton className="mt-3 max-w-full" aria-haspopup="dialog" disabled={!canSubmit} onClick={() => setIsConfirmOpen(true)}>
            {actionLabel}
          </CTAButton>
        </div>
      </div>
      {isPreviewOpen && (
        <PostDetailModal
          title={title.trim() || "당첨자 발표"}
          publishedDate={previewDate || undefined}
          content={body.trim() ? [{ text: body }] : []}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}
      {isDiscardOpen && <PostDiscardModal onStay={stay} onLeave={leave} />}
      {isConfirmOpen && (
        <PostConfirmDialog
          title={isScheduled ? "당첨자 발표를 예약할까요?" : "당첨자를 발표할까요?"}
          description={isScheduled ? `${scheduledAt.replace("T", " ")}에 게시돼요.` : "당첨자 발표가 즉시 게시돼요."}
          secondaryLabel="취소"
          primaryLabel={actionLabel}
          onSecondary={() => setIsConfirmOpen(false)}
          onDismiss={() => setIsConfirmOpen(false)}
          onPrimary={() => {
            setIsConfirmOpen(false);
            showToast({ message: "당첨자 발표 기능은 아직 연결되지 않았어요." });
          }}
        />
      )}
    </main>
  );
}

export default function WinnerAnnouncementCreatePage() {
  const { postId } = useParams();
  const state = useLocation().state as PostEditState<EventPostValues> | null;

  if (!state?.values || String(state.postId) !== postId) {
    return <PostEditUnavailable title={pageTitle} />;
  }

  return <WinnerAnnouncementForm key={postId} event={state.values} />;
}
