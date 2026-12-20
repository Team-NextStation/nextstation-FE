import { useState } from "react";
import PostTitleField from "./PostTitleField";

function getLinkError(value: string): string | undefined {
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

interface PostExternalLinkFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export default function PostExternalLinkField({ value, onChange }: PostExternalLinkFieldProps) {
  const [hasBlurred, setHasBlurred] = useState(false);

  return (
    <PostTitleField
      label="외부 링크"
      name="participationExternalLink"
      type="url"
      placeholder="https://example.com"
      value={value}
      onChange={onChange}
      onBlur={() => setHasBlurred(true)}
      errorMessage={hasBlurred ? getLinkError(value) : undefined}
    />
  );
}
