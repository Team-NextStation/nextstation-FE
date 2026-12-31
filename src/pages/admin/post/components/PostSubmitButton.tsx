import CTAButton from "@/components/CTAButton";
import { useState } from "react";
import { postPlatforms, type PostAudience } from "../postFormValues";
import PostConfirmDialog from "./PostConfirmDialog";

interface PostSubmitButtonProps {
  postType: "notice" | "event";
  isEditing: boolean;
  disabled: boolean;
  saving: boolean;
  audience: PostAudience;
  startsAt: string;
  onSubmit: () => void;
}

function formatPublishTime(startsAt: string) {
  const [date, time] = startsAt.slice(0, 16).split("T");
  const [, month, day] = date.split("-");
  return `${Number(month)}월 ${Number(day)}일 ${time}`;
}

export default function PostSubmitButton({ postType, isEditing, disabled, saving, audience, startsAt, onSubmit }: PostSubmitButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const audienceLabel = postPlatforms.find(({ value }) => value === audience)?.label ?? "전체";
  const publishTitle = postType === "notice" ? "공지를 게시할까요?" : "이벤트를 게시할까요?";

  return (
    <>
      <CTAButton className="max-w-full" aria-haspopup="dialog" disabled={disabled || saving} onClick={() => setIsOpen(true)}>
        {saving ? "저장 중…" : isEditing ? "수정 완료" : "등록하기"}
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
            onSubmit();
          }}
        />
      )}
    </>
  );
}
