import { showToast } from "@/pages/course/components/ShowToast";
import { useEffect, useRef, useState } from "react";

export function usePostSave() {
  const pending = useRef(false);
  const mounted = useRef(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  async function save(request: () => Promise<unknown>, onSuccess: () => void) {
    if (pending.current) return;
    pending.current = true;
    setSaving(true);
    try {
      await request();
      if (mounted.current) onSuccess();
    } catch (error) {
      if (mounted.current) {
        showToast({ message: error instanceof Error ? error.message : "게시글을 저장하지 못했어요." });
      }
    } finally {
      pending.current = false;
      if (mounted.current) setSaving(false);
    }
  }

  return { save, saving };
}
