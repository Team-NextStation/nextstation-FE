import { useBackNavigation } from "@/hooks/useBackNavigation";
import PostFormHeader from "./PostFormHeader";

export default function PostEditUnavailable({ title, failed, onRetry, message }: { title: string; failed?: boolean; onRetry?: () => void; message?: string }) {
  const goBack = useBackNavigation("/admin/notice-event", { registerSwipe: false });

  return (
    <main className="min-h-dvh bg-gray-10 pt-[calc(var(--safe-top)+12px)]">
      <div className="mx-auto w-full max-w-[390px]">
        <PostFormHeader title={title} onClose={goBack} />
        <p role="status" className="px-4 py-6 text-body-01 text-gray-70">
          {message ?? (failed ? "게시글 정보를 불러올 수 없어요." : "불러오는 중…")}
        </p>
        {failed && onRetry && <button type="button" className="mx-4 underline" onClick={onRetry}>다시 시도</button>}
      </div>
    </main>
  );
}
