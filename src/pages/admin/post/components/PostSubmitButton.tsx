import CTAButton from "@/components/CTAButton";
import { showToast } from "@/pages/course/components/ShowToast";
import { useState } from "react";
import { postPlatforms, type PostAudience } from "../postFormValues";
import PostConfirmDialog from "./PostConfirmDialog";

interface PostSubmitButtonProps {
  postType: "notice" | "event";
  isEditing: boolean;
  disabled: boolean;
  audience: PostAudience;
  startsAt: string;
}

function formatPublishTime(startsAt: string) {
  const [date, time] = startsAt.split("T");
  const [, month, day] = date.split("-");
  return `${Number(month)}월 ${Number(day)}일 ${time}`;
}

export default function PostSubmitButton({ postType, isEditing, disabled, audience, startsAt }: PostSubmitButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const audienceLabel = audience === "all" ? "전체" : postPlatforms
    .filter(({ value }) => audience.includes(value))
    .map(({ label }) => label)
    .join(", ");
  const publishTitle = postType === "notice" ? "공지를 게시할까요?" : "이벤트를 게시할까요?";

  return (
    <>
      <CTAButton className="max-w-full" aria-haspopup="dialog" disabled={disabled} onClick={() => setIsOpen(true)}>
        {isEditing ? "수정 완료" : "등록하기"}
      </CTAButton>
      {isOpen && (
        <PostConfirmDialog
          title={isEditing ? "수정한 내용을 반영할까요?" : publishTitle}
          description={isEditing
            ? `${audienceLabel} · ${formatPublishTime(startsAt)}에 게시돼요.`
            : `게시 설정 시각부터\n${audienceLabel} 사용자에게 보여요.`}
          secondaryLabel="취소"
          primaryLabel={isEditing ? "수정 완료" : "게시"}
          onSecondary={close}
          onDismiss={close}
          onPrimary={() => {
            close();
            showToast({ message: isEditing ? "수정 저장 기능은 아직 연결되지 않았어요." : "게시 기능은 아직 연결되지 않았어요." });
          }}
        />
      )}
    </>
  );
}
