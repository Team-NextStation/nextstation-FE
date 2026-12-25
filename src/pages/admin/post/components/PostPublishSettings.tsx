import { useId, type ReactNode } from "react";

export default function PostPublishSettings({ children }: { children: ReactNode }) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="flex w-full max-w-[360px] flex-col gap-5 border-t border-[#DDDEE0] pt-5"
    >
      <h2
        id={titleId}
        className="text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100"
      >
        게시 설정
      </h2>
      {children}
    </section>
  );
}
