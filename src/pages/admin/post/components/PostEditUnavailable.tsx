import { useBackNavigation } from "@/hooks/useBackNavigation";
import PostFormHeader from "./PostFormHeader";

export default function PostEditUnavailable({ title }: { title: string }) {
  const goBack = useBackNavigation("/admin", { registerSwipe: false });

  return (
    <main className="min-h-dvh bg-gray-10 pt-[calc(var(--safe-top)+12px)]">
      <div className="mx-auto w-full max-w-[390px]">
        <PostFormHeader title={title} onClose={goBack} />
        <p className="px-4 py-6 text-body-01 text-gray-70">게시글 정보를 불러올 수 없어요.</p>
      </div>
    </main>
  );
}
