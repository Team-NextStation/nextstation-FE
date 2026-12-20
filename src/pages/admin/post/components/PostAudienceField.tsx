import PostOptionChip from "./PostOptionChip";

const platforms = [
  { value: "ios", label: "iOS" },
  { value: "android", label: "Android" },
  { value: "web", label: "Web" },
] as const;

type PostPlatform = (typeof platforms)[number]["value"];
export type PostAudience = "all" | readonly PostPlatform[];

interface PostAudienceFieldProps {
  value: PostAudience;
  onChange: (value: PostAudience) => void;
}

export default function PostAudienceField({ value, onChange }: PostAudienceFieldProps) {
  function togglePlatform(platform: PostPlatform) {
    if (value === "all") {
      onChange([platform]);
      return;
    }

    const next = value.includes(platform)
      ? value.filter((selected) => selected !== platform)
      : [...value, platform];
    onChange(next.length === 0 || next.length === platforms.length ? "all" : next);
  }

  return (
    <fieldset className="min-w-0 w-full max-w-[360px]">
      <legend className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">
        노출 대상 *
      </legend>
      <div className="mt-4 flex flex-wrap gap-2">
        <PostOptionChip label="전체" selected={value === "all"} onClick={() => onChange("all")} />
        {platforms.map(({ value: platform, label }) => (
          <PostOptionChip
            key={platform}
            label={label}
            selected={value !== "all" && value.includes(platform)}
            onClick={() => togglePlatform(platform)}
          />
        ))}
      </div>
    </fieldset>
  );
}
