import PostOptionChip from "./PostOptionChip";

const options = [
  { value: "none", label: "없음", width: "w-[72px]" },
  { value: "app", label: "앱 화면", width: "w-[94px]" },
  { value: "external", label: "외부 링크", width: "w-[108px]" },
] as const;

export type PostParticipation = (typeof options)[number]["value"];

interface PostParticipationFieldProps {
  value: PostParticipation;
  onChange: (value: PostParticipation) => void;
}

export default function PostParticipationField({ value, onChange }: PostParticipationFieldProps) {
  return (
    <fieldset className="w-full min-w-0 max-w-[360px]">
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
  );
}
