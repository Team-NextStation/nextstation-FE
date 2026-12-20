import PostAppDestinationField, { type PostAppDestination } from "./PostAppDestinationField";
import PostExternalLinkField from "./PostExternalLinkField";
import PostOptionChip from "./PostOptionChip";
import PostTitleField from "./PostTitleField";

const options = [
  { value: "none", label: "없음", width: "w-[72px]" },
  { value: "app", label: "앱 화면", width: "w-[94px]" },
  { value: "external", label: "외부 링크", width: "w-[108px]" },
] as const;

export type PostParticipation = (typeof options)[number]["value"];

interface PostParticipationFieldProps {
  value: PostParticipation;
  onChange: (value: PostParticipation) => void;
  buttonLabel: string;
  onButtonLabelChange: (value: string) => void;
  appDestination: PostAppDestination | null;
  onAppDestinationChange: (value: PostAppDestination) => void;
  externalLink: string;
  onExternalLinkChange: (value: string) => void;
}

export default function PostParticipationField({
  value,
  onChange,
  buttonLabel,
  onButtonLabelChange,
  appDestination,
  onAppDestinationChange,
  externalLink,
  onExternalLinkChange,
}: PostParticipationFieldProps) {
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-5">
      <fieldset className="min-w-0">
        <legend className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">
          참여 버튼 *
        </legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {options.map(({ value: option, label, width }) => (
            <PostOptionChip
              key={option}
              label={label}
              className={width}
              selected={value === option}
              onClick={() => onChange(option)}
            />
          ))}
        </div>
      </fieldset>
      {value !== "none" && (
        <PostTitleField
          label="버튼 문구"
          name="participationButtonLabel"
          placeholder="버튼 문구를 입력해주세요"
          value={buttonLabel}
          onChange={onButtonLabelChange}
        />
      )}
      {value === "app" && (
        <PostAppDestinationField value={appDestination} onChange={onAppDestinationChange} />
      )}
      {value === "external" && (
        <PostExternalLinkField value={externalLink} onChange={onExternalLinkChange} />
      )}
    </div>
  );
}
