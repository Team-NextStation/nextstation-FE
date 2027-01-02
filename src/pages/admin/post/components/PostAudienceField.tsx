import { postPlatforms, type PostAudience } from "../postFormValues";
import PostOptionChip from "./PostOptionChip";

interface PostAudienceFieldProps {
  value: PostAudience;
  onChange: (value: PostAudience) => void;
}

export default function PostAudienceField({ value, onChange }: PostAudienceFieldProps) {
  return (
    <fieldset className="min-w-0 w-full max-w-[360px]">
      <legend className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">
        노출 대상 *
      </legend>
      <div className="mt-4 flex flex-wrap gap-2">
        <PostOptionChip label="전체" selected={value === "ALL"} onClick={() => onChange("ALL")} />
        {postPlatforms.map(({ value: platform, label }) => (
          <PostOptionChip
            key={platform}
            label={label}
            selected={value === platform}
            onClick={() => onChange(platform)}
          />
        ))}
      </div>
    </fieldset>
  );
}
