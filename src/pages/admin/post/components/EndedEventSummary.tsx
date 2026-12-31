interface EndedEventSummaryProps {
  title: string;
  imageUrl?: string;
  startsAt: string;
  endsAt: string;
  ended: boolean;
}

function formatDate(value: string) {
  return value.split("T")[0].replaceAll("-", ".");
}

export default function EndedEventSummary({ title, imageUrl, startsAt, endsAt, ended }: EndedEventSummaryProps) {
  return (
    <section aria-label="원본 이벤트" className="flex h-[106px] w-full max-w-[360px] items-center gap-3 rounded-lg bg-white px-3.5">
      {imageUrl ? (
        <img src={imageUrl} alt="" className="h-[84px] w-15 shrink-0 rounded-[5.33px] object-cover" />
      ) : (
        <div aria-hidden="true" className="h-[84px] w-15 shrink-0 rounded-[5.33px] bg-gray-20" />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="grid h-[22px] w-16 shrink-0 place-items-center rounded-[11px] bg-[#E9EAED] text-center text-body-02 leading-none font-semibold tracking-[-0.025em] text-[#50555F]">
            {ended ? "게시 종료" : "게시 중"}
          </span>
          <span className="text-body-02 leading-[1.4] font-regular tracking-[-0.025em] text-gray-70">발표 등록 후 원문 수정 불가</span>
        </div>
        <h2 className="truncate text-subtitle leading-[1.4] font-semibold tracking-[-0.025em] text-gray-100">{title}</h2>
        <p className="text-body-01 leading-[1.4] font-regular tracking-[-0.025em] text-gray-70">
          {formatDate(startsAt)} – {formatDate(endsAt)}
        </p>
      </div>
    </section>
  );
}
