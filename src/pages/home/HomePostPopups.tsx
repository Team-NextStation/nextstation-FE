import {
  getPostPopups,
  hidePopupToday,
  markPopupRead,
  type PostPopup,
} from "@/api/postPopups";
import CTAButton from "@/components/CTAButton";
import EventDetailModal from "@/components/posts/EventDetailModal";
import PostDetailModal from "@/components/posts/PostDetailModal";
import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  hideGuestEventToday,
  markGuestNoticeSeen,
  shouldShowGuestPopup,
} from "./guestPopupPreferences";

interface ActiveHomePopupProps {
  popup: PostPopup;
  isLoggedIn: boolean;
  onClose: () => void;
}

function getExternalActionUrl(popup: PostPopup) {
  if (popup.actionType !== "EXTERNAL_LINK" || !popup.actionUrl) return null;

  try {
    const url = new URL(popup.actionUrl);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function ActiveHomePopup({ popup, isLoggedIn, onClose }: ActiveHomePopupProps) {
  const navigate = useNavigate();
  const impressionRecorded = useRef(false);
  const [externalLinkFailed, setExternalLinkFailed] = useState(false);
  const { postId, type, title, sections, imageUrl, actionType, actionLabel } = popup;

  useEffect(() => {
    if (impressionRecorded.current) return;
    impressionRecorded.current = true;

    if (isLoggedIn) {
      void markPopupRead(postId).catch(() => {});
    } else if (type === "NOTICE") {
      void markGuestNoticeSeen(postId).catch(() => {});
    }
  }, [isLoggedIn, postId, type]);

  if (type === "NOTICE") {
    return (
      <PostDetailModal
        title={title}
        content={sections.map(({ subtitle, content }) => ({ heading: subtitle ?? undefined, text: content }))}
        onClose={onClose}
      />
    );
  }

  const externalUrl = getExternalActionUrl(popup);
  const destination = actionType === "COURSE_BROWSE" ? "/explore"
    : actionType === "JOURNAL_WRITE" ? (isLoggedIn ? "/mypage/journal/unwritten" : "/auth")
    : null;

  async function openExternal(url: string) {
    if (!Capacitor.isNativePlatform()) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    setExternalLinkFailed(false);
    try {
      await Browser.open({ url });
    } catch {
      setExternalLinkFailed(true);
    }
  }

  return (
    <EventDetailModal
      imageUrl={imageUrl}
      imageAlt={title}
      content={sections.map(({ subtitle, content }, index) => (
        <div key={index} className="whitespace-pre-wrap wrap-anywhere">
          {subtitle && <h3 className="text-subtitle font-semibold">{subtitle}</h3>}
          <p className="text-body-01">{content}</p>
        </div>
      ))}
      onClose={onClose}
      onHideToday={() => isLoggedIn ? hidePopupToday(postId) : hideGuestEventToday(postId)}
      action={actionLabel && (destination || externalUrl) && (
        <>
          <CTAButton
            className="max-w-full"
            onClick={() => {
              if (destination) navigate(destination);
              else if (externalUrl) void openExternal(externalUrl);
            }}
          >
            {actionLabel}
          </CTAButton>
          {externalLinkFailed && <p role="alert" className="pt-2 text-body-02 text-white">참여 링크를 열지 못했어요.</p>}
        </>
      )}
    />
  );
}

export default function HomePostPopups({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [popups, setPopups] = useState<PostPopup[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const candidates = await getPostPopups(controller.signal);
        const show = isLoggedIn ? candidates : (await Promise.all(
          candidates.map(async (popup) => (await shouldShowGuestPopup(popup).catch(() => true)) ? popup : null),
        )).filter((popup) => popup !== null);
        if (!controller.signal.aborted) setPopups(show);
      } catch {
        // Unavailable popups should not block the home screen.
      }
    }

    void load();
    return () => controller.abort();
  }, [isLoggedIn]);

  const [popup] = popups;
  if (!popup) return null;

  return (
    <ActiveHomePopup
      key={popup.postId}
      popup={popup}
      isLoggedIn={isLoggedIn}
      onClose={() => setPopups((current) => current.filter(({ postId }) => postId !== popup.postId))}
    />
  );
}
