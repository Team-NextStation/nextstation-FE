import { useLocation, useParams } from "react-router-dom";
import EventPostForm, { type EventPostValues } from "./components/EventPostForm";
import PostEditUnavailable from "./components/PostEditUnavailable";
import type { PostEditState } from "./postFormValues";

export default function EventEditPage() {
  const { postId } = useParams();
  const state = useLocation().state as PostEditState<EventPostValues> | null;

  if (!state?.values || String(state.postId) !== postId) {
    return <PostEditUnavailable title="이벤트 수정" />;
  }

  return <EventPostForm key={postId} initialValues={state.values} />;
}
