import { useParams } from "react-router-dom";
import EventPostForm from "./components/EventPostForm";
import PostEditUnavailable from "./components/PostEditUnavailable";
import { toEventForm } from "./postFormValues";
import { useAdminPost } from "./useAdminPost";

export default function EventEditPage() {
  const { postId } = useParams();
  const { data, failed, retry } = useAdminPost(postId, "EVENT");

  if (!data || data.winner) {
    return <PostEditUnavailable title="이벤트 수정" failed={failed || Boolean(data?.winner)} onRetry={data?.winner ? undefined : retry}
      message={data?.winner ? "당첨자 발표가 등록된 이벤트는 수정할 수 없어요." : undefined} />;
  }
  return <EventPostForm key={postId} postId={postId} initialValues={toEventForm(data)} />;
}
