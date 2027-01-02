import { useBackNavigation } from "@/hooks/useBackNavigation";
import { useRef, useState, type TouchEvent } from "react";

export default function usePostExitConfirmation(hasChanges: boolean) {
  const [isDiscardOpen, setIsDiscardOpen] = useState(false);
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const showWarning = () => setIsDiscardOpen(true);
  const leave = useBackNavigation("/admin/notice-event", {
    onSwipeBack: hasChanges ? showWarning : undefined,
    registerSwipe: hasChanges,
  });

  function startSwipe(event: TouchEvent<HTMLElement>) {
    swipeStart.current = null;
    if (!hasChanges || event.touches.length !== 1) return;
    if (event.target instanceof Element && event.target.closest("dialog, input, textarea, select")) return;

    const touch = event.touches[0];
    swipeStart.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
  }

  function finishSwipe(event: TouchEvent<HTMLElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || !hasChanges) return;

    const touch = Array.from(event.changedTouches).find(({ identifier }) => identifier === start.id);
    if (!touch) return;

    const leftDistance = start.x - touch.clientX;
    if (leftDistance >= 80 && leftDistance > 2 * Math.abs(start.y - touch.clientY)) showWarning();
  }

  return {
    isDiscardOpen,
    leave,
    stay: () => setIsDiscardOpen(false),
    requestClose: hasChanges ? showWarning : leave,
    swipeHandlers: {
      onTouchStart: startSwipe,
      onTouchEnd: finishSwipe,
      onTouchCancel: () => { swipeStart.current = null; },
    },
  };
}
