import { useState } from "react";
import { getExternalLinkError } from "../postFormValues";
import PostTitleField from "./PostTitleField";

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
      errorMessage={hasBlurred ? getExternalLinkError(value) : undefined}
    />
  );
}
