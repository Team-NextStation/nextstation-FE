import { useParams } from "react-router-dom";
import NoticePostForm from "./components/NoticePostForm";
import PostEditUnavailable from "./components/PostEditUnavailable";
import { toPostForm } from "./postFormValues";
import { useAdminPost } from "./useAdminPost";

export default function NoticeEditPage() {
  const { postId } = useParams();
  const { data, failed, retry } = useAdminPost(postId, "NOTICE");

  if (!data) return <PostEditUnavailable title="공지 수정" failed={failed} onRetry={retry} />;
  return <NoticePostForm key={postId} postId={postId} initialValues={toPostForm(data)} />;
}
