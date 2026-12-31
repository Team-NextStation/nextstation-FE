import { Capacitor } from "@capacitor/core";
import { fetchWithOptionalAuth, fetchWithRequiredAuth } from "./auth";
import { API_BASE_URL } from "./config";

export interface PostPopup {
  postId: number;
  type: "NOTICE" | "EVENT";
  title: string;
  sections: { subtitle: string | null; content: string }[];
  imageUrl: string | null;
  actionType: "EXTERNAL_LINK" | "COURSE_BROWSE" | "JOURNAL_WRITE" | null;
  actionLabel: string | null;
  actionUrl: string | null;
}

const postEndpoint = `${API_BASE_URL}/api/v1/posts`;

function platformQuery() {
  return new URLSearchParams({ platform: Capacitor.getPlatform().toUpperCase() });
}

export async function getPostPopups(signal: AbortSignal): Promise<PostPopup[]> {
  const response = await fetchWithOptionalAuth(`${postEndpoint}/popups?${platformQuery()}`, { signal });
  if (!response.ok) throw new Error("홈 팝업을 불러오지 못했어요.");
  const { data }: { data: PostPopup[] } = await response.json();
  return data.filter(({ type }) => type === "NOTICE" || type === "EVENT");
}

export async function markPopupRead(postId: number) {
  const response = await fetchWithRequiredAuth(`${postEndpoint}/${postId}/read?${platformQuery()}`, { method: "PUT" });
  if (!response.ok) throw new Error("읽음 상태를 저장하지 못했어요.");
}

export async function hidePopupToday(postId: number) {
  const response = await fetchWithRequiredAuth(`${postEndpoint}/${postId}/hide-today`, { method: "PUT" });
  if (!response.ok) throw new Error("이벤트 숨김 설정을 저장하지 못했어요.");
}
