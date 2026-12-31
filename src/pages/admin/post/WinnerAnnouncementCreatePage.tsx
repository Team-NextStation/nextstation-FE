import { createWinnerAnnouncement, type AdminPostDetail } from "@/api/adminPosts";
import CTAButton from "@/components/CTAButton";
import { showToast } from "@/pages/course/components/ShowToast";
import { useState } from "react";
import { useParams } from "react-router-dom";
import EndedEventSummary from "./components/EndedEventSummary";
import PostBodyField from "./components/PostBodyField";
import PostConfirmDialog from "./components/PostConfirmDialog";
import PostDateTimeField from "./components/PostDateTimeField";
import PostDetailModal from "@/components/posts/PostDetailModal";
import PostDiscardModal from "./components/PostDiscardModal";
import PostEditUnavailable from "./components/PostEditUnavailable";
import PostFormHeader from "./components/PostFormHeader";
import PostOptionChip from "./components/PostOptionChip";
import PostTitleField from "./components/PostTitleField";
import { postDateTime, seoulDateTimeNow } from "./postFormValues";
import { useAdminPost } from "./useAdminPost";
import { usePostSave } from "./usePostSave";
import usePostExitConfirmation from "./usePostExitConfirmation";

const pageTitle = "당첨자 발표 등록";
const initialTitle = "당첨자 발표";

function WinnerAnnouncementForm({ event }: { event: AdminPostDetail }) {
  const { save, saving } = usePostSave();
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState("");
  const [mode, setMode] = useState<"now" | "scheduled">("scheduled");
  const [scheduledAt, setScheduledAt] = useState("");
  const [preview, setPreview] = useState<{ date: string }>();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const isScheduled = mode === "scheduled";
  const eventEnd = postDateTime(event.endAt ?? "");
  const canPublishNow = event.status === "ENDED";
  const isBeforeEnd = Boolean(scheduledAt) && postDateTime(scheduledAt) < eventEnd;
  const actionLabel = isScheduled ? "발표 예약" : "지금 발표";
  const canSubmit = Boolean(title.trim() && body.trim() && (isScheduled ? scheduledAt && !isBeforeEnd : canPublishNow));
  const hasChanges = title.trim() !== initialTitle || body.trim() !== "" || !isScheduled || scheduledAt !== "";
  const { isDiscardOpen, requestClose, stay, leave, swipeHandlers } = usePostExitConfirmation(hasChanges && !saving);
  function openPreview() {
    const startsAt = isScheduled ? scheduledAt : seoulDateTimeNow();
    setPreview({ date: startsAt.slice(0, 10).replaceAll("-", ".") });
  }

  async function submit() {
    await createWinnerAnnouncement(event.postId, {
      title: title.trim(),
      content: body.trim(),
      startAt: isScheduled ? scheduledAt : seoulDateTimeNow(),
    });
  }

  function finishSave() {
    showToast({ message: isScheduled ? "당첨자 발표를 예약했어요." : "당첨자를 발표했어요." });
    leave();
  }

  return (
    <main {...swipeHandlers} aria-busy={saving} className="flex min-h-dvh flex-col bg-gray-10 pt-[calc(var(--safe-top)+12px)]">
      <div className="mx-auto w-full max-w-[390px]" inert={saving}>
        <PostFormHeader title={pageTitle} onPreview={openPreview} onClose={requestClose} />
        <div className="flex flex-col gap-6 px-[15px] pt-2 pb-8">
          <EndedEventSummary
            title={event.title}
            imageUrl={event.imageUrl ?? undefined}
            startsAt={event.startAt}
            endsAt={event.endAt ?? ""}
            ended={event.status === "ENDED"}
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
                  disabled={!canPublishNow}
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
              {!canPublishNow && (
                <p className="text-body-02 text-gray-70">이벤트가 종료되면 바로 발표할 수 있어요.</p>
              )}
              {isScheduled && (
                <PostDateTimeField label="발표 일시" hideLabel required value={scheduledAt} onChange={setScheduledAt} />
              )}
              {isScheduled && isBeforeEnd && (
                <p className="text-body-02 text-gray-70">발표 일시는 이벤트 종료 일시와 같거나 늦어야 해요.</p>
              )}
            </div>
          </fieldset>
          <CTAButton className="mt-3 max-w-full" aria-haspopup="dialog" disabled={!canSubmit || saving} onClick={() => setIsConfirmOpen(true)}>
            {saving ? "저장 중…" : actionLabel}
          </CTAButton>
        </div>
      </div>
      {preview && (
        <PostDetailModal
          title={title.trim() || "당첨자 발표"}
          publishedDate={preview.date || undefined}
          content={body.trim() ? [{ text: body }] : []}
          onClose={() => setPreview(undefined)}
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
            void save(submit, finishSave);
          }}
        />
      )}
    </main>
  );
}

export default function WinnerAnnouncementCreatePage() {
  const { postId } = useParams();
  const { data: event, failed, retry } = useAdminPost(postId, "EVENT");

  if (!event) return <PostEditUnavailable title={pageTitle} failed={failed} onRetry={retry} />;
  if (event.status === "SCHEDULED" || event.winner) {
    return <PostEditUnavailable title={pageTitle} failed message={event.winner
      ? "이미 당첨자 발표가 등록된 이벤트예요."
      : "게시 예정인 이벤트에는 당첨자 발표를 등록할 수 없어요."} />;
  }

  return <WinnerAnnouncementForm key={postId} event={event} />;
}
