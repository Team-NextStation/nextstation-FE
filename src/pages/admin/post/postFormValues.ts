import type { AdminPostDetail, PostTarget } from "@/api/adminPosts";
import type { EventPostValues } from "./components/EventPostForm";
import type { PostContentDraft } from "./components/PostContentFields";
import type { PostContentSection } from "@/components/posts/PostDetailModal";

export const postPlatforms = [
  { value: "IOS", label: "iOS" },
  { value: "ANDROID", label: "Android" },
  { value: "WEB", label: "Web" },
] as const;

export type PostPlatform = (typeof postPlatforms)[number]["value"];
export type PostAudience = PostTarget;

export interface PostFormValues {
  title: string;
  sections: readonly PostContentSection[];
  audience: PostAudience;
  startsAt: string;
  endsAt: string;
  showPopup: boolean;
}

export function createContentDrafts(sections: readonly PostContentSection[] = []): PostContentDraft[] {
  return sections.length
    ? sections.map((section, index) => ({ ...section, id: index + 1 }))
    : [{ id: 1, text: "" }];
}

export function hasCompletePostSections(sections: readonly PostContentSection[]) {
  return sections.length > 0 && sections.every(({ text }) => text.trim() !== "");
}

export function hasRequiredPostValues({ title, sections, startsAt }: Pick<PostFormValues, "title" | "sections" | "startsAt">) {
  return title.trim() !== ""
    && hasCompletePostSections(sections)
    && startsAt !== "";
}

export function getExternalLinkError(value: string): string | undefined {
  const link = value.trim();
  if (!link) return;
  if (!/^https:\/\//i.test(link)) return "https://로 시작하는 주소를 입력해주세요.";

  const invalidUrl = "올바른 주소를 입력해주세요. 예: https://example.com";
  // The URL parser normalizes extra slashes and some whitespace.
  if (/^https:\/\/\//i.test(link) || /[\s\\]/.test(link)) return invalidUrl;

  try {
    new URL(link);
  } catch {
    return invalidUrl;
  }
}

export function hasPostFormChanges(values: PostFormValues, initial?: PostFormValues) {
  function normalizeSections(sections: readonly PostContentSection[]) {
    return sections
      .map(({ heading, text }) => [heading?.trim() ?? "", text.trim()])
      .filter(([heading, text]) => heading || text);
  }

  return values.title.trim() !== (initial?.title.trim() ?? "")
    || JSON.stringify(normalizeSections(values.sections)) !== JSON.stringify(normalizeSections(initial?.sections ?? []))
    || values.audience !== (initial?.audience ?? "ALL")
    || values.startsAt !== (initial?.startsAt ?? "")
    || values.endsAt !== (initial?.endsAt ?? "")
    || values.showPopup !== (initial?.showPopup ?? true);
}

export function toPostInput(values: PostFormValues) {
  return {
    title: values.title.trim(),
    sections: values.sections.map(({ heading, text }) => ({
      subtitle: heading?.trim() || null,
      content: text.trim(),
    })),
    target: values.audience,
    startAt: values.startsAt,
    endAt: values.endsAt || null,
    isPopup: values.showPopup,
  };
}

export function toPostForm(post: AdminPostDetail): PostFormValues {
  return {
    title: post.title,
    sections: post.sections.map(({ subtitle, content }) => ({ heading: subtitle ?? undefined, text: content })),
    audience: post.target,
    startsAt: post.startAt,
    endsAt: post.endAt ?? "",
    showPopup: post.isPopup,
  };
}

export function toEventForm(post: AdminPostDetail): EventPostValues {
  return {
    ...toPostForm(post),
    imageUrl: post.imageUrl ?? undefined,
    participation: post.actionType === "EXTERNAL_LINK" ? "external" : post.actionType ? "app" : "none",
    buttonLabel: post.actionLabel ?? "",
    appDestination: post.actionType === "COURSE_BROWSE" ? "explore" : post.actionType === "JOURNAL_WRITE" ? "journal" : null,
    externalLink: post.actionUrl ?? "",
  };
}

// The API exchanges Seoul wall-clock times without an offset.
export function postDateTime(value: string) {
  return Date.parse(`${value}+09:00`);
}

export function seoulDateTimeNow() {
  const seoulOffsetMs = 9 * 60 * 60 * 1000;
  return new Date(Date.now() + seoulOffsetMs).toISOString().slice(0, 19);
}
