import { fetchWithRequiredAuth } from "./auth";
import { API_BASE_URL } from "./config";
import { createUploadFileName, getPresignedUrl, uploadFileToPresignedUrl } from "./image";

export type PostType = "NOTICE" | "EVENT";
export type PostStatus = "SCHEDULED" | "PUBLISHED" | "ENDED";
export type PostTarget = "ALL" | "IOS" | "ANDROID" | "WEB";
export type PostAction = "EXTERNAL_LINK" | "COURSE_BROWSE" | "JOURNAL_WRITE";

export interface PostSection {
  subtitle: string | null;
  content: string;
}

export interface WinnerInput {
  title: string;
  content: string;
  startAt: string;
}

interface PostActionFields {
  actionType: PostAction | null;
  actionLabel: string | null;
  actionUrl: string | null;
}

interface NoticeInput {
  title: string;
  sections: PostSection[];
  startAt: string;
  endAt: string | null;
  target: PostTarget;
  isPopup: boolean;
}

export interface AdminPostDetail extends NoticeInput, PostActionFields {
  postId: number;
  type: PostType;
  status: PostStatus;
  imageUrl: string | null;
  authorNickname: string | null;
  winner: WinnerInput | null;
}

interface EventInput extends NoticeInput, PostActionFields {
  imageUrl: string;
  endAt: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetchWithRequiredAuth(API_BASE_URL + path, init);
  const body = await response.json().catch(() => null);
  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || "소식 요청에 실패했어요. 다시 시도해주세요.");
  }
  return body?.data as T;
}

function jsonRequest(method: "POST" | "PUT", data: NoticeInput | EventInput | WinnerInput): RequestInit {
  return { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) };
}

const adminPosts = "/api/v1/admin/posts";

function adminPostPath(type: PostType, postId?: string | number) {
  const collection = type === "NOTICE" ? "notices" : "events";
  return `/api/v1/admin/${collection}${postId === undefined ? "" : `/${postId}`}`;
}

export function getAdminPost(postId: string, signal?: AbortSignal) {
  return request<AdminPostDetail>(`${adminPosts}/${postId}`, { signal });
}

export function saveAdminPost(type: PostType, data: NoticeInput | EventInput, postId?: string) {
  return request<{ postId: number } | null>(adminPostPath(type, postId), jsonRequest(postId ? "PUT" : "POST", data));
}

export function createWinnerAnnouncement(eventId: number, data: WinnerInput) {
  return request<{ postId: number }>(`${adminPostPath("EVENT", eventId)}/winner`, jsonRequest("POST", data));
}

export async function uploadEventImage(file: File) {
  const { presignedUrl, imageUrl, contentType } = await getPresignedUrl({
    folder: "EVENT", fileName: createUploadFileName(file),
  });
  await uploadFileToPresignedUrl(presignedUrl, file, contentType);
  return imageUrl;
}
