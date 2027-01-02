import { getAdminPost, type AdminPostDetail, type PostType } from "@/api/adminPosts";
import { useEffect, useState } from "react";

interface PostResult {
  postId: string | undefined;
  type: PostType;
  data?: AdminPostDetail;
  failed?: boolean;
}

export function useAdminPost(postId: string | undefined, type: PostType) {
  const [result, setResult] = useState<PostResult>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        if (!postId || !/^[1-9]\d*$/.test(postId)) throw new Error("잘못된 게시글 주소예요.");
        const post = await getAdminPost(postId, controller.signal);
        if (post.type !== type) throw new Error("게시글을 찾을 수 없어요.");
        if (!controller.signal.aborted) setResult({ postId, type, data: post });
      } catch {
        if (!controller.signal.aborted) setResult({ postId, type, failed: true });
      }
    }

    void load();
    return () => controller.abort();
  }, [postId, type, attempt]);

  const current = result?.postId === postId && result?.type === type ? result : undefined;
  return {
    data: current?.data,
    failed: current?.failed,
    retry: () => {
      setResult(undefined);
      setAttempt((value) => value + 1);
    },
  };
}
