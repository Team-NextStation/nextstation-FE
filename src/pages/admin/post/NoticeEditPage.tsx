import { useLocation, useParams } from "react-router-dom";
import NoticePostForm from "./components/NoticePostForm";
import PostEditUnavailable from "./components/PostEditUnavailable";
import type { PostEditState, PostFormValues } from "./postFormValues";

export default function NoticeEditPage() {
  const { postId } = useParams();
  const state = useLocation().state as PostEditState<PostFormValues> | null;

  if (!state?.values || String(state.postId) !== postId) {
    return <PostEditUnavailable title="공지 수정" />;
  }

  return <NoticePostForm key={postId} initialValues={state.values} />;
}
