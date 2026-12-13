import { useStationLine } from "@/hooks/useStationLine";

interface StationTitleProps {
  line: string | number;
  stationName: string;
  className?: string;
  showShadow?: boolean;
}

export default function StationTitle({
  line,
  stationName,
  className = "",
  showShadow = true,
}: StationTitleProps) {
  const artwork = useStationLine(line);
  const color = artwork?.lightColor;

  return (
    <div
      className={`flex w-[316px] items-center justify-start rounded-full gap-6 bg-white border-[10px] border-transparent py-3 pl-3 pr-9 ${className}`}
      style={{
        borderColor: color ?? undefined,
        boxShadow: showShadow && color ? `0 0 25px ${color}` : undefined,
      }}
    >
      {artwork?.iconImageUrl && (
        <img src={artwork.iconImageUrl} alt={artwork.name} className="size-[52px] shrink-0" />
      )}
      <div className="flex w-full flex-col items-center text-center gap-[5px]">
        <p className="whitespace-nowrap text-body-02 text-gray-80 leading-none tracking-[-0.025em]">Next Station</p>
        <h2 className="whitespace-nowrap text-title-01 font-semibold text-gray-90 leading-none tracking-[-0.025em]">{stationName}</h2>
      </div>
    </div>
  );
}
