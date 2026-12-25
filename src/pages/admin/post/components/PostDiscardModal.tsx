import PostConfirmDialog from "./PostConfirmDialog";

export default function PostDiscardModal({ onStay, onLeave }: { onStay: () => void; onLeave: () => void }) {
  return (
    <PostConfirmDialog
      title="작성을 그만둘까요?"
      description="나가면 작성한 내용이 사라져요."
      secondaryLabel="나가기"
      primaryLabel="계속하기"
      onSecondary={onLeave}
      onPrimary={onStay}
      onDismiss={onStay}
      showClose
    />
  );
}
