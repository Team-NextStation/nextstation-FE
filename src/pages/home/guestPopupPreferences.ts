import { Preferences } from "@capacitor/preferences";
import type { PostPopup } from "@/api/postPopups";

const hideDuration = 24 * 60 * 60 * 1000;

function guestPopupKey(type: PostPopup["type"], postId: number) {
  return `guest-home-popup:${type}:${postId}`;
}

export async function shouldShowGuestPopup({ type, postId }: PostPopup) {
  const { value } = await Preferences.get({ key: guestPopupKey(type, postId) });
  if (type === "NOTICE") return value !== "seen";
  return !(Number(value) > Date.now());
}

export function markGuestNoticeSeen(postId: number) {
  return Preferences.set({ key: guestPopupKey("NOTICE", postId), value: "seen" });
}

export function hideGuestEventToday(postId: number) {
  return Preferences.set({
    key: guestPopupKey("EVENT", postId),
    value: String(Date.now() + hideDuration),
  });
}
