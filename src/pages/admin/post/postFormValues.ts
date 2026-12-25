import type { PostContentDraft } from "./components/PostContentFields";
import type { PostContentSection } from "./components/PostDetailModal";

export const postPlatforms = [
  { value: "ios", label: "iOS" },
  { value: "android", label: "Android" },
  { value: "web", label: "Web" },
] as const;

export type PostPlatform = (typeof postPlatforms)[number]["value"];
export type PostAudience = "all" | readonly PostPlatform[];

export interface PostFormValues {
  title: string;
  sections: readonly PostContentSection[];
  audience: PostAudience;
  startsAt: string;
  endsAt: string;
  showPopup: boolean;
}

export interface PostEditState<Values extends PostFormValues> {
  postId: string | number;
  values: Values;
}

export function createContentDrafts(sections: readonly PostContentSection[] = []): PostContentDraft[] {
  return sections.length
    ? sections.map((section, index) => ({ ...section, id: index + 1 }))
    : [{ id: 1, text: "" }];
}

export function hasCompletePostSections(sections: readonly PostContentSection[]) {
  return sections.length > 0 && sections.every(({ text }) => text.trim() !== "");
}

export function hasRequiredPostValues({ title, sections, audience, startsAt }: Pick<PostFormValues, "title" | "sections" | "audience" | "startsAt">) {
  return title.trim() !== ""
    && hasCompletePostSections(sections)
    && (audience === "all" || audience.length > 0)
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

  function normalizeAudience(audience: PostAudience) {
    return audience === "all" ? audience : [...audience].sort().join(",");
  }

  return values.title.trim() !== (initial?.title.trim() ?? "")
    || JSON.stringify(normalizeSections(values.sections)) !== JSON.stringify(normalizeSections(initial?.sections ?? []))
    || normalizeAudience(values.audience) !== normalizeAudience(initial?.audience ?? "all")
    || values.startsAt !== (initial?.startsAt ?? "")
    || values.endsAt !== (initial?.endsAt ?? "")
    || values.showPopup !== (initial?.showPopup ?? true);
}
