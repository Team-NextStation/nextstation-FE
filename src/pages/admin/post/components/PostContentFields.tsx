import ArrowDown from "@/assets/arrow-down.svg?react";
import CTAButton from "@/components/CTAButton";
import { useId, useState } from "react";
import type { ReactNode } from "react";
import { hasCompletePostSections } from "../postFormValues";
import type { PostContentSection } from "./PostDetailModal";
import PostTitleField from "./PostTitleField";

export interface PostContentDraft extends PostContentSection {
  id: number;
}

interface PostContentSectionProps {
  index: number;
  section: PostContentDraft;
  bodyPlaceholder: string;
  labelActions?: ReactNode;
  onBodyBlur: () => void;
  onChange: (section: PostContentDraft) => void;
}

function PostContentSectionField({ index, section, bodyPlaceholder, labelActions, onBodyBlur, onChange }: PostContentSectionProps) {
  const bodyId = useId();

  return (
    <div className="flex flex-col gap-6">
      <PostTitleField
        label={`항목 ${index + 1} · 소제목 (선택)`}
        name={`sections[${index}].heading`}
        placeholder="소제목 입력 (선택)"
        required={false}
        labelActions={labelActions}
        value={section.heading ?? ""}
        onChange={(heading) => onChange({ ...section, heading })}
      />
      <div className="flex flex-col gap-4">
        <label
          htmlFor={bodyId}
          className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100"
        >
          본문 <span aria-hidden="true">*</span>
        </label>
        <textarea
          id={bodyId}
          name={`sections[${index}].text`}
          required
          value={section.text}
          onChange={(event) => onChange({ ...section, text: event.target.value })}
          onBlur={onBodyBlur}
          placeholder={bodyPlaceholder}
          className="h-[78px] w-full resize-none rounded-lg bg-white p-4 text-body-01 leading-[1.4] tracking-[-0.025em] text-gray-100 placeholder:text-gray-60 focus-visible:outline-2 focus-visible:outline-primary-70"
        />
      </div>
    </div>
  );
}

interface PostContentFieldsProps {
  sections: readonly PostContentDraft[];
  bodyPlaceholder: string;
  onChange: (sections: PostContentDraft[]) => void;
}

export default function PostContentFields({ sections, bodyPlaceholder, onChange }: PostContentFieldsProps) {
  const errorId = useId();
  const [showValidation, setShowValidation] = useState(false);
  const isMissingContent = showValidation && !hasCompletePostSections(sections);

  function moveSection(from: number, to: number) {
    const nextSections = [...sections];
    [nextSections[from], nextSections[to]] = [nextSections[to], nextSections[from]];
    onChange(nextSections);
  }

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-8">
      {sections.map((section, index) => (
        <PostContentSectionField
          key={section.id}
          index={index}
          section={section}
          bodyPlaceholder={bodyPlaceholder}
          onBodyBlur={() => setShowValidation(true)}
          labelActions={sections.length > 1 && (
            <div className="flex h-0 shrink-0 items-center gap-3">
              <div className="grid grid-cols-[44px_44px]">
                {index > 0 && (
                  <button
                    type="button"
                    aria-label={`항목 ${index + 1} 위로 이동`}
                    onClick={() => moveSection(index, index - 1)}
                    className="col-start-1 row-start-1 grid size-11 place-items-center rounded-sm focus-visible:outline-2 focus-visible:outline-primary-70"
                  >
                    <ArrowDown aria-hidden="true" className="size-8 rotate-180" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label={`항목 ${index + 1} 아래로 이동`}
                  disabled={index === sections.length - 1}
                  onClick={() => moveSection(index, index + 1)}
                  className="col-start-2 row-start-1 grid size-11 place-items-center rounded-sm focus-visible:outline-2 focus-visible:outline-primary-70"
                >
                  <ArrowDown aria-hidden="true" className="size-8" />
                </button>
              </div>
              <button
                type="button"
                aria-label={`항목 ${index + 1} 삭제`}
                onClick={() => onChange(sections.filter((item) => item.id !== section.id))}
                className="h-11 w-14 rounded-sm text-right text-body-01 leading-[1.4] font-regular tracking-[-0.025em] text-primary-80 focus-visible:outline-2 focus-visible:outline-primary-70"
              >
                삭제
              </button>
            </div>
          )}
          onChange={(updated) => {
            onChange(sections.map((item, itemIndex) => (itemIndex === index ? updated : item)));
          }}
        />
      ))}
      <div className="flex flex-col gap-2">
        <CTAButton
          variant="secondary"
          height={50}
          aria-describedby={isMissingContent ? errorId : undefined}
          className={`max-w-full focus-visible:ring-2 focus-visible:ring-primary-70 ${isMissingContent ? "border-primary-80!" : ""}`}
          onClick={() => {
            if (!hasCompletePostSections(sections)) setShowValidation(true);
            const id = Math.max(...sections.map((section) => section.id)) + 1;
            onChange([...sections, { id, text: "" }]);
          }}
        >
          + 항목 추가
        </CTAButton>
        {isMissingContent && (
          <p id={errorId} role="alert" className="text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-primary-80">
            {sections.some(({ text }) => text.trim())
              ? "모든 항목의 본문을 작성해 주세요."
              : "본문이 있는 항목을 하나 이상 작성해 주세요."}
          </p>
        )}
      </div>
    </div>
  );
}
